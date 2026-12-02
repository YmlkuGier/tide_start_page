<script setup lang="ts">
import SettingsHeading from "@/components/settingPage/settingsHeading.vue";
import SelectFrom from "@/components/settingPage/form/selectFrom.vue";
import {onMounted, ref} from "vue";
import {ConfigRepository} from "@/database/config.ts";

const options = ref(['google', 'bing', "baidu"])
const defaultSearchEngine = ref('bing')

// 设置默认搜索引擎
onMounted(async () => {
  const savedSearchEngine = await ConfigRepository.getConfig('defaultSearchEngine')
  if (typeof savedSearchEngine === 'string' && options.value.includes(savedSearchEngine)) {
    defaultSearchEngine.value = savedSearchEngine
  }
})

// 更新默认搜索引擎
async function onSearchEngineChange(value: string) {
  defaultSearchEngine.value = value
  await ConfigRepository.updateConfig('defaultSearchEngine', value)
}
</script>

<template>
  <div class="setting-content-wrap">
    <settings-heading
        settingsEyebrow="SEARCHBAR"
        title="搜索栏"
        content="自定义搜索栏外观和属性"
    />
    <div class="search-bar-form-wrap">
      <select-from
          title="默认搜索引擎" :options="options"
          :defaultValue="defaultSearchEngine"
          @change="onSearchEngineChange"
      />
    </div>
  </div>
</template>

<style scoped>
.search-bar-form-wrap {
  box-sizing: border-box;
  width: 100%;
  padding: 12px 24px;
  border: 1px solid var(--color-settings-border);
  border-radius: 18px;
  background: var(--color-settings-form-bg);
  color: var(--color-settings-form-title);
}
</style>
