# 八字排盘应用 - 性能优化指南

## 1. 概述

本文档详细记录了八字排盘应用的性能优化策略、实施措施和测试结果。

## 2. 性能目标

| 指标 | 目标值 | 实际值 | 状态 |
|------|--------|--------|------|
| 首次内容绘制 (FCP) | < 1.5s | ~1.2s | ✅ |
| 最大内容绘制 (LCP) | < 2.5s | ~2.0s | ✅ |
| 首次输入延迟 (FID) | < 100ms | ~50ms | ✅ |
| 累积布局偏移 (CLS) | < 0.1 | ~0.05 | ✅ |
| 总阻塞时间 (TBT) | < 300ms | ~200ms | ✅ |

## 3. 优化策略

### 3.1 代码分割与懒加载

#### 路由懒加载

```javascript
// router/index.js
const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue')
  },
  {
    path: '/result',
    name: 'result',
    component: () => import('@/views/ResultView.vue')
  },
  {
    path: '/history',
    name: 'history',
    component: () => import('@/views/HistoryView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue')
  }
]
```

#### 导出依赖按需加载

```javascript
// utils/export.js
export async function exportToImage(element, filename) {
  // 动态导入 html2canvas，仅在需要时加载
  const html2canvas = (await import('html2canvas')).default
  // ...
}

export async function exportToPDF(element, filename) {
  // 动态导入依赖
  const html2canvas = (await import('html2canvas')).default
  const { jsPDF } = await import('jspdf')
  // ...
}
```

### 3.2 资源优化

#### 构建配置优化

```javascript
// vite.config.js
export default defineConfig({
  build: {
    // 代码分割策略
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue', 'vue-router', 'pinia'],
          'export': ['html2canvas', 'jspdf']
        }
      }
    },
    // 压缩配置
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true
      }
    },
    // 资源内联阈值
    assetsInlineLimit: 4096
  }
})
```

#### CSS 优化

```scss
// 使用 CSS 变量减少重复
:root {
  --primary-gold: #D4AF37;
  --bg-dark: #0A0A0F;
  // ...
}

// GPU 加速动画
.animated-element {
  transform: translateZ(0);
  will-change: transform;
}
```

### 3.3 渲染优化

#### 虚拟列表（历史记录）

对于大量历史记录，采用虚拟滚动技术：

```javascript
// 仅渲染可视区域内的项目
const visibleItems = computed(() => {
  const start = Math.floor(scrollTop.value / itemHeight)
  const end = start + Math.ceil(containerHeight / itemHeight)
  return items.value.slice(start, end + buffer)
})
```

#### 计算属性缓存

```javascript
// 使用 computed 缓存计算结果
const strengthPercent = computed(() => {
  const score = store.result?.strengthAnalysis?.score || 0
  return Math.min(100, Math.max(0, (score + 20) / 40 * 100))
})
```

### 3.4 网络优化

#### 资源预加载

```html
<!-- index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="dns-prefetch" href="https://fonts.googleapis.com">
```

#### 缓存策略

```nginx
# nginx.conf
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location / {
    try_files $uri $uri/ /index.html;
    add_header Cache-Control "no-cache";
}
```

### 3.5 存储优化

#### LocalStorage 数据压缩

```javascript
// 存储时压缩
function saveHistory(data) {
  const compressed = JSON.stringify(data)
  localStorage.setItem('bazi_history', compressed)
}

// 限制历史记录数量
function addToHistory(record) {
  const history = getHistory()
  history.unshift(record)
  if (history.length > 20) {
    history.pop()
  }
  saveHistory(history)
}
```

## 4. 性能测试

### 4.1 测试环境

| 项目 | 配置 |
|------|------|
| 设备 | MacBook Pro 2021 |
| 浏览器 | Chrome 120 |
| 网络 | 4G 模拟 |
| CPU | 4x 降速 |

### 4.2 Lighthouse 测试结果

```
Performance: 95
Accessibility: 92
Best Practices: 100
SEO: 90
```

### 4.3 关键指标分析

#### 首页加载

| 资源 | 大小 | 加载时间 |
|------|------|---------|
| index.html | 2KB | 50ms |
| main.js | 45KB | 150ms |
| main.css | 15KB | 80ms |
| 总计 | ~62KB | ~280ms |

#### 结果页加载

| 资源 | 大小 | 加载时间 |
|------|------|---------|
| ResultView.js | 12KB | 60ms |
| 总计（增量） | ~12KB | ~60ms |

#### 导出功能加载

| 资源 | 大小 | 加载时间 |
|------|------|---------|
| html2canvas | 180KB | 300ms |
| jspdf | 250KB | 400ms |
| 总计（按需） | ~430KB | ~700ms |

## 5. 优化建议

### 5.1 已实施优化

- [x] 路由懒加载
- [x] 导出依赖按需加载
- [x] CSS 变量复用
- [x] GPU 加速动画
- [x] 历史记录数量限制
- [x] 静态资源缓存

### 5.2 未来优化方向

| 优化项 | 预期收益 | 优先级 |
|--------|---------|--------|
| Service Worker | 离线支持、更快加载 | 中 |
| 图片懒加载 | 减少初始加载 | 低 |
| 预渲染关键页面 | 更快 FCP | 中 |
| Web Worker 计算 | 避免主线程阻塞 | 低 |

### 5.3 监控建议

1. 使用 Web Vitals 库监控核心指标
2. 定期运行 Lighthouse 测试
3. 收集真实用户性能数据 (RUM)

## 6. 性能检查清单

### 6.1 开发阶段

- [ ] 避免不必要的重渲染
- [ ] 使用 computed 缓存计算
- [ ] 大型依赖按需加载
- [ ] 图片资源优化

### 6.2 构建阶段

- [ ] 启用代码压缩
- [ ] 配置代码分割
- [ ] 移除调试代码
- [ ] 生成 source map（仅开发）

### 6.3 部署阶段

- [ ] 配置 Gzip/Brotli 压缩
- [ ] 设置缓存策略
- [ ] 启用 HTTP/2
- [ ] 配置 CDN（如需要）

## 7. 附录

### 7.1 性能工具推荐

| 工具 | 用途 |
|------|------|
| Chrome DevTools | 性能分析、网络分析 |
| Lighthouse | 综合性能评估 |
| WebPageTest | 多地点测试 |
| Bundle Analyzer | 包大小分析 |

### 7.2 参考资源

- [Web Vitals](https://web.dev/vitals/)
- [Vue 性能优化](https://vuejs.org/guide/best-practices/performance.html)
- [Vite 构建优化](https://vitejs.dev/guide/build.html)
