<template>
  <div>
    <section class="cards">
      <div class="data-card">
        <div class="title">本月总用电（合计）</div>
        <div class="value">{{ monthElectricityTotal }} kWh</div>
      </div>
      <div class="data-card">
        <div class="title">本月总用水（合计）</div>
        <div class="value">{{ monthWaterTotal }} m³</div>
      </div>
      <div class="data-card">
        <div class="title">同比（上月）用电变化</div>
        <div class="value">{{ yoyElectricity }}</div>
      </div>
      <div class="data-card">
        <div class="title">环比（上周）用电变化</div>
        <div class="value">{{ momElectricity }}</div>
      </div>
    </section>

    <section class="chart-panel">
      <div class="chart-tabs">
        <button :class="{ active: activeChart === 'monthly' }" @click="activeChart = 'monthly'">月度对比</button>
        <button :class="{ active: activeChart === 'ratio' }" @click="activeChart = 'ratio'">用电占比</button>
        <button :class="{ active: activeChart === 'building' }" @click="activeChart = 'building'">按楼统计</button>
      </div>

      <div class="chart-col">
        <h3>{{ chartTitle }}</h3>
        <LineChart v-if="activeChart === 'monthly'" :options="monthLineOptions" />
        <PieChart v-else-if="activeChart === 'ratio'" :options="pieOptions" />
        <BarChart v-else :options="barOptions" />
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import LineChart from '../components/LineChart.vue'
import BarChart from '../components/BarChart.vue'
import PieChart from '../components/PieChart.vue'
import { getBuildings } from '../api'

const buildings = ref([])
const activeChart = ref('monthly')

onMounted(async () => {
  try {
    const res = await getBuildings()
    buildings.value = res.data
  } catch (e) { console.error(e) }
})

const monthElectricityTotal = computed(() => buildings.value.reduce((s,b)=> s + (b.monthElectricity? b.monthElectricity.reduce((a,c)=>a+c,0):0),0))
const monthWaterTotal = computed(() => buildings.value.reduce((s,b)=> s + (b.monthWater? b.monthWater.reduce((a,c)=>a+c,0):0),0))

// 简单同比/环比：与第一个教学楼上个月/上周比较示例（可替换更复杂逻辑）
const yoyElectricity = computed(() => {
  if (!buildings.value.length) return '-'
  // 取第一个楼的最近两个月差值百分比示例
  const arr = buildings.value[0].monthElectricity || []
  if (arr.length < 2) return '-'
  const cur = arr[arr.length-1]
  const prev = arr[arr.length-2]
  const diff = prev === 0 ? 0 : Math.round(((cur - prev) / prev) * 100)
  return diff + '%'
})

const momElectricity = computed(() => {
  // 使用 dayElectricity 的最后两天作为环比示例
  if (!buildings.value.length) return '-'
  const arr = buildings.value[0].dayElectricity || []
  if (arr.length < 2) return '-'
  const cur = arr[arr.length-1]
  const prev = arr[arr.length-2]
  const diff = prev === 0 ? 0 : Math.round(((cur - prev) / prev) * 100)
  return diff + '%'
})

const monthLineOptions = computed(() => ({
  tooltip:{ trigger:'axis' },
  xAxis:{ type:'category', data: Array.from({length:12},(_,i)=>`${i+1}月`) },
  yAxis:{ type:'value' },
  series: [{ name:'全校用电', type:'line', data: Array.from({length:12}, (_,i)=> buildings.value.reduce((s,b)=> s + ((b.monthElectricity && b.monthElectricity[i]) || 0), 0)) }]
}))

const pieOptions = computed(() => ({
  tooltip:{ trigger:'item' },
  series:[{ type:'pie', radius:'50%', data: buildings.value.map(b=>({ name:b.name, value: b.electricity })) }]
}))

const barOptions = computed(() => ({
  tooltip:{},
  xAxis:{ type:'category', data: buildings.value.map(b=>b.name) },
  yAxis:{ type:'value' },
  series:[{ type:'bar', data: buildings.value.map(b=> (b.monthElectricity ? b.monthElectricity.reduce((a,c)=>a+c,0):0) ) }]
}))

const chartTitle = computed(() => {
  if (activeChart.value === 'monthly') return '月度用电对比（12个月）'
  if (activeChart.value === 'ratio') return '教学楼用电占比'
  return '按教学楼统计（本月）'
})
</script>

<style scoped>
.chart-panel {
  margin-top: 4px;
  background: linear-gradient(180deg, rgba(255,255,255,0.94), #ffffff);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
}

.chart-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 14px;
  padding: 8px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
}

.chart-tabs button {
  appearance: none;
  border: 1px solid transparent;
  background: #ffffff;
  color: #475569;
  border-radius: 12px;
  padding: 12px 14px;
  cursor: pointer;
  font-weight: 700;
  letter-spacing: 0.02em;
  transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease, color 0.18s ease;
  box-shadow: 0 2px 6px rgba(15, 23, 42, 0.04);
}

.chart-tabs button:hover {
  transform: translateY(-1px);
  color: #0f172a;
  box-shadow: 0 8px 18px rgba(15, 23, 42, 0.08);
}

.chart-tabs button.active {
  background: linear-gradient(135deg, #1f8ef1 0%, #2aa3ff 100%);
  color: #ffffff;
  box-shadow: 0 12px 24px rgba(31, 142, 241, 0.24);
}

.chart-col {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 14px;
}

.chart-col h3 {
  font-size: 16px;
  color: #0f172a;
  margin: 0 0 12px;
}

.menu-title { font-weight: 700; color: #475569; margin-bottom: 8px }

@media (max-width: 768px) {
  .chart-tabs {
    grid-template-columns: 1fr;
  }
}
</style>
