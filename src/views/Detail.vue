<template>
  <div>
    <button @click="goBack">返回</button>
    <h2>{{ building.name }}</h2>
    <div class="meta">楼层: {{ building.floorCount }} &nbsp; 教室: {{ building.roomCount }}</div>

    <section class="charts">
      <div>
        <h3>日能耗趋势</h3>
        <LineChart :options="lineDayOptions" />
      </div>
      <div>
        <h3>月能耗趋势</h3>
        <LineChart :options="lineMonthOptions" />
      </div>
      <div>
        <h3>水电对比</h3>
        <BarChart :options="barCompareOptions" />
      </div>
    </section>

    <section>
      <h3>数据表格</h3>
      <table>
        <thead><tr><th>日期</th><th>用电量</th><th>用水量</th></tr></thead>
        <tbody>
          <tr v-for="(val, idx) in dayRows" :key="idx">
            <td>{{ dates[idx] }}</td>
            <td>{{ val.e }}</td>
            <td>{{ val.w }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { getBuilding } from '../api'
import LineChart from '../components/LineChart.vue'
import BarChart from '../components/BarChart.vue'

const router = useRouter()
const route = useRoute()
const building = ref({ name: '', floorCount: 0, roomCount:0, dayElectricity: [], dayWater: [], monthElectricity: [], monthWater: [] })

async function loadBuilding(id) {
  if (!id) return
  try {
    const res = await getBuilding(id)
    building.value = res.data
  } catch (e) { console.error(e) }
}

onMounted(() => {
  loadBuilding(route.params.id)
})

// 当路由参数变化（例如从 /detail/1 切换到 /detail/2）时重新加载数据
watch(() => route.params.id, (newId) => {
  if (newId) loadBuilding(newId)
})

const lineDayOptions = computed(() => ({
  tooltip: { trigger: 'axis' },
  xAxis: { type: 'category', data: ['-6','-5','-4','-3','-2','-1','今天'] },
  yAxis: { type: 'value' },
  series: [{ name:'用电', type:'line', data: building.value.dayElectricity || [] }]
}))

const lineMonthOptions = computed(() => ({
  tooltip:{},
  xAxis: { type: 'category', data: Array.from({length:12}, (_,i)=>`${i+1}月`) },
  yAxis: { type: 'value' },
  series: [{ name:'本月用电', type:'line', data: building.value.monthElectricity || [] }]
}))

const barCompareOptions = computed(() => ({
  tooltip:{},
  legend:{},
  xAxis: { type: 'category', data: Array.from({length:12}, (_,i)=>`${i+1}月`) },
  yAxis: { type: 'value' },
  series: [
    { name:'用电', type:'bar', data: building.value.monthElectricity || [] },
    { name:'用水', type:'bar', data: building.value.monthWater || [] }
  ]
}))

const dayRows = computed(() => {
  const e = building.value.dayElectricity || []
  const w = building.value.dayWater || []
  return e.map((val, idx) => ({ e: val, w: w[idx] ?? '-' }))
})

const dates = computed(() => ['-6', '-5', '-4', '-3', '-2', '-1', '今天'])

function goBack(){ router.back() }
</script>

<style scoped>
.meta{ color:#666 }
table{ width:100%; border-collapse:collapse }
th,td{ border:1px solid #eee; padding:8px }
</style>
