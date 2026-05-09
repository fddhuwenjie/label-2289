<template>
  <n-config-provider :theme="darkTheme" :theme-overrides="themeOverrides" :locale="zhCN" :date-locale="dateZhCN">
  <div class="app-container">
    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
      <div class="grid-pattern"></div>
    </div>
    
    <header class="app-header">
      <div class="header-content">
        <router-link to="/" class="logo">
          <div class="logo-symbol">
            <span class="symbol-inner">命</span>
            <div class="symbol-ring"></div>
          </div>
          <div class="logo-text">
            <span class="logo-title">八字排盘</span>
            <span class="logo-subtitle">BAZI DESTINY</span>
          </div>
        </router-link>
        
        <nav class="nav-menu">
          <router-link to="/" class="nav-item">
            <span class="nav-icon">◈</span>
            <span>首页</span>
          </router-link>
          <router-link to="/history" class="nav-item">
            <span class="nav-icon">◈</span>
            <span>历史</span>
          </router-link>
          <router-link to="/about" class="nav-item">
            <span class="nav-icon">◈</span>
            <span>关于</span>
          </router-link>
        </nav>
        
        <div class="header-accent"></div>
      </div>
    </header>
    
    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <footer class="app-footer">
      <div class="footer-content">
        <div class="footer-brand">
          <span class="footer-symbol">☯</span>
          <span>八字排盘</span>
        </div>
        <div class="footer-divider"></div>
        <p class="footer-text">探索命理奥秘 · 洞察人生轨迹</p>
        <p class="footer-copyright">© 2024 All Rights Reserved</p>
      </div>
    </footer>
  </div>
  </n-config-provider>
</template>

<script setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { NConfigProvider, darkTheme, zhCN, dateZhCN } from 'naive-ui'

const route = useRoute()

watch(() => route.path, () => {
  window.scrollTo(0, 0)
})

const themeOverrides = {
  common: {
    primaryColor: '#d4af37',
    primaryColorHover: '#e8c84a',
    primaryColorPressed: '#b8962e',
    primaryColorSuppl: '#d4af37',
    borderRadius: '16px',
    fontFamily: "'Noto Serif SC', 'PingFang SC', 'Microsoft YaHei', serif",
  },
  DatePicker: {
    panelColor: '#12121a',
    panelBorderRadius: '16px',
    itemBorderRadius: '8px',
    itemColorActive: '#d4af37',
    itemTextColorActive: '#0a0a0f',
    itemColorHover: 'rgba(212, 175, 55, 0.12)',
    calendarDividerColor: 'rgba(255, 255, 255, 0.06)',
    arrowColor: 'rgba(255, 255, 255, 0.4)',
  },
  Select: {
    peers: {
      InternalSelectMenu: {
        color: '#12121a',
        optionTextColorActive: '#d4af37',
        optionColorActive: 'rgba(212, 175, 55, 0.1)',
        optionColorActivePending: 'rgba(212, 175, 55, 0.15)',
        optionColorPending: 'rgba(255, 255, 255, 0.04)',
      },
    },
  },
}
</script>

<style lang="scss" scoped>
.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  position: relative;
}

// 背景装饰
.bg-decoration {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.5;
  
  &-1 {
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%);
    top: -200px;
    left: -200px;
    animation: float 20s ease-in-out infinite;
  }
  
  &-2 {
    width: 500px;
    height: 500px;
    background: radial-gradient(circle, rgba(183, 110, 121, 0.1) 0%, transparent 70%);
    bottom: -150px;
    right: -150px;
    animation: float 25s ease-in-out infinite reverse;
  }
  
  &-3 {
    width: 400px;
    height: 400px;
    background: radial-gradient(circle, rgba(0, 168, 107, 0.08) 0%, transparent 70%);
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    animation: float 30s ease-in-out infinite;
  }
}

.grid-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    linear-gradient(rgba(212, 175, 55, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(212, 175, 55, 0.03) 1px, transparent 1px);
  background-size: 100px 100px;
  mask-image: radial-gradient(ellipse at center, black 0%, transparent 70%);
}

@keyframes float {
  0%, 100% { transform: translate(0, 0); }
  33% { transform: translate(30px, -30px); }
  66% { transform: translate(-20px, 20px); }
}

// 头部
.app-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
}

.header-accent {
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  width: 200px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--primary-gold), transparent);
}

.logo {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-decoration: none;
  
  .logo-symbol {
    position: relative;
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .symbol-inner {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--primary-gold);
      z-index: 1;
    }
    
    .symbol-ring {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border: 2px solid var(--primary-gold);
      border-radius: 50%;
      opacity: 0.5;
      animation: rotate-slow 20s linear infinite;
      
      &::before {
        content: '';
        position: absolute;
        top: -4px;
        left: 50%;
        transform: translateX(-50%);
        width: 8px;
        height: 8px;
        background: var(--primary-gold);
        border-radius: 50%;
      }
    }
  }
  
  .logo-text {
    display: flex;
    flex-direction: column;
    
    .logo-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: 2px;
    }
    
    .logo-subtitle {
      font-size: 0.625rem;
      color: var(--primary-gold);
      letter-spacing: 3px;
      text-transform: uppercase;
      opacity: 0.8;
    }
  }
}

@keyframes rotate-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.nav-menu {
  display: flex;
  gap: 0.5rem;
  
  .nav-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    color: var(--text-secondary);
    text-decoration: none;
    padding: 0.75rem 1.25rem;
    border-radius: 100px;
    font-size: 0.9375rem;
    font-weight: 500;
    transition: all 0.3s ease;
    position: relative;
    
    .nav-icon {
      font-size: 0.5rem;
      opacity: 0;
      transform: scale(0);
      transition: all 0.3s ease;
    }
    
    &:hover, &.router-link-active {
      color: var(--primary-gold);
      background: rgba(212, 175, 55, 0.1);
      
      .nav-icon {
        opacity: 1;
        transform: scale(1);
      }
    }
    

  }
}

// 主内容
.app-main {
  flex: 1;
  padding: 3rem 2rem;
  position: relative;
  z-index: 1;
}

// 页面过渡
.page-enter-active,
.page-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(20px);
}

.page-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

// 页脚
.app-footer {
  position: relative;
  z-index: 1;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  background: rgba(10, 10, 15, 0.5);
  backdrop-filter: blur(10px);
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 2.5rem 2rem;
  text-align: center;
}

.footer-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.125rem;
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: 1rem;
  
  .footer-symbol {
    font-size: 1.5rem;
    color: var(--primary-gold);
  }
}

.footer-divider {
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--primary-gold), transparent);
  margin: 1rem auto;
}

.footer-text {
  color: var(--text-secondary);
  font-size: 0.875rem;
  margin-bottom: 0.5rem;
  letter-spacing: 2px;
}

.footer-copyright {
  color: var(--text-muted);
  font-size: 0.75rem;
  letter-spacing: 1px;
}

// 响应式
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
  
  .logo .logo-text .logo-subtitle {
    display: none;
  }
  
  .nav-menu {
    width: 100%;
    justify-content: center;
    
    .nav-item {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      
      .nav-icon {
        display: none;
      }
    }
  }
  
  .app-main {
    padding: 2rem 1rem;
  }
}
</style>
