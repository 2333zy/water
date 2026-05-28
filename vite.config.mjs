import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { visualizer } from 'rollup-plugin-visualizer'

const enableAnalyze = process.env.ANALYZE === '1'

export default defineConfig({
  plugins: [vue(), enableAnalyze && visualizer({ filename: 'dist/stats.html', open: false, gzipSize: true, brotliSize: true })].filter(Boolean),
  css: {
    devSourcemap: false
  },
  build: {
    cssCodeSplit: true,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('echarts')) return 'echarts'
            if (id.includes('vue')) return 'vue-vendor'
            if (id.includes('vue-router')) return 'router-vendor'
            if (id.includes('axios')) return 'request-vendor'
            return 'vendor'
          }
        }
      }
    }
  },
  server: {
    port: 5173
  }
})
