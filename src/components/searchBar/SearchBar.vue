<script setup lang="ts">
import {onBeforeUnmount, onMounted, ref, watch} from "vue";
import SearchSuggestionContainer from "@/components/searchBar/SearchSuggestionContainer.vue";
import SearchHistoryContainer from "@/components/searchBar/SearchHistoryContainer.vue";
import {useClickOutside} from "@/utils/util.ts";
import {useSearchHistory} from "@/composables/useSearchHistory.ts";
import {onSearchBarTabDown, onSearchBarTabUp, onSearchBarFocus, onSearchBarBlur} from "@/composables/useSearchBarFocus.ts";
import baiduIcon from '@/assets/svg/searchBar/engine/baidu.svg?url'
import bingIcon from '@/assets/svg/searchBar/engine/bing.svg?url'
import googleIcon from '@/assets/svg/searchBar/engine/google.svg?url'
import {ConfigRepository} from "@/database/config.ts";

const searchBarWrapRef = ref<HTMLElement | null>(null)
const suggestListRef = ref<InstanceType<typeof SearchSuggestionContainer> | null>(null)
const historyListRef = ref<InstanceType<typeof SearchHistoryContainer> | null>(null)
const isSearchOption = ref(false)
const isHistoryShow = ref(true)
const searchVal = ref('')
const searchOptionID = ref('bing')
const searchURL = ref('https://www.bing.com/search?q=')
const searchState = ref(false)
// 搜索引擎选项
const searchItem = ref([
  {
    id: 'baidu',
    name: '百度',
    url: 'https://www.baidu.com/s?wd=',
    icon: baiduIcon
  },
  {
    id: 'bing',
    name: '必应',
    url: 'https://www.bing.com/search?q=',
    icon: bingIcon
  },
  {
    id: 'google',
    name: 'Google',
    url: 'https://www.google.com/search?q=',
    icon: googleIcon
  }
])

// 获取并设定默认搜索引擎
onMounted(async () => {
  const savedSearchEngine = await ConfigRepository.getConfig('defaultSearchEngine')
  if (typeof savedSearchEngine === 'string' && searchItem.value.some(item => item.id === savedSearchEngine)) {
    searchOptionID.value = savedSearchEngine
  }
})

const openSearchOptions = () => {
  // 设置搜索引擎选项卡显示状态
  isSearchOption.value = !isSearchOption.value
}
// 设置搜索引擎
const settingSearchOptions = (id: string) => {
  searchOptionID.value = id
  searchURL.value = searchItem.value.find(item => item.id === id)?.url || ''
  isSearchOption.value = false
}
const search = () => {
  if (searchState.value) return
  if (!searchVal.value.trim()) return
  if (searchURL.value) {
    searchState.value = true
    window.location.href = searchURL.value + encodeURIComponent(searchVal.value)
    addSearchHistory(searchVal.value)
  }
}
// 焦点在输入框时监听按键函数
const handleKeyDown = (e: KeyboardEvent) => {
  if (!isHistoryShow.value && suggestListRef.value) {
    // 搜索联想列表按键监听
    suggestListRef.value.handleKeyDownSelect(e)
  }
  if (isHistoryShow.value && historyListRef.value) {
    // 搜索历史按键监听
    historyListRef.value.handleKeyDownSelect(e)
  }
}
useClickOutside(searchBarWrapRef, () => {
  isSearchOption.value = false
})

const {addSearchHistory} = useSearchHistory()

// 实时监视输入框内容
watch(searchVal, (newVal) => {
  // 输入框内容为空就显示搜索历史
  isHistoryShow.value = newVal === '';
})
onMounted(() => {
  // 监听按键, tab焦点输入框
  document.addEventListener('keydown', onSearchBarTabDown)
  document.addEventListener("keyup", onSearchBarTabUp)
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onSearchBarTabDown)
  document.removeEventListener("keyup", onSearchBarTabUp)
})
</script>

<template>
  <div class="searchBar-wrap" ref="searchBarWrapRef">
    <div class="searchBar frosted-glass-show">
      <div class="icon-wrap" @click="openSearchOptions" @mousedown.prevent>
        <img :src="searchItem.find(item => item.id === searchOptionID)?.icon" alt="">
      </div>
      <input
          id="input"
          v-model="searchVal"
          placeholder="输入搜索内容"
          @keyup.enter="search"
          @keydown="handleKeyDown"
          @click="onSearchBarFocus()"
          @blur="onSearchBarBlur()"
          autocomplete="off"
      >
      <div id="search" @click="search" @mousedown.prevent>
        <img src="@/assets/svg/searchBar/arrow_right.svg" alt="">
      </div>
    </div>
    <search-suggestion-container
        @mousedown.prevent
        ref="suggestListRef"
        v-model:search-val="searchVal"
        @search="search"
        v-show="!isHistoryShow"
    />
    <search-history-container
        @mousedown.prevent
        ref="historyListRef"
        v-model:search-val="searchVal"
        @search="search"
        v-show="isHistoryShow"
    />
    <div class="option_wrap frosted-glass-show" v-if="isSearchOption" @mousedown.prevent>
      <div class="opt" v-for="item in searchItem" :key="item.id" @click="settingSearchOptions(item.id)">
        <img :src="item.icon" alt="">
        <span>{{item.name}}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.searchBar-wrap {
  position: relative;
  width: auto;
  height: auto;
  border-radius: 25px;
  display: flex;
  align-items: start;
  justify-content: center;
  flex-direction: column;
  gap: 10px;
}
.searchBar {
  height: 50px;
  width: 600px;
  border-radius: 25px;
  display: flex;
  align-items: center;
  background-color: rgba(17, 25, 40, 0.23);
  box-shadow: 3px 3px 7px rgba(0, 0, 0, 0.3);
  transition: box-shadow 0.3s ease;
  img {
    width: 24px;
    margin-left: 10px;
    margin-right: 5px;
  }
}
.searchBar:hover {
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.4);
}
.searchBar:focus-within {
  box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.4);
}
#input {
  background-color: rgba(255, 255, 255, 0);
  border: 1px solid rgba(255, 255, 255, 0.125);
  color: var(--color-search-font);
}
#input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}
.icon-wrap {
  width: 50px;
  height: 50px;
  border-radius: 25px 0 0 25px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.icon-wrap:hover {
  background-color: var(--color-button-elevated);
}
#input {
  height: 100%;
  flex: 1;
  padding-top: 3px;
  font-size: 16px;
  font-weight: normal;
  -webkit-text-stroke: 0.5px transparent;
  border: none;
  outline: none;
  box-shadow: none;
  box-sizing: border-box;
}
#search {
  width: 60px;
  height: 50px;
  border-radius: 0 25px 25px 0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  img {
    width: 24px;
    margin-left: 5px;
    margin-right: 10px;
  }
}
#search:hover {
  background-color: var(--color-button-elevated);
}
.option_wrap {
  position: absolute;
  top: 60px;
  left: 0;
  z-index: 10;
  min-width: 150px;
  max-width: 200px;
  width: fit-content;
  height: auto;
  border-radius: 15px;
  background-color: rgba(17, 25, 40, 0.23);
  padding: 0 5px;
  margin-left: 15px;
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
}
.opt {
  border-radius: 15px;
  width: 100%;
  white-space: nowrap;
  height: 40px;
  padding: 0 10px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 5px;
  cursor: pointer;
  img {
    width: 30px;
    height: 30px;
  }
  span {
    color: rgba(255, 255, 255, 0.92);
    font-size: 16px;
    max-width: calc(100% - 40px);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    user-select: none;
  }
}
.opt:hover {
  background-color: var(--color-button-elevated);
}
img {
  user-select: none;
}
</style>