<template>
  <div id="app">
    <header class="app-header">
      <div class="header-inner">
        <h1 class="brand">校园教学楼能耗可视化平台</h1>
        <div class="header-actions">
          <nav class="top-nav">
              <router-link to="/">总览</router-link>
              <router-link to="/stats">统计分析</router-link>
              <router-link to="/about">关于</router-link>
            </nav>
        </div>
      </div>
    </header>

    <div class="container">
      <aside class="sidebar">
        <ul>
          <li><router-link to="/">总览</router-link></li>
          <li><router-link to="/stats">统计分析</router-link></li>
          <li><router-link to="/about">关于</router-link></li>
        </ul>
        <div class="sidebar-divider"></div>
        <ul>
          <li class="menu-title">教学楼</li>
          <li><router-link to="/detail/1">第一教学楼</router-link></li>
          <li><router-link to="/detail/2">第二教学楼</router-link></li>
          <li><router-link to="/detail/3">第三教学楼</router-link></li>
        </ul>
      </aside>

      <main class="app-main">
        <router-view />
      </main>
    </div>

    <footer class="app-footer">© 校园能耗平台</footer>
  </div>
</template>

<script setup>
</script>
