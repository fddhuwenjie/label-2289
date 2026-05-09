<template>
  <div class="dayun-view" v-if="dayunResult">
    <!-- Header -->
    <header class="result-header">
      <div class="header-decoration">
        <div class="deco-line left"></div>
        <div class="deco-symbol">☯</div>
        <div class="deco-line right"></div>
      </div>
      
      <div class="header-content">
        <span class="header-badge">大运流年</span>
        <h1 class="header-title">大运流年分析</h1>
        <div class="header-info">
          <span class="info-name">{{ birthInfo.name || '命主' }}</span>
          <span class="info-divider">·</span>
          <span class="info-gender">{{ birthInfo.gender === 'male' ? '乾造' : '坤造' }}</span>
          <span class="info-divider">·</span>
          <span class="info-date">{{ formatBirthDate }}</span>
        </div>
      </div>
    </header>
    
    <!-- 大运概览 -->
    <section class="overview-section">
      <div class="section-card card">
        <div class="section-header">
          <div class="section-icon">运</div>
          <div class="section-title-group">
            <h2>大运概览</h2>
            <p>起运年龄与排盘方向</p>
          </div>
        </div>
        
        <div class="overview-content">
          <div class="overview-item">
            <div class="overview-label">起运年龄</div>
            <div class="overview-value">{{ dayunResult.startAge }}岁</div>
            <div class="overview-desc">（出生后 {{ dayunResult.daysDiff }} 天起运）</div>
          </div>
          <div class="overview-item">
            <div class="overview-label">排盘方向</div>
            <div class="overview-value" :class="dayunResult.isShunPai ? 'shun' : 'ni'">
              {{ dayunResult.direction }}
            </div>
            <div class="overview-desc">
              {{ dayunResult.isShunPai ? '阳年男/阴年女顺排' : '阴年男/阳年女逆排' }}
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 大运时间轴 -->
    <section class="timeline-section">
      <div class="section-card card">
        <div class="section-header">
          <div class="section-icon">轴</div>
          <div class="section-title-group">
            <h2>大运时间轴</h2>
            <p>8步大运（80年）运势走向</p>
          </div>
        </div>
        
        <div class="timeline-container">
          <div 
            class="timeline-item" 
            v-for="(dayun, index) in dayunResult.dayuns" 
            :key="index"
            :class="{ active: expandedIndex === index }"
          >
            <!-- 时间轴节点 -->
            <div class="timeline-node">
              <div class="node-circle" :class="getWuxingClass(dayun.pillar.gan)">
                <span class="node-index">{{ index + 1 }}</span>
              </div>
              <div class="node-line" v-if="index < dayunResult.dayuns.length - 1"></div>
            </div>
            
            <!-- 大运内容 -->
            <div class="timeline-content">
              <div class="dayun-header" @click="toggleExpand(index)">
                <div class="dayun-main">
                  <div class="dayun-pillar">
                    <span class="pillar-char" :class="getWuxingClass(dayun.pillar.gan)">
                      {{ dayun.pillar.gan }}
                    </span>
                    <span class="pillar-char" :class="getWuxingClass(dayun.pillar.zhi)">
                      {{ dayun.pillar.zhi }}
                    </span>
                  </div>
                  <div class="dayun-info">
                    <div class="dayun-age">
                      {{ dayun.startAge }} - {{ dayun.endAge }}岁
                    </div>
                    <div class="dayun-year">
                      {{ dayun.startYear }} - {{ dayun.endYear }}年
                    </div>
                  </div>
                </div>
                
                <div class="dayun-meta">
                  <div class="meta-item">
                    <span class="meta-label">十神</span>
                    <span class="meta-value">{{ dayun.shiShen.gan }}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-label">五行</span>
                    <span class="meta-wuxing">
                      <span :class="getWuxingClass(dayun.wuxing.gan)">{{ dayun.wuxing.gan }}</span>
                      <span class="wuxing-divider">/</span>
                      <span :class="getWuxingClass(dayun.wuxing.zhi)">{{ dayun.wuxing.zhi }}</span>
                    </span>
                  </div>
                  <div class="expand-icon" :class="{ expanded: expandedIndex === index }">
                    <svg viewBox="0 0 24 24" width="20" height="20">
                      <polyline points="6 9 12 15 18 9" fill="none" stroke="currentColor" stroke-width="2"/>
                    </svg>
                  </div>
                </div>
              </div>
              
              <!-- 流年展开内容 -->
              <div class="liunian-expand" v-show="expandedIndex === index">
                <div class="liunian-header">
                  <span class="liunian-title">流年详情（{{ dayun.startYear }}-{{ dayun.endYear }}年）</span>
                </div>
                <div class="liunian-grid">
                  <div 
                    class="liunian-item" 
                    v-for="liunian in dayun.liunians" 
                    :key="liunian.year"
                    :class="liunian.hint.color"
                  >
                    <div class="liunian-year">{{ liunian.year }}</div>
                    <div class="liunian-pillar">
                      <span class="liunian-char" :class="getWuxingClass(liunian.gan)">
                        {{ liunian.gan }}
                      </span>
                      <span class="liunian-char" :class="getWuxingClass(liunian.zhi)">
                        {{ liunian.zhi }}
                      </span>
                    </div>
                    <div class="liunian-shishen">{{ liunian.shiShen }}</div>
                    <div class="liunian-hint">
                      <span class="hint-level" :class="liunian.hint.color">
                        {{ liunian.hint.level }}
                      </span>
                    </div>
                    <div class="liunian-desc">{{ liunian.hint.hint }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- 操作按钮 -->
    <div class="actions-bar">
      <button class="btn btn-secondary" @click="handleBack">
        <span>返回排盘结果</span>
      </button>
    </div>
  </div>
  
  <!-- 无结果状态 -->
  <div class="no-result" v-else>
    <div class="no-result-icon">卜</div>
    <h2>暂无大运数据</h2>
    <p>请先进行八字排盘</p>
    <button class="btn btn-primary" @click="handleBack">开始排盘</button>
  </div>
</template>

<script setup>
import { computed, ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useBaziStore } from '@/stores/bazi'
import { 
  calculateDayun, 
  calculateBazi, 
  getWuxing as getWuxingUtil, 
  getWuxingClass as getWuxingClassUtil 
} from '@/utils/bazi'

const router = useRouter()
const route = useRoute()
const store = useBaziStore()

const expandedIndex = ref(null)
const dayunResult = ref(null)
const birthInfo = ref({})

const formatBirthDate = computed(() => {
  if (!birthInfo.value.year) return ''
  const { year, month, day, hour } = birthInfo.value
  return `${year}年${month}月${day}日 ${hour}时`
})

const getWuxing = (char) => getWuxingUtil(char)
const getWuxingClass = (char) => {
  const wuxing = getWuxingUtil(char)
  return getWuxingClassUtil(wuxing)
}

const toggleExpand = (index) => {
  expandedIndex.value = expandedIndex.value === index ? null : index
}

const handleBack = () => {
  if (store.result) {
    router.push('/result')
  } else {
    router.push('/')
  }
}

// 从URL参数或store获取数据
const loadData = () => {
  // 优先从URL参数获取
  const params = route.query
  if (params.year && params.month && params.day && params.hour && params.gender) {
    const info = {
      name: params.name || '',
      gender: params.gender,
      year: parseInt(params.year),
      month: parseInt(params.month),
      day: parseInt(params.day),
      hour: parseInt(params.hour),
      location: params.location || '',
      isLunar: params.isLunar === 'true'
    }
    birthInfo.value = info
    
    // 计算八字
    const baziResult = calculateBazi(info.year, info.month, info.day, info.hour)
    // 计算大运
    dayunResult.value = calculateDayun(info, baziResult)
    return
  }
  
  // 从store获取
  if (store.result && store.result.birthInfo) {
    birthInfo.value = store.result.birthInfo
    dayunResult.value = calculateDayun(store.result.birthInfo, store.result)
  }
}

onMounted(() => {
  loadData()
})
</script>

<style lang="scss" scoped>
.dayun-view {
  max-width: 1000px;
  margin: 0 auto;
}

// Header
.result-header {
  text-align: center;
  margin-bottom: 3rem;
}

.header-decoration {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
  
  .deco-line {
    width: 80px;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--primary-gold));
    
    &.right {
      background: linear-gradient(90deg, var(--primary-gold), transparent);
    }
  }
  
  .deco-symbol {
    font-size: 2rem;
    color: var(--primary-gold);
    animation: rotate-slow 20s linear infinite;
  }
}

@keyframes rotate-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.header-content {
  .header-badge {
    display: inline-block;
    padding: 0.375rem 1rem;
    background: rgba(212, 175, 55, 0.1);
    border: 1px solid rgba(212, 175, 55, 0.2);
    border-radius: 100px;
    font-size: 0.75rem;
    color: var(--primary-gold);
    letter-spacing: 2px;
    margin-bottom: 1rem;
  }
  
  .header-title {
    font-size: 2.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, var(--text-primary), var(--primary-gold));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  
  .header-info {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.75rem;
    color: var(--text-secondary);
    
    .info-name {
      font-weight: 500;
      color: var(--text-primary);
    }
    
    .info-divider {
      color: var(--primary-gold);
    }
  }
}

// Section Card
.section-card {
  margin-bottom: 2rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--border-subtle);
  
  .section-icon {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
    border: 1px solid var(--border-gold);
    border-radius: 16px;
    font-size: 1.5rem;
    color: var(--primary-gold);
  }
  
  .section-title-group {
    h2 {
      font-size: 1.25rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    
    p {
      font-size: 0.875rem;
      color: var(--text-secondary);
    }
  }
}

// 概览区域
.overview-section {
  .overview-content {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 2rem;
  }
  
  .overview-item {
    text-align: center;
    padding: 1.5rem;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-subtle);
    border-radius: 16px;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: var(--border-gold);
      background: rgba(212, 175, 55, 0.03);
    }
  }
  
  .overview-label {
    font-size: 0.75rem;
    color: var(--text-muted);
    text-transform: uppercase;
    letter-spacing: 1px;
    margin-bottom: 0.5rem;
  }
  
  .overview-value {
    font-size: 2rem;
    font-weight: 600;
    color: var(--primary-gold);
    margin-bottom: 0.25rem;
    
    &.shun {
      color: var(--wood-color);
    }
    
    &.ni {
      color: var(--water-color);
    }
  }
  
  .overview-desc {
    font-size: 0.8125rem;
    color: var(--text-secondary);
  }
}

// 时间轴
.timeline-section {
  .timeline-container {
    position: relative;
  }
  
  .timeline-item {
    display: flex;
    gap: 1.5rem;
    margin-bottom: 1.5rem;
    
    &:last-child {
      margin-bottom: 0;
    }
    
    &.active {
      .timeline-content {
        border-color: var(--border-gold);
        background: rgba(212, 175, 55, 0.03);
      }
    }
  }
  
  .timeline-node {
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
    flex-shrink: 0;
  }
  
  .node-circle {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.05);
    border: 2px solid var(--border-subtle);
    transition: all 0.3s ease;
    
    .node-index {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-secondary);
    }
    
    &.wood {
      border-color: var(--wood-color);
      background: rgba(125, 211, 160, 0.1);
      .node-index { color: var(--wood-color); }
    }
    &.fire {
      border-color: var(--fire-color);
      background: rgba(255, 138, 128, 0.1);
      .node-index { color: var(--fire-color); }
    }
    &.earth {
      border-color: var(--earth-color);
      background: rgba(255, 213, 79, 0.1);
      .node-index { color: var(--earth-color); }
    }
    &.metal {
      border-color: var(--metal-color);
      background: rgba(232, 234, 237, 0.1);
      .node-index { color: var(--metal-color); }
    }
    &.water {
      border-color: var(--water-color);
      background: rgba(130, 177, 255, 0.1);
      .node-index { color: var(--water-color); }
    }
  }
  
  .node-line {
    width: 2px;
    flex: 1;
    background: var(--border-subtle);
    margin-top: 0.5rem;
  }
  
  .timeline-content {
    flex: 1;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-subtle);
    border-radius: 16px;
    overflow: hidden;
    transition: all 0.3s ease;
  }
  
  .dayun-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.25rem 1.5rem;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      background: rgba(255, 255, 255, 0.03);
    }
  }
  
  .dayun-main {
    display: flex;
    align-items: center;
    gap: 1.5rem;
  }
  
  .dayun-pillar {
    display: flex;
    gap: 0.5rem;
  }
  
  .pillar-char {
    font-size: 1.75rem;
    font-weight: 600;
    
    &.wood { color: var(--wood-color); }
    &.fire { color: var(--fire-color); }
    &.earth { color: var(--earth-color); }
    &.metal { color: var(--metal-color); }
    &.water { color: var(--water-color); }
  }
  
  .dayun-info {
    .dayun-age {
      font-size: 1.125rem;
      font-weight: 600;
      color: var(--text-primary);
      margin-bottom: 0.25rem;
    }
    
    .dayun-year {
      font-size: 0.8125rem;
      color: var(--text-secondary);
    }
  }
  
  .dayun-meta {
    display: flex;
    align-items: center;
    gap: 2rem;
  }
  
  .meta-item {
    text-align: center;
    
    .meta-label {
      display: block;
      font-size: 0.625rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.25rem;
    }
    
    .meta-value {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--primary-gold);
    }
    
    .meta-wuxing {
      font-size: 0.875rem;
      font-weight: 500;
      
      .wuxing-divider {
        color: var(--text-muted);
        margin: 0 0.25rem;
      }
      
      .wood { color: var(--wood-color); }
      .fire { color: var(--fire-color); }
      .earth { color: var(--earth-color); }
      .metal { color: var(--metal-color); }
      .water { color: var(--water-color); }
    }
  }
  
  .expand-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.05);
    color: var(--text-secondary);
    transition: all 0.3s ease;
    
    svg {
      transition: transform 0.3s ease;
    }
    
    &.expanded {
      background: rgba(212, 175, 55, 0.1);
      color: var(--primary-gold);
      
      svg {
        transform: rotate(180deg);
      }
    }
  }
  
  // 流年展开
  .liunian-expand {
    padding: 0 1.5rem 1.5rem;
    border-top: 1px solid var(--border-subtle);
    animation: expandIn 0.3s ease;
  }
  
  @keyframes expandIn {
    from {
      opacity: 0;
      max-height: 0;
    }
    to {
      opacity: 1;
      max-height: 500px;
    }
  }
  
  .liunian-header {
    padding: 1rem 0;
    
    .liunian-title {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--primary-gold);
    }
  }
  
  .liunian-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 0.75rem;
  }
  
  .liunian-item {
    padding: 0.75rem;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    text-align: center;
    transition: all 0.3s ease;
    
    &:hover {
      border-color: var(--border-gold);
      background: rgba(212, 175, 55, 0.03);
    }
    
    &.good {
      border-color: rgba(125, 211, 160, 0.3);
      background: rgba(125, 211, 160, 0.05);
    }
    
    &.bad {
      border-color: rgba(255, 138, 128, 0.3);
      background: rgba(255, 138, 128, 0.05);
    }
    
    &.medium {
      border-color: rgba(255, 213, 79, 0.3);
      background: rgba(255, 213, 79, 0.05);
    }
  }
  
  .liunian-year {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--text-primary);
    margin-bottom: 0.5rem;
  }
  
  .liunian-pillar {
    display: flex;
    justify-content: center;
    gap: 0.25rem;
    margin-bottom: 0.5rem;
  }
  
  .liunian-char {
    font-size: 1rem;
    font-weight: 500;
    
    &.wood { color: var(--wood-color); }
    &.fire { color: var(--fire-color); }
    &.earth { color: var(--earth-color); }
    &.metal { color: var(--metal-color); }
    &.water { color: var(--water-color); }
  }
  
  .liunian-shishen {
    font-size: 0.6875rem;
    color: var(--text-muted);
    margin-bottom: 0.5rem;
  }
  
  .liunian-hint {
    margin-bottom: 0.5rem;
    
    .hint-level {
      display: inline-block;
      padding: 0.125rem 0.5rem;
      border-radius: 100px;
      font-size: 0.625rem;
      font-weight: 600;
      
      &.good {
        background: rgba(125, 211, 160, 0.15);
        color: var(--wood-color);
      }
      
      &.bad {
        background: rgba(255, 138, 128, 0.15);
        color: var(--fire-color);
      }
      
      &.medium {
        background: rgba(255, 213, 79, 0.15);
        color: var(--earth-color);
      }
      
      &.neutral {
        background: rgba(232, 234, 237, 0.15);
        color: var(--metal-color);
      }
    }
  }
  
  .liunian-desc {
    font-size: 0.625rem;
    color: var(--text-secondary);
    line-height: 1.5;
  }
}

// Actions
.actions-bar {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-subtle);
}

// No Result
.no-result {
  text-align: center;
  padding: 6rem 2rem;
  
  .no-result-icon {
    font-size: 4rem;
    color: var(--primary-gold);
    margin-bottom: 1.5rem;
    opacity: 0.5;
  }
  
  h2 {
    font-size: 1.5rem;
    margin-bottom: 0.75rem;
  }
  
  p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }
}

// Responsive
@media (max-width: 768px) {
  .overview-section {
    .overview-content {
      grid-template-columns: 1fr;
    }
  }
  
  .timeline-section {
    .timeline-item {
      flex-direction: column;
      gap: 0.5rem;
    }
    
    .timeline-node {
      flex-direction: row;
      gap: 0.5rem;
    }
    
    .node-line {
      width: auto;
      height: 2px;
      flex: 1;
      margin-top: 0;
    }
    
    .dayun-header {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }
    
    .dayun-meta {
      width: 100%;
      justify-content: space-between;
    }
    
    .liunian-grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
}
</style>
