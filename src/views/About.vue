<template>
  <div>
    <section class="card" style="padding:18px; background:var(--card-bg); border-radius:12px; box-shadow:0 6px 18px rgba(15,23,42,0.04)">
      <h2>关于 — 校园教学楼能耗可视化平台</h2>
      <p>本项目用于展示教学楼的水电能耗趋势与统计，帮助后勤管理人员快速了解能耗分布并定位高能耗区域。</p>
      <h3>技术栈</h3>
      <ul>
        <li>前端：Vue 3 + Vite</li>
        <li>图表：ECharts</li>
        <li>HTTP：Axios</li>
        <li>Mock：JSON Server</li>
      </ul>
      <h3>功能亮点</h3>
      <ul>
        <li>总览页：关键数据卡片、最近7天趋势、教学楼排行与占比</li>
        <li>详情页：教学楼日/月趋势、数据表格</li>
        <li>统计分析：同比/环比与整体趋势对比</li>
      </ul>
      <h3>部署</h3>
      <p>可用 `npm run build` 生成 `dist/`，并部署到 GitHub Pages、Vercel 或 Netlify。</p>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.card h2{ margin-top:0 }
</style>
