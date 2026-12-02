<script setup lang="ts">
import { useTranslation } from "../i18n";
import AppIcon from "./AppIcon.vue";
import type { Editor } from "./editor";
import { zoomFit, zoomIn as zoomInIcon, zoomOut as zoomOutIcon } from "./icons";

const props = defineProps<{ editor: Editor }>();
const { t, n } = useTranslation();
const { zoomPercent, canZoomIn, canZoomOut } = props.editor;
</script>

<template>
  <!-- biome-ignore lint/a11y/useSemanticElements: a fieldset can't take the inline layout the bar needs. -->
  <div class="zoom" role="group" :aria-label="t('zoom.label')">
    <div class="zoom-stepper">
      <button type="button" class="icon-button" :disabled="!canZoomOut" :aria-label="t('zoom.out')" @click="editor.zoomOut">
        <AppIcon :icon="zoomOutIcon" />
      </button>
      <output id="zoom-percent" class="percent">{{ t("zoom.percent", { value: n(zoomPercent) }) }}</output>
      <button type="button" class="icon-button" :disabled="!canZoomIn" :aria-label="t('zoom.in')" @click="editor.zoomIn">
        <AppIcon :icon="zoomInIcon" />
      </button>
    </div>
    <button type="button" class="preset" :aria-label="t('zoom.fitLabel')" aria-keyshortcuts="0" @click="editor.fitToScreen">
      <AppIcon :icon="zoomFit" />
      {{ t("zoom.fit") }}
    </button>
    <button type="button" class="preset" :aria-label="t('zoom.actualLabel')" aria-keyshortcuts="1" @click="editor.actualSize">
      {{ t("zoom.actual") }}
    </button>
  </div>
</template>

<style scoped>
.zoom {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.zoom-stepper {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  background: var(--surface);
}

.percent {
  min-width: 3.6em;
  font-size: 0.8rem;
  font-variant-numeric: tabular-nums;
  text-align: center;
}

.preset {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 6px 10px;
  border-radius: 10px;
  font-size: 0.8rem;
}

.preset .app-icon {
  width: 16px;
  height: 16px;
}

@media (pointer: coarse), (max-width: 719px) {
  .preset {
    min-height: 44px;
  }
}
</style>
