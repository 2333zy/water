<template>
  <div ref="chartRef" class="chart"></div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { ensureLineChartDeps } from '../utils/echartsLoader'

const props = defineProps({ options: Object })
const chartRef = ref(null)
let chart = null
let observer = null
let latestOptions = props.options
let cancelled = false

function resize() {
  chart && chart.resize()
}

async function initChart() {
  if (!chartRef.value || chart || cancelled) return
  const echarts = await ensureLineChartDeps()
  if (cancelled || !chartRef.value || chart) return
  chart = echarts.init(chartRef.value)
  chart.setOption(latestOptions || {})
  window.addEventListener('resize', resize)
}

onMounted(() => {
  if (typeof IntersectionObserver === 'undefined') {
    initChart()
    return
  }

  observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      initChart()
      observer && observer.disconnect()
      observer = null
    }
  }, { rootMargin: '120px' })

  observer.observe(chartRef.value)
})

watch(() => props.options, (v) => {
  latestOptions = v
  if (chart && v) chart.setOption(v, true)
})

onBeforeUnmount(() => {
  cancelled = true
  observer && observer.disconnect()
  window.removeEventListener('resize', resize)
  chart && chart.dispose()
})
</script>

<style scoped>
.chart { width:100%; height:300px; position:relative; }
</style>
