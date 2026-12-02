<script setup lang="ts">
const props = defineProps<{
  title: string
  options: string[]
  defaultValue?: string
}>()

const emit = defineEmits<{
  change: [value: string]
}>()

const handleChange = (event: Event) => {
  const select = event.target as HTMLSelectElement
  emit('change', select.value)
}
</script>

<template>
  <div class="select-form-wrap">
    <span class="select-form-title">{{ title }}</span>
    <span class="select-control">
      <select class="select-input" :value="props.defaultValue ?? props.options[0]" @change="handleChange">
        <option v-for="option in props.options" :key="option" :value="option">
          {{ option }}
        </option>
      </select>
      <svg class="select-arrow" viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="m6 8 4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </span>
  </div>
</template>

<style scoped>
.select-form-wrap {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  min-height: 68px;
  border-radius: 14px;
}

.select-form-title {
  min-width: 0;
  color: var(--color-settings-form-title);
  font-size: 14px;
  font-weight: 500;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.select-control {
  position: relative;
  flex: 0 1 164px;
  min-width: 112px;
}

.select-input {
  box-sizing: border-box;
  appearance: none;
  width: 100%;
  height: 38px;
  padding: 0 36px 0 13px;
  border: 1px solid var(--color-settings-border);
  border-radius: 9px;
  outline: none;
  background: var(--color-settings-bg);
  color: var(--color-settings-form-title);
  color-scheme: dark;
  font: inherit;
  font-size: 13px;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: border-color .2s, background-color .2s, box-shadow .2s;
}

.select-input:hover {
  border-color: #b9e8dd40;
  background: #b9e8dd0d;
}

.select-input:focus-visible {
  border-color: var(--color-settings-accent);
  box-shadow: 0 0 0 3px #b9e8dd12;
}

.select-input option {
  background: var(--color-settings-bg);
  color: var(--color-settings-form-title);
}

.select-arrow {
  position: absolute;
  top: 50%;
  right: 12px;
  width: 18px;
  height: 18px;
  color: var(--color-settings-muted);
  pointer-events: none;
  transform: translateY(-50%);
  transition: color .2s;
}

.select-control:hover .select-arrow,
.select-control:focus-within .select-arrow {
  color: var(--color-settings-accent);
}

@media (max-width: 440px) {
  .select-form-wrap {
    gap: 12px;
    padding: 14px 16px;
  }
}
</style>
