<script setup lang="ts">
import { chooseLocale, useTranslation } from "../i18n";
import { isLocale, localeIds, SUPPORTED_LOCALES } from "../i18n/locales";

const { t, locale } = useTranslation();

async function onChange(event: Event) {
  const select = event.target as HTMLSelectElement;
  const chosen = select.value;
  if (!isLocale(chosen)) return;
  // Only the latest choice may put the select back; an overtaken one leaves the newer choice alone.
  if (!(await chooseLocale(chosen)) && select.value === chosen)
    select.value = locale.value;
}
</script>

<template>
  <div class="language" data-tip-below :data-tip="t('language.label')">
    <label class="visually-hidden" for="language">{{ t("language.label") }}</label>
    <select id="language" :value="locale" @change="onChange">
      <option v-for="id in localeIds" :key="id" :value="id" :lang="id" :title="SUPPORTED_LOCALES[id]">{{ id.toUpperCase() }}</option>
    </select>
  </div>
</template>

<style scoped>
.language {
  display: flex;
}

select {
  appearance: none;
  min-width: 36px;
  padding: 6px;
  font-weight: 600;
  text-align: center;
  cursor: pointer;
}

@media (pointer: coarse), (max-width: 719px) {
  select {
    min-width: 44px;
  }
}
</style>
