// Must load before any PixiJS renderer is created: replaces the shader code PixiJS would
// otherwise build with new Function, which the page CSP (no 'unsafe-eval') blocks.
import "pixi.js/unsafe-eval";
import {
  Application,
  Container,
  type Filter,
  Graphics,
  RenderTexture,
  Sprite,
  Texture,
  type WebGLRenderer,
} from "pixi.js";
import type { ImageSize } from "../image-size";
import { effectFilters } from "./effects";
import type { Operation, Stroke } from "./history";
import { PINCEL_SOFTNESS, pincelDabs } from "./pincel";
import { clampSoftness, dabPositions, gradientProfile } from "./soft-stroke";

interface Targets {
  // Input of the operation being edited.
  base: RenderTexture;
  // Base with the operation's effect applied (unused for restore, which reads the original).
  source: RenderTexture;
  // White where the operation applies.
  mask: RenderTexture;
  // What is on screen and what gets exported.
  result: RenderTexture;
}

const MASK_COLOR = 0xffffff;
const DAB_TEXTURE_SIZE = 256;

// Renders an operation list. Each operation blurs the current result and composites it back
// through its mask. The last operation's base, source and mask stay cached, so a brush stroke
// that extends it only draws into the mask and composites again.
export class Renderer {
  private original: Texture | null = null;
  private image: ImageBitmap | null = null;
  private targets: Targets | null = null;
  private readonly display = new Sprite();
  private operations: readonly Operation[] = [];
  private rendered: readonly Operation[] = [];
  private drawnPoints = new WeakMap<Stroke, number>();
  private readonly dabTextures = new Map<number, Texture>();

  private constructor(private readonly app: Application<WebGLRenderer>) {
    app.stage.addChild(this.display);
    // PixiJS reuploads the original on restore but not the render targets, which come back
    // empty, so everything is drawn again from the last operation list asked for.
    app.canvas.addEventListener("webglcontextrestored", () => {
      if (!this.targets || !this.original) return;
      this.renderAll(this.operations);
      this.show(this.operations, this.targets);
    });
  }

  static async create(): Promise<Renderer> {
    const app = new Application<WebGLRenderer>();
    await app.init({
      // An array, not a string: a string lets PixiJS fall back to a Canvas2D renderer that
      // skips every filter, so the app would export the image unblurred.
      preference: ["webgl"],
      autoStart: false,
      backgroundAlpha: 0,
      width: 1,
      height: 1,
    });
    return new Renderer(app);
  }

  get canvas(): HTMLCanvasElement {
    return this.app.canvas;
  }

  get maxTextureSize(): number {
    const { gl } = this.app.renderer;
    return gl.getParameter(gl.MAX_TEXTURE_SIZE);
  }

  get contextLost(): boolean {
    return this.app.renderer.gl.isContextLost();
  }

  get size(): ImageSize | null {
    return this.image && { width: this.image.width, height: this.image.height };
  }

  // Takes ownership of the bitmap and closes it when replaced.
  setImage(image: ImageBitmap): void {
    this.releaseImage();
    const { width, height } = image;
    this.image = image;
    this.original = Texture.from(image);
    const create = () => RenderTexture.create({ width, height });
    this.targets = {
      base: create(),
      source: create(),
      mask: create(),
      result: create(),
    };
    this.app.renderer.resize(width, height);
    this.render([]);
  }

  render(operations: readonly Operation[]): void {
    this.operations = operations;
    if (!this.targets || !this.original || this.contextLost) return;
    const previous = this.rendered;
    const last = operations.at(-1);

    if (
      last &&
      operations.length === previous.length &&
      sameOperations(operations, previous, operations.length - 1)
    ) {
      const before = previous.at(-1);
      if (before && extendsOperation(last, before)) {
        this.drawMask(last);
        this.composite(last);
      } else {
        this.renderAll(operations);
      }
    } else if (
      last &&
      operations.length === previous.length + 1 &&
      sameOperations(operations, previous, previous.length)
    ) {
      this.apply(last);
    } else {
      this.renderAll(operations);
    }

    this.show(operations, this.targets);
  }

  private show(operations: readonly Operation[], targets: Targets): void {
    this.rendered = operations;
    this.display.texture = targets.result;
    this.app.render();
  }

  // Full-resolution copy of the current result, independent of how the canvas is displayed.
  toCanvas(): HTMLCanvasElement {
    if (!this.targets) throw new Error("No image loaded");
    return this.app.renderer.extract.canvas(
      this.targets.result,
    ) as HTMLCanvasElement;
  }

  destroy(): void {
    this.releaseImage();
    this.app.destroy(true, { children: true });
  }

  private renderAll(operations: readonly Operation[]): void {
    if (!this.targets || !this.original) return;
    this.drawnPoints = new WeakMap();
    this.draw(new Sprite(this.original), this.targets.result);
    for (const operation of operations) this.apply(operation);
  }

  private apply(operation: Operation): void {
    if (!this.targets || !this.original) return;
    const targets = this.targets;
    // The previous result becomes this operation's base; the old base is free to overwrite.
    [targets.base, targets.result] = [targets.result, targets.base];

    if (operation.kind === "effect") {
      const filter = effectFilters[operation.settings.effect](
        operation.settings,
        targets.base,
      );
      this.draw(new Sprite(targets.base), targets.source, [filter]);
      filter.destroy();
    }
    if (operation.mask !== "whole") {
      this.app.renderer.render({
        container: new Container(),
        target: targets.mask,
        clear: true,
        clearColor: [0, 0, 0, 0],
      });
      this.drawMask(operation);
    }
    this.composite(operation);
  }

  private composite(operation: Operation): void {
    if (!this.targets || !this.original) return;
    const { base, source, mask, result } = this.targets;
    const top = new Sprite(
      operation.kind === "restore" ? this.original : source,
    );
    if (operation.mask === "whole") {
      this.draw(top, result);
      return;
    }
    const scene = new Container();
    const maskSprite = new Sprite(mask);
    top.setMask({ mask: maskSprite, channel: "alpha" });
    scene.addChild(new Sprite(base), top, maskSprite);
    this.draw(scene, result);
  }

  private drawMask(operation: Operation): void {
    if (!this.targets || operation.mask === "whole") return;
    // The taper depends on where the stroke ends, so a Pincel stroke is stamped again whole
    // on every extension instead of appending dabs.
    const redraw = operation.mask.some((stroke) => stroke.pincel);
    if (redraw)
      for (const stroke of operation.mask) this.drawnPoints.set(stroke, 0);
    const container = new Container();
    const graphics = new Graphics();
    let hasGraphics = false;
    for (const stroke of operation.mask) {
      const drawn = this.drawnPoints.get(stroke) ?? 0;
      if (drawn >= stroke.points.length) continue;
      const softness = clampSoftness(stroke.softness ?? 0);
      if (stroke.pincel) {
        this.stampPincelStroke(container, stroke);
      } else if (softness > 0) {
        this.stampSoftStroke(container, stroke, drawn, softness);
      } else {
        drawStroke(graphics, stroke, drawn);
        hasGraphics = true;
      }
      this.drawnPoints.set(stroke, stroke.points.length);
    }
    if (hasGraphics) container.addChild(graphics);
    this.app.renderer.render({
      container,
      target: this.targets.mask,
      clear: redraw,
      clearColor: [0, 0, 0, 0],
    });
    container.destroy({ children: true });
  }

  private stampPincelStroke(container: Container, stroke: Stroke): void {
    const texture = this.dabTexture(PINCEL_SOFTNESS);
    for (const dab of pincelDabs(
      stroke.points,
      stroke.strength ?? [],
      stroke.diameter,
    )) {
      const sprite = new Sprite(texture);
      sprite.anchor.set(0.5);
      sprite.width = stroke.diameter;
      sprite.height = stroke.diameter;
      sprite.position.set(dab.x, dab.y);
      sprite.alpha = dab.alpha;
      container.addChild(sprite);
    }
  }

  private stampSoftStroke(
    container: Container,
    stroke: Stroke,
    from: number,
    softness: number,
  ): void {
    const texture = this.dabTexture(softness);
    for (const point of dabPositions(stroke.points, from, stroke.diameter)) {
      const dab = new Sprite(texture);
      dab.anchor.set(0.5);
      dab.width = stroke.diameter;
      dab.height = stroke.diameter;
      dab.position.set(point.x, point.y);
      container.addChild(dab);
    }
  }

  private dabTexture(softness: number): Texture {
    const cached = this.dabTextures.get(softness);
    if (cached) return cached;
    const canvas = document.createElement("canvas");
    canvas.width = DAB_TEXTURE_SIZE;
    canvas.height = DAB_TEXTURE_SIZE;
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No 2D context for the soft brush");
    const radius = DAB_TEXTURE_SIZE / 2;
    const gradient = context.createRadialGradient(
      radius,
      radius,
      0,
      radius,
      radius,
      radius,
    );
    for (const stop of gradientProfile(softness)) {
      gradient.addColorStop(stop.offset, `rgba(255, 255, 255, ${stop.alpha})`);
    }
    context.fillStyle = gradient;
    context.fillRect(0, 0, DAB_TEXTURE_SIZE, DAB_TEXTURE_SIZE);
    const texture = Texture.from(canvas);
    this.dabTextures.set(softness, texture);
    return texture;
  }

  private draw(
    container: Container,
    target: RenderTexture,
    filters?: Filter[],
  ): void {
    if (filters) container.filters = filters;
    this.app.renderer.render({
      container,
      target,
      clear: true,
      clearColor: [0, 0, 0, 0],
    });
    container.destroy({ children: true });
  }

  private releaseImage(): void {
    if (this.targets)
      for (const texture of Object.values(this.targets)) texture.destroy(true);
    for (const texture of this.dabTextures.values()) texture.destroy(true);
    this.dabTextures.clear();
    this.targets = null;
    this.original?.destroy(true);
    this.original = null;
    this.image?.close();
    this.image = null;
    this.operations = [];
    this.rendered = [];
    this.display.texture = Texture.EMPTY;
  }
}

// Draws the points from `from` on, joined to the point before so segments connect.
function drawStroke(graphics: Graphics, stroke: Stroke, from: number): void {
  const [first, ...rest] = stroke.points.slice(Math.max(0, from - 1));
  if (!first) return;
  // A click without a drag paints one dab.
  if (stroke.points.length === 1) {
    graphics.circle(first.x, first.y, stroke.diameter / 2).fill(MASK_COLOR);
    return;
  }
  graphics.moveTo(first.x, first.y);
  for (const point of rest) graphics.lineTo(point.x, point.y);
  graphics.stroke({
    width: stroke.diameter,
    color: MASK_COLOR,
    cap: "round",
    join: "round",
  });
}

function sameOperations(
  a: readonly Operation[],
  b: readonly Operation[],
  count: number,
): boolean {
  for (let i = 0; i < count; i++) {
    const left = a[i];
    const right = b[i];
    if (!left || !right || !sameOperation(left, right)) return false;
  }
  return true;
}

function sameOperation(a: Operation, b: Operation): boolean {
  if (a.kind !== b.kind) return false;
  if (a.kind === "effect" && b.kind === "effect" && a.settings !== b.settings)
    return false;
  if (a.mask === "whole" || b.mask === "whole") return a.mask === b.mask;
  return (
    a.mask.length === b.mask.length &&
    a.mask.every((stroke, i) => stroke === b.mask[i])
  );
}

// True when `next` is `previous` with more strokes or more points; only the new parts need drawing.
function extendsOperation(next: Operation, previous: Operation): boolean {
  if (
    next.kind !== previous.kind ||
    next.mask === "whole" ||
    previous.mask === "whole"
  )
    return false;
  if (
    next.kind === "effect" &&
    previous.kind === "effect" &&
    next.settings !== previous.settings
  )
    return false;
  const before = previous.mask;
  return (
    next.mask.length >= before.length &&
    before.every((stroke, i) => stroke === next.mask[i])
  );
}
