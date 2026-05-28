<template>
  <div>
    <section class="cards">
      <DataCard title="今日总用电量" :value="todayElectricity" suffix=" kWh" />
      <DataCard title="今日总用水量" :value="todayWater" suffix=" m³" />
      <DataCard title="本月累计用电" :value="monthElectricityTotal" suffix=" kWh" />
      <DataCard title="本月累计用水" :value="monthWaterTotal" suffix=" m³" />
    </section>

    <section class="chart-panel">
      <div class="chart-tabs">
        <button :class="{ active: activeChart === 'electricity' }" @click="activeChart = 'electricity'">用电趋势</button>
        <button :class="{ active: activeChart === 'water' }" @click="activeChart = 'water'">用水趋势</button>
        <button :class="{ active: activeChart === 'ranking' }" @click="activeChart = 'ranking'">教学楼排行</button>
        <button :class="{ active: activeChart === 'ratio' }" @click="activeChart = 'ratio'">区域占比</button>
      </div>

      <div class="chart-col">
        <h3>{{ chartTitle }}</h3>
        <LineChart v-if="activeChart === 'electricity'" :options="lineOptionsElectricity" />
        <LineChart v-else-if="activeChart === 'water'" :options="lineOptionsWater" />
        <BarChart v-else-if="activeChart === 'ranking'" :options="barOptions" />
        <PieChart v-else :options="pieOptions" />
      </div>
    </section>

    <section>
      <h3>教学楼列表</h3>
      <ul class="building-list">
        <li v-for="b in buildings" :key="b.id">
          <router-link :to="`/detail/${b.id}`">{{ b.name }}</router-link>
          <span> 用电: {{ b.electricity }} kWh</span>
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import DataCard from '../components/DataCard.vue'
import LineChart from '../components/LineChart.vue'
import BarChart from '../components/BarChart.vue'
import PieChart from '../components/PieChart.vue'
import { getBuildings } from '../api'
import api from '../api'

const buildings = ref([])
const trends = ref({ last7DaysElectricity: [], last7DaysWater: [] })
const loading = ref(false)
const activeChart = ref('electricity')

onMounted(async () => {
  loading.value = true
  try {
    const [bRes, tRes] = await Promise.all([getBuildings(), api.get('/trends')])
    buildings.value = bRes.data
    trends.value = tRes.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})

const todayElectricity = computed(() => {
  // 简单示例：取 trends 的最后一天总和
  const arr = trends.value.last7DaysElectricity || []
  return arr.length ? arr[arr.length - 1] : 0
})
const todayWater = computed(() => {
  const arr = trends.value.last7DaysWater || []
  return arr.length ? arr[arr.length - 1] : 0
})

const monthElectricityTotal = computed(() => {
  return buildings.value.reduce((s, b) => s + (b.monthElectricity ? b.monthElectricity.reduce((a,c)=>a+c,0):0), 0)
})
const monthWaterTotal = computed(() => {
  return buildings.value.reduce((s, b) => s + (b.monthWater ? b.monthWater.reduce((a,c)=>a+c,0):0), 0)
})

const lineOptionsElectricity = computed(() => ({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['-6','-5','-4','-3','-2','-1','今天'] },
  yAxis: { type: 'value' },
  series: [{ name: '用电', type: 'line', data: trends.value.last7DaysElectricity || [] }]
}))

const lineOptionsWater = computed(() => ({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['-6','-5','-4','-3','-2','-1','今天'] },
  yAxis: { type: 'value' },
  series: [{ name: '用水', type: 'line', data: trends.value.last7DaysWater || [] }]
}))

const barOptions = computed(() => ({
  tooltip:{},
  xAxis: { type: 'category', data: buildings.value.map(b=>b.name) },
  yAxis: { type: 'value' },
  series: [{ type: 'bar', data: buildings.value.map(b=> (b.monthElectricity ? b.monthElectricity.reduce((a,c)=>a+c,0):0) ) }]
}))

const pieOptions = computed(() => ({
  tooltip: { trigger: 'item' },
  series: [
    {
      name: '占比',
      type: 'pie',
      radius: '50%',
      data: buildings.value.map(b=>({ name: b.name, value: b.electricity }))
    }
  ]
}))

const chartTitle = computed(() => {
  if (activeChart.value === 'electricity') return '最近7天用电趋势'
  if (activeChart.value === 'water') return '最近7天用水趋势'
  if (activeChart.value === 'ranking') return '教学楼月度用电量排行'
  return '教学楼用电占比'
})
</script>

<style scoped>
.chart-panel {
  margin-bottom: 18px;
  background: linear-gradient(180deg, rgba(255,255,255,0.92), #ffffff);
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 28px rgba(15, 23, 42, 0.04);
}

.chart-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
  padding: 8px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
}

.chart-tabs button {
  border: 1px solid transparent;
  background: transparent;
  color: #475569;
  border-radius: 10px;
  padding: 10px 16px;
  cursor:pointer;
  font-weight: 700;
  transition: all 0.18s ease;
}

.chart-tabs button:hover {
  background: #ffffff;
  color: #1e293b;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.06);
}

.chart-tabs button.active {
  background: linear-gradient(90deg, #1f8ef1, #2aa3ff);
  color: #fff;
  border-color: transparent;
  box-shadow: 0 10px 20px rgba(31, 142, 241, 0.24);
}

.chart-col {
  background: #fff;
  border-radius: 14px;
  padding: 14px;
  border: 1px solid #e2e8f0;
  box-shadow: inset 0 1px 0 rgba(255,255,255,0.8);
}

.chart-col h3 {
  font-size: 16px;
  color: #0f172a;
  margin-bottom: 12px;
}

.building-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.building-list li {
  padding: 14px 16px;
  margin-bottom: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  background: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  box-shadow: 0 6px 16px rgba(15, 23, 42, 0.04);
}

.building-list a {
  display: inline-block;
  color: #1f8ef1;
  font-weight: 700;
  text-decoration: none;
}

.building-list span {
  color: #475569;
  white-space: nowrap;
}
</style>
