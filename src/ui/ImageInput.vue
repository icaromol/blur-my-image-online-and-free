<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, useTemplateRef } from "vue";
import { useTranslation } from "../i18n";
import { parseImageUrl } from "../input/url";
import AppIcon from "./AppIcon.vue";
import { info, link as linkIcon, load as loadIcon, openImage } from "./icons";

defineProps<{ compact: boolean; loading: boolean }>();
const emit = defineEmits<{ file: [file: File]; url: [url: URL]; invalid: [code: string] }>();

const { t } = useTranslation();
const picker = useTemplateRef<HTMLInputElement>("picker");
const link = ref("");

function onPick(event: Event) {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];
  input.value = "";
  if (file) emit("file", file);
}

const infoOpen = ref(false);
const infoRoot = useTemplateRef<HTMLElement>("infoRoot");

function closeOnOutside(event: Event) {
  if (infoRoot.value?.contains(event.target as Node)) return;
  infoOpen.value = false;
  // WebKit keeps the button focused when you tap elsewhere, so :focus-within would hold the tip open.
  const active = document.activeElement as HTMLElement | null;
  if (active && infoRoot.value?.contains(active)) active.blur();
}

onMounted(() => document.addEventListener("pointerdown", closeOnOutside));
onBeforeUnmount(() => document.removeEventListener("pointerdown", closeOnOutside));

function onSubmit() {
  const url = parseImageUrl(link.value);
  if (!url) {
    emit("invalid", "invalid_link");
    return;
  }
  emit("url", url);
  link.value = "";
}
</script>

<template>
  <section class="input" :class="{ compact }" :aria-label="t('input.region')">
    <button type="button" class="drop-zone" @click="picker?.click()">
      <span class="action">
        <AppIcon :icon="openImage" />
        <span class="drop-title">{{ compact ? t("input.chooseAnother") : t("input.choose") }}</span>
      </span>
      <span v-if="!compact" class="drop-hint">{{ t("input.hint") }}</span>
    </button>
    <input
      ref="picker"
      type="file"
      accept="image/*"
      class="visually-hidden"
      :aria-label="t('input.fileLabel')"
      tabindex="-1"
      @change="onPick"
    />

    <form class="url-form" @submit.prevent="onSubmit">
      <label class="visually-hidden" for="image-url">{{ t("input.urlLabel") }}</label>
      <span class="url-field">
        <AppIcon :icon="linkIcon" class="link-icon" />
        <input
          id="image-url"
          v-model="link"
          type="url"
          inputmode="url"
          :placeholder="t('input.urlPlaceholder')"
          autocomplete="off"
          :disabled="loading"
          aria-describedby="image-url-notice"
        />
      </span>
      <button
        type="submit"
        :disabled="loading || !link.trim()"
        :aria-label="loading ? t('input.loading') : t('input.load')"
        :data-tip="compact ? t('input.load') : undefined"
      >
        <template v-if="!compact">
          <span v-if="loading" class="spinner" />
          <AppIcon v-else :icon="loadIcon" />
          {{ loading ? t("input.loading") : t("input.load") }}
        </template>
        <span v-else-if="loading" class="spinner" />
        <AppIcon v-else :icon="loadIcon" />
      </button>
    </form>
    <p v-if="compact" id="image-url-notice" class="url-notice">{{ t("input.linkNotice") }}</p>
    <div v-else ref="infoRoot" class="info" :class="{ open: infoOpen }">
      <button
        type="button"
        class="info-button"
        :aria-label="t('input.info')"
        :aria-expanded="infoOpen"
        aria-describedby="privacy-notes"
        @click="infoOpen = !infoOpen"
        @keydown.esc="infoOpen = false"
      >
        <AppIcon :icon="info" />
      </button>
      <div id="privacy-notes" class="info-tip" role="tooltip">
        <p>{{ t("app.tagline") }}</p>
        <p id="image-url-notice">{{ t("input.linkNotice") }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.input {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

.drop-zone {
  display: grid;
  gap: var(--space-3);
  place-items: center;
  align-content: center;
  min-height: 15rem;
  padding: 24px;
  border: 2px dashed var(--border-strong);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
}

.drop-zone:hover {
  border-color: var(--accent);
}

.action {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 22px;
  border: 1px solid var(--text);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font-size: var(--step-0);
}

.compact .action {
  display: contents;
}

/* Hover and keyboard focus swap the two tones, so the control reads as an action. */
.drop-zone:hover .action,
.drop-zone:focus-visible .action {
  background: var(--text);
  color: var(--surface);
}

.compact .drop-zone:hover .action,
.compact .drop-zone:focus-visible .action {
  background: none;
  color: inherit;
}

.compact .drop-zone {
  min-height: 0;
  padding: 10px 12px;
  border-width: 1px;
  border-style: solid;
}

.drop-title {
  font-weight: 600;
}

.drop-hint {
  color: var(--text-muted);
  font-size: 0.9rem;
}

.url-form {
  display: flex;
  gap: 8px;
}

.url-form button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.url-field {
  position: relative;
  display: flex;
  flex: 1;
  min-width: 0;
}

.url-field input {
  flex: 1;
  min-width: 0;
}

.link-icon {
  position: absolute;
  top: 50%;
  left: 10px;
  width: 18px;
  height: 18px;
  color: var(--text-muted);
  transform: translateY(-50%);
}

.link-icon + input {
  padding-left: 36px;
}

.compact .drop-zone {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .spinner {
    animation-duration: 3s;
  }
}

.url-notice {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.info {
  position: absolute;
  top: 8px;
  right: 8px;
}

.info-button {
  display: grid;
  place-items: center;
  width: 28px;
  height: 28px;
  min-height: 0;
  padding: 0;
  border-color: transparent;
  background: transparent;
  color: var(--text-muted);
}

.info-button .app-icon {
  width: 16px;
  height: 16px;
}

.info-button:hover,
.info-button:focus-visible {
  color: var(--text);
}

.info-tip {
  position: absolute;
  right: 0;
  bottom: calc(100% + 4px);
  z-index: 2;
  display: grid;
  gap: 8px;
  width: min(18rem, 80vw);
  padding: 10px 12px;
  border-radius: 6px;
  background: var(--text);
  color: var(--bg);
  font-size: 0.85rem;
  line-height: 1.35;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.1s;
}

.info-tip p {
  margin: 0;
}

.info.open .info-tip {
  opacity: 1;
  pointer-events: auto;
}

/* The tip is part of .info, so the pointer can move onto it without closing it (WCAG 1.4.13). */
@media (hover: hover) {
  body:not(.tips-off) .info:hover .info-tip {
    opacity: 1;
    pointer-events: auto;
  }
}

body:not(.tips-off) .info:focus-within .info-tip {
  opacity: 1;
}

@media (pointer: coarse) {
  .info-button {
    width: 44px;
    height: 44px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .info-tip {
    transition: none;
  }
}
</style>
