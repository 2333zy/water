<template>
  <div class="data-card">
    <div class="title">{{ title }}</div>
    <div class="value">{{ displayValue }}</div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  title: String,
  value: [Number, String],
  suffix: { type: String, default: '' }
})

const displayValue = computed(() => `${props.value}${props.suffix}`)
</script>

<style scoped>
.data-card {
  background: #fff;
  padding: 16px;
  border-radius: 8px;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}
.title { color:#666; font-size:14px }
.value { font-size:20px; margin-top:8px }
</style>
