<script setup lang="ts">
import { useTranslation } from "../i18n";
import AppIcon from "./AppIcon.vue";
import ApplicatorControls from "./ApplicatorControls.vue";
import EditorCanvas from "./EditorCanvas.vue";
import EffectSettings from "./EffectSettings.vue";
import ExportControls from "./ExportControls.vue";
import { type Editor, MIN_BRUSH } from "./editor";
import { brushSize as brushSizeIcon, effectGaussian, redo, undo } from "./icons";
import SliderCard from "./SliderCard.vue";
import type { CanvasCommand, Command } from "./shortcuts";
import ToolRail from "./ToolRail.vue";
import ZoomControls from "./ZoomControls.vue";

const props = defineProps<{ editor: Editor; canvas: HTMLCanvasElement }>();
defineEmits<{ command: [command: Command | CanvasCommand] }>();

const { t, n } = useTranslation();
const { settings, tool, applicator, wholeImageArmed, brushSize, maxBrush, softness, format, canUndo, canRedo, hasImage, imageSize, zoom } = props.editor;
</script>

<template>
  <div class="workspace">
    <div class="rail">
      <ToolRail v-model:tool="tool" v-model:effect="settings.effect" />
    </div>

    <div class="stage">
      <slot name="messages" />
      <div class="frame">
        <EditorCanvas
          :canvas="canvas"
          :brush-size="brushSize"
          :zoom="zoom"
          :image-size="imageSize"
          @stroke-start="editor.beginStroke"
          @stroke-move="editor.extendStroke"
          @stroke-end="editor.endStroke"
          @command="$emit('command', $event)"
          @viewport="editor.setViewport"
          @zoom-wheel="editor.wheelZoom"
        />
        <div class="bar">
          <div class="history">
            <button type="button" class="icon-button" :disabled="!canUndo" :aria-label="t('toolbar.undo')" aria-keyshortcuts="Control+Z Meta+Z" :data-tip="t('toolbar.undoTitle', { shortcut: 'Ctrl+Z' })" @click="editor.undo">
              <AppIcon :icon="undo" />
            </button>
            <button type="button" class="icon-button" :disabled="!canRedo" :aria-label="t('toolbar.redo')" aria-keyshortcuts="Control+Shift+Z Meta+Shift+Z" :data-tip="t('toolbar.redoTitle', { shortcut: 'Ctrl+Shift+Z' })" @click="editor.redo">
              <AppIcon :icon="redo" />
            </button>
          </div>
          <ZoomControls :editor="editor" />
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="col">
        <EffectSettings v-model:angle="settings.angle" :effect="settings.effect" />
        <ApplicatorControls v-if="tool === 'blur'" v-model:applicator="applicator" v-model:intensity="settings.intensity" />
        <div class="box">
          <label class="whole-image">
            <input
              v-model="wholeImageArmed"
              type="checkbox"
              :aria-label="t('toolbar.blurEntire')"
              :disabled="!hasImage"
            />
            <span>{{ t("toolbar.blurEntire") }}</span>
          </label>
        </div>
        <div class="box">
          <SliderCard
            id="brush-size"
            v-model="brushSize"
            :icon="brushSizeIcon"
            :label="t('toolbar.brushSize')"
            :value="t('toolbar.brushSizeValue', { size: n(brushSize) })"
            :min="MIN_BRUSH"
            :max="maxBrush"
            keyshortcuts="[ ]"
            :title="t('toolbar.brushSizeTitle', { smaller: '[', larger: ']' })"
          />
        </div>
        <div v-if="tool === 'blur' && applicator === 'spray'" class="box">
          <SliderCard
            id="softness"
            v-model="softness"
            :icon="effectGaussian"
            :label="t('toolbar.softness')"
            :value="n(softness)"
            :min="0"
            :max="100"
            :title="t('toolbar.softnessTitle')"
          />
        </div>
      </div>
      <div class="col">
        <div class="part">
          <ExportControls v-model:format="format" @download="editor.download" />
        </div>
        <div class="part">
          <slot name="input" />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.whole-image {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.whole-image input {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: var(--accent);
}

.whole-image input:disabled {
  cursor: not-allowed;
}

.workspace {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--bg);
  box-shadow: 0 1px 3px rgb(0 0 0 / 0.08);
}

.rail {
  padding: 12px 16px;
  border-bottom: 1px solid var(--line);
  border-radius: 12px 12px 0 0;
  background: var(--surface);
}

.stage {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 12px;
  min-width: 0;
  padding: 16px 16px 8px;
}

.frame {
  display: grid;
  gap: 12px;
  width: 100%;
  min-width: 0;
}

.bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.history {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  background: var(--surface);
}

.panel {
  display: grid;
  gap: 12px;
  padding: 8px 16px 24px;
}

.col {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-content: start;
  gap: 12px;
}

.part {
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}

@media (min-width: 720px) {
  .workspace {
    grid-template-columns: 88px minmax(0, 1fr);
  }

  .rail {
    grid-row: 1 / span 2;
    padding: 16px 6px;
    border-right: 1px solid var(--line);
    border-bottom: 0;
    border-radius: 12px 0 0 12px;
  }

  .stage {
    padding: 16px 16px 8px;
  }

  .panel {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    align-items: start;
  }
}

@media (min-width: 1100px) {
  .workspace {
    grid-template-columns: 96px minmax(0, 1fr) 320px;
  }

  .rail {
    grid-row: auto;
  }

  .stage {
    padding: 24px 24px 16px;
  }

  .panel {
    grid-template-columns: minmax(0, 1fr);
    max-height: calc(100vh - 32px);
    padding: 16px;
    border-left: 1px solid var(--line);
    border-radius: 0 12px 12px 0;
    background: var(--surface);
    overflow-y: auto;
  }

  .col {
    gap: 12px;
  }

  .part {
    padding: 12px 0 0;
    border: 0;
    border-top: 1px solid var(--line);
    border-radius: 0;
  }
}
</style>
