<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";
import { useTranslation } from "../i18n";

const emit = defineEmits<{ stay: []; leave: [] }>();
const { t } = useTranslation();
const dialog = useTemplateRef<HTMLDialogElement>("dialog");
const stayButton = useTemplateRef<HTMLButtonElement>("stay");

onMounted(() => {
  dialog.value?.showModal();
  stayButton.value?.focus();
});

function onCancel(event: Event) {
  event.preventDefault();
  emit("stay");
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    emit("stay");
    return;
  }
  if (event.key !== "Tab" || !dialog.value) return;
  const focusable = dialog.value.querySelectorAll<HTMLElement>("button");
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function onBackdrop(event: MouseEvent) {
  if (event.target === dialog.value) emit("stay");
}
</script>

<template>
  <dialog
    ref="dialog"
    class="leave"
    aria-modal="true"
    aria-labelledby="leave-title"
    aria-describedby="leave-description"
    @cancel="onCancel"
    @keydown="onKeydown"
    @click="onBackdrop"
  >
    <h2 id="leave-title">{{ t("leave.title") }}</h2>
    <p id="leave-description">{{ t("leave.description") }}</p>
    <div class="actions">
      <button ref="stay" type="button" class="primary stay" @click="emit('stay')">
        {{ t("leave.stay") }}
      </button>
      <button type="button" class="discard" @click="emit('leave')">
        {{ t("leave.discard") }}
      </button>
    </div>
  </dialog>
</template>

<style scoped>
.leave {
  width: min(100% - 32px, 420px);
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
  color: var(--text);
}

.leave::backdrop {
  background: rgb(0 0 0 / 0.5);
}

.leave h2 {
  margin: 0 0 8px;
  font-size: 1.2rem;
}

.leave p {
  margin: 0;
  color: var(--text-muted);
}

.actions {
  display: grid;
  gap: 4px;
  margin-top: 24px;
}

.stay {
  min-height: 44px;
  border-radius: 10px;
  font-weight: 700;
}

.discard {
  min-height: 44px;
  padding: 6px 12px;
  border: 0;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.875rem;
  text-decoration: underline;
}

.discard:hover {
  color: var(--text);
}
</style>
