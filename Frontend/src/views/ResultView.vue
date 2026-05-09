<template>
  <div class="result-view" v-if="store.result">
    <!-- 可导出区域 -->
    <div ref="resultContainer" class="export-container">
      <!-- Header -->
      <header class="result-header">
        <div class="header-decoration">
          <div class="deco-line left"></div>
          <div class="deco-symbol">☯</div>
          <div class="deco-line right"></div>
        </div>
        
        <div class="header-content">
          <span class="header-badge">命盘解析</span>
          <h1 class="header-title">八字排盘结果</h1>
          <div class="header-info">
            <span class="info-name">{{ store.result.birthInfo.name || '命主' }}</span>
            <span class="info-divider">·</span>
            <span class="info-gender">{{ store.result.birthInfo.gender === 'male' ? '乾造' : '坤造' }}</span>
            <span class="info-divider">·</span>
            <span class="info-date">{{ formatBirthDate }}</span>
            <template v-if="store.result.birthInfo.location">
              <span class="info-divider">·</span>
              <span class="info-location">{{ store.result.birthInfo.location }}</span>
            </template>
          </div>
        </div>
      </header>
      
      <!-- 四柱八字 -->
      <section class="bazi-section">
        <div class="section-card card">
          <div class="section-header">
            <div class="section-icon">柱</div>
            <div class="section-title-group">
              <h2>四柱八字</h2>
              <p>年月日时四柱命盘</p>
            </div>
          </div>
          
          <div class="pillars-container">
            <div class="pillar" v-for="(pillar, key) in pillars" :key="key">
              <div class="pillar-header">
                <span class="pillar-label">{{ pillar.label }}</span>
                <span class="pillar-shishen">{{ store.result.shiShen[key].gan }}</span>
              </div>
              
              <div class="pillar-body">
                <div class="pillar-char gan" :class="getWuxingClass(store.result.bazi[key].gan)">
                  <span class="char-main">{{ store.result.bazi[key].gan }}</span>
                  <span class="char-wuxing">{{ getWuxing(store.result.bazi[key].gan) }}</span>
                </div>
                
                <div class="pillar-divider">
                  <span class="divider-dot"></span>
                </div>
                
                <div class="pillar-char zhi" :class="getWuxingClass(store.result.bazi[key].zhi)">
                  <span class="char-main">{{ store.result.bazi[key].zhi }}</span>
                  <span class="char-wuxing">{{ getWuxing(store.result.bazi[key].zhi) }}</span>
                </div>
              </div>
              
              <div class="pillar-footer">
                <div class="canggan-label">藏干</div>
                <div class="canggan-list">
                  <span 
                    v-for="(cg, idx) in store.result.cangGan[key]" 
                    :key="idx"
                    class="canggan-item"
                    :class="getWuxingClass(cg)"
                  >
                    {{ cg }}
                  </span>
                </div>
                <div class="zhi-shishen">{{ store.result.shiShen[key].zhi }}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <!-- 五行分析 -->
      <section class="wuxing-section">
        <div class="section-card card">
          <div class="section-header">
            <div class="section-icon">行</div>
            <div class="section-title-group">
              <h2>五行分布</h2>
              <p>命局五行能量分析</p>
            </div>
          </div>
          
          <div class="wuxing-content">
            <div class="wuxing-chart">
              <div 
                class="wuxing-item" 
                v-for="(count, element) in store.result.wuxingStats" 
                :key="element"
              >
                <div class="wuxing-visual">
                  <div class="wuxing-circle" :class="getWuxingClass(element)">
                    <span class="circle-char">{{ element }}</span>
                    <svg class="circle-progress" viewBox="0 0 100 100">
                      <circle class="progress-bg" cx="50" cy="50" r="45"/>
                      <circle 
                        class="progress-fill" 
                        cx="50" cy="50" r="45"
                        :style="{ strokeDashoffset: 283 - (count / 8 * 283) }"
                      />
                    </svg>
                  </div>
                  <span class="wuxing-count">{{ count }}</span>
                </div>
                <span class="wuxing-name">{{ element }}</span>
              </div>
            </div>
            
            <div class="daymaster-card">
              <div class="daymaster-header">
                <span class="daymaster-label">日主</span>
                <div class="daymaster-char" :class="getWuxingClass(store.result.dayMaster)">
                  {{ store.result.dayMaster }}
                </div>
                <span class="daymaster-wuxing">{{ store.result.dayMasterWuxing }}</span>
              </div>
              
              <div class="strength-indicator">
                <div class="strength-bar">
                  <div 
                    class="strength-fill" 
                    :class="strengthClass"
                    :style="{ width: strengthPercent + '%' }"
                  ></div>
                  <div class="strength-marker" :style="{ left: strengthPercent + '%' }">
                    <span class="marker-label">{{ store.result.strengthAnalysis.strength }}</span>
                  </div>
                </div>
                <div class="strength-labels">
                  <span>身弱</span>
                  <span>中和</span>
                  <span>身强</span>
                </div>
              </div>
              
              <p class="strength-desc">{{ store.result.strengthAnalysis.description }}</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- 格局分析 -->
      <section class="pattern-section" v-if="store.result.patterns.length">
        <div class="section-card card">
          <div class="section-header">
            <div class="section-icon">格</div>
            <div class="section-title-group">
              <h2>格局分析</h2>
              <p>命局格局类型判断</p>
            </div>
          </div>
          
          <div class="pattern-list">
            <div class="pattern-item" v-for="(pattern, idx) in store.result.patterns" :key="idx">
              <div class="pattern-badge">{{ pattern.name }}</div>
              <p class="pattern-desc">{{ pattern.description }}</p>
            </div>
          </div>
        </div>
      </section>
      
      <!-- 十神说明 -->
      <section class="shishen-section">
        <div class="section-card card">
          <div class="section-header">
            <div class="section-icon">神</div>
            <div class="section-title-group">
              <h2>十神关系</h2>
              <p>命理十神含义解读</p>
            </div>
          </div>
          
          <div class="shishen-grid">
            <div class="shishen-item" v-for="item in shishenExplain" :key="item.name">
              <div class="shishen-name">{{ item.name }}</div>
              <div class="shishen-desc">{{ item.desc }}</div>
            </div>
          </div>
        </div>
      </section>
    </div>
    
    <!-- 导出错误提示 -->
    <div class="export-error" v-if="exportError">
      <span>{{ exportError }}</span>
      <button @click="exportError = ''">×</button>
    </div>
    
    <!-- 操作按钮 -->
    <div class="actions-bar">
      <div class="export-group">
        <button class="btn btn-outline" @click="handleExportImage" :disabled="isExportingImage || isExportingPDF">
          <span>{{ isExportingImage ? '导出中...' : '导出图片' }}</span>
        </button>
        <button class="btn btn-outline" @click="handleExportPDF" :disabled="isExportingImage || isExportingPDF">
          <span>{{ isExportingPDF ? '导出中...' : '导出PDF' }}</span>
        </button>
        <button class="btn btn-outline" @click="handleExportText" :disabled="isExportingImage || isExportingPDF">
          <span>导出文本</span>
        </button>
      </div>
      <div class="action-group">
        <button class="btn btn-outline" @click="handleDayun">
          <span>大运流年</span>
        </button>
        <div class="share-wrapper">
          <button class="btn btn-primary" @click="handleShare">
            <span>分享结果</span>
          </button>
          <!-- 分享菜单 -->
          <div class="share-menu" v-if="showShareMenu">
            <button class="share-option" @click="handleQuickShare">
              <span class="share-icon">📋</span>
              <span>{{ supportsSystemShare ? '系统分享' : '复制文本' }}</span>
            </button>
            <div class="share-divider"></div>
            <button 
              v-for="platform in sharePlatforms" 
              :key="platform.id"
              class="share-option"
              @click="handleShareToPlatform(platform.id)"
            >
              <span class="share-icon">{{ platform.icon }}</span>
              <span>{{ platform.name }}</span>
            </button>
          </div>
        </div>
        <button class="btn btn-secondary" @click="handleBack">
          <span>重新排盘</span>
        </button>
      </div>
    </div>
    
    <!-- 分享成功提示 -->
    <div class="share-toast" v-if="shareMessage">
      {{ shareMessage }}
    </div>
  </div>
  
  <!-- 无结果状态 -->
  <div class="no-result" v-else>
    <div class="no-result-icon">卜</div>
    <h2>暂无排盘结果</h2>
    <p>请先输入出生信息进行排盘</p>
    <button class="btn btn-primary" @click="handleBack">开始排盘</button>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBaziStore } from '@/stores/bazi'
import { getWuxing as getWuxingUtil, getWuxingClass as getWuxingClassUtil } from '@/utils/bazi'
import { exportToImage, exportToPDF, exportToText, share, shareToSocialPlatform, getSharePlatforms, isSystemShareSupported } from '@/utils/export'

const router = useRouter()
const store = useBaziStore()

// 导出相关
const isExportingImage = ref(false)
const isExportingPDF = ref(false)
const exportError = ref('')
const resultContainer = ref(null)
const showShareMenu = ref(false)
const shareMessage = ref('')

// 分享平台列表
const sharePlatforms = getSharePlatforms()
const supportsSystemShare = isSystemShareSupported()

const pillars = {
  year: { label: '年柱' },
  month: { label: '月柱' },
  day: { label: '日柱' },
  hour: { label: '时柱' }
}

const formatBirthDate = computed(() => {
  if (!store.result?.birthInfo) return ''
  const { year, month, day, hour } = store.result.birthInfo
  return `${year}年${month}月${day}日 ${hour}时`
})

const strengthClass = computed(() => {
  const strength = store.result?.strengthAnalysis?.strength
  if (strength === '身强') return 'strong'
  if (strength === '身弱') return 'weak'
  return 'neutral'
})

const strengthPercent = computed(() => {
  const score = store.result?.strengthAnalysis?.score || 0
  // 将分数映射到0-100
  return Math.min(100, Math.max(0, (score + 20) / 40 * 100))
})

const getWuxing = (char) => getWuxingUtil(char)
const getWuxingClass = (char) => {
  const wuxing = getWuxingUtil(char)
  return getWuxingClassUtil(wuxing)
}

const shishenExplain = [
  { name: '比肩', desc: '同我者，主兄弟朋友、竞争合作' },
  { name: '劫财', desc: '同我异性，主竞争破财、人际关系' },
  { name: '食神', desc: '我生者，主才华口福、子女缘分' },
  { name: '伤官', desc: '我生异性，主聪明叛逆、创意表达' },
  { name: '偏财', desc: '我克者，主横财投资、父亲缘分' },
  { name: '正财', desc: '我克异性，主正财妻子、稳定收入' },
  { name: '偏官', desc: '克我者，主权威压力、事业挑战' },
  { name: '正官', desc: '克我异性，主事业名誉、丈夫缘分' },
  { name: '偏印', desc: '生我者，主偏学艺术、特殊才能' },
  { name: '正印', desc: '生我异性，主学业母亲、贵人相助' }
]

// 导出为图片
const handleExportImage = async () => {
  if (!resultContainer.value) return
  isExportingImage.value = true
  exportError.value = ''
  
  try {
    await exportToImage(resultContainer.value, `八字排盘-${store.result.birthInfo.name || '命主'}`)
  } catch (error) {
    exportError.value = error.message
  } finally {
    isExportingImage.value = false
  }
}

// 导出为PDF
const handleExportPDF = async () => {
  if (!resultContainer.value) return
  isExportingPDF.value = true
  exportError.value = ''
  
  try {
    await exportToPDF(resultContainer.value, `八字排盘-${store.result.birthInfo.name || '命主'}`)
  } catch (error) {
    exportError.value = error.message
  } finally {
    isExportingPDF.value = false
  }
}

// 导出为文本
const handleExportText = () => {
  exportToText(store.result, `八字排盘-${store.result.birthInfo.name || '命主'}`)
}

const handleShare = async () => {
  showShareMenu.value = !showShareMenu.value
}

const handleQuickShare = async () => {
  const result = await share(store.result)
  if (result.success) {
    shareMessage.value = result.method === 'system' ? '分享成功' : '已复制到剪贴板'
    setTimeout(() => { shareMessage.value = '' }, 2000)
  }
  showShareMenu.value = false
}

const handleShareToPlatform = (platformId) => {
  shareToSocialPlatform(platformId, store.result)
  showShareMenu.value = false
}

const handleBack = () => {
  router.push('/')
}

const handleDayun = () => {
  if (store.result && store.result.birthInfo) {
    const { name, gender, year, month, day, hour, location, isLunar } = store.result.birthInfo
    router.push({
      path: '/dayun',
      query: {
        name: name || '',
        gender,
        year,
        month,
        day,
        hour,
        location: location || '',
        isLunar: isLunar || false
      }
    })
  }
}
</script>

<style lang="scss" scoped>
.result-view {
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

// 四柱
.pillars-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.pillar {
  text-align: center;
  
  .pillar-header {
    margin-bottom: 1rem;
    
    .pillar-label {
      display: block;
      font-size: 0.875rem;
      color: var(--text-secondary);
      margin-bottom: 0.25rem;
    }
    
    .pillar-shishen {
      font-size: 0.75rem;
      color: var(--primary-gold);
      min-height: 1rem;
    }
  }
  
  .pillar-body {
    padding: 1.5rem 1rem;
    background: rgba(255, 255, 255, 0.02);
    border: 1px solid var(--border-subtle);
    border-radius: 20px;
    margin-bottom: 1rem;
  }
  
  .pillar-char {
    position: relative;
    
    .char-main {
      display: block;
      font-size: 2.5rem;
      font-weight: 600;
      line-height: 1.2;
    }
    
    .char-wuxing {
      display: block;
      font-size: 0.75rem;
      opacity: 0.7;
      margin-top: 0.25rem;
    }
    
    &.wood { color: var(--wood-color); }
    &.fire { color: var(--fire-color); }
    &.earth { color: var(--earth-color); }
    &.metal { color: var(--metal-color); }
    &.water { color: var(--water-color); }
  }
  
  .pillar-divider {
    padding: 0.75rem 0;
    
    .divider-dot {
      display: inline-block;
      width: 4px;
      height: 4px;
      background: var(--primary-gold);
      border-radius: 50%;
    }
  }
  
  .pillar-footer {
    .canggan-label {
      font-size: 0.625rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.5rem;
    }
    
    .canggan-list {
      display: flex;
      justify-content: center;
      gap: 0.375rem;
      margin-bottom: 0.5rem;
      
      .canggan-item {
        padding: 0.25rem 0.5rem;
        font-size: 0.8125rem;
        border-radius: 6px;
        background: rgba(255, 255, 255, 0.03);
        
        &.wood { color: var(--wood-color); }
        &.fire { color: var(--fire-color); }
        &.earth { color: var(--earth-color); }
        &.metal { color: var(--metal-color); }
        &.water { color: var(--water-color); }
      }
    }
    
    .zhi-shishen {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
  }
}

// 五行分析
.wuxing-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
}

.wuxing-chart {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  padding: 1rem;
}

.wuxing-item {
  text-align: center;
  
  .wuxing-visual {
    position: relative;
    margin-bottom: 0.75rem;
  }
  
  .wuxing-circle {
    position: relative;
    width: 70px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .circle-char {
      font-size: 1.25rem;
      font-weight: 600;
      z-index: 1;
    }
    
    .circle-progress {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      transform: rotate(-90deg);
      
      circle {
        fill: none;
        stroke-width: 3;
        stroke-linecap: round;
      }
      
      .progress-bg {
        stroke: rgba(255, 255, 255, 0.05);
      }
      
      .progress-fill {
        stroke-dasharray: 283;
        transition: stroke-dashoffset 1s ease;
      }
    }
    
    &.wood {
      color: var(--wood-color);
      .progress-fill { stroke: var(--wood-color); }
    }
    &.fire {
      color: var(--fire-color);
      .progress-fill { stroke: var(--fire-color); }
    }
    &.earth {
      color: var(--earth-color);
      .progress-fill { stroke: var(--earth-color); }
    }
    &.metal {
      color: var(--metal-color);
      .progress-fill { stroke: var(--metal-color); }
    }
    &.water {
      color: var(--water-color);
      .progress-fill { stroke: var(--water-color); }
    }
  }
  
  .wuxing-count {
    position: absolute;
    bottom: -8px;
    left: 50%;
    transform: translateX(-50%);
    background: var(--bg-dark);
    padding: 0.125rem 0.5rem;
    border-radius: 10px;
    font-size: 0.75rem;
    font-weight: 600;
    border: 1px solid var(--border-subtle);
  }
  
  .wuxing-name {
    font-size: 0.75rem;
    color: var(--text-secondary);
  }
}

.daymaster-card {
  padding: 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-subtle);
  border-radius: 20px;
  
  .daymaster-header {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1.5rem;
    
    .daymaster-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .daymaster-char {
      font-size: 2rem;
      font-weight: 600;
      
      &.wood { color: var(--wood-color); }
      &.fire { color: var(--fire-color); }
      &.earth { color: var(--earth-color); }
      &.metal { color: var(--metal-color); }
      &.water { color: var(--water-color); }
    }
    
    .daymaster-wuxing {
      font-size: 0.875rem;
      color: var(--text-secondary);
    }
  }
  
  .strength-indicator {
    margin-bottom: 1.5rem;
    
    .strength-bar {
      position: relative;
      height: 8px;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
      margin-bottom: 0.5rem;
      
      .strength-fill {
        height: 100%;
        border-radius: 4px;
        transition: width 1s ease;
        
        &.weak {
          background: linear-gradient(90deg, var(--water-color), rgba(130, 177, 255, 0.5));
        }
        &.neutral {
          background: linear-gradient(90deg, var(--earth-color), rgba(255, 213, 79, 0.5));
        }
        &.strong {
          background: linear-gradient(90deg, var(--fire-color), rgba(255, 138, 128, 0.5));
        }
      }
      
      .strength-marker {
        position: absolute;
        top: -24px;
        transform: translateX(-50%);
        
        .marker-label {
          display: inline-block;
          padding: 0.25rem 0.75rem;
          background: var(--primary-gold);
          color: var(--bg-dark);
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: 100px;
        }
      }
    }
    
    .strength-labels {
      display: flex;
      justify-content: space-between;
      font-size: 0.625rem;
      color: var(--text-muted);
    }
  }
  
  .strength-desc {
    font-size: 0.875rem;
    color: var(--text-secondary);
    line-height: 1.7;
  }
}

// 格局
.pattern-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.pattern-item {
  padding: 1.25rem 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  
  .pattern-badge {
    display: inline-block;
    padding: 0.375rem 1rem;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
    border: 1px solid var(--border-gold);
    border-radius: 100px;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--primary-gold);
    margin-bottom: 0.75rem;
  }
  
  .pattern-desc {
    font-size: 0.9375rem;
    color: var(--text-secondary);
    line-height: 1.7;
  }
}

// 十神
.shishen-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.shishen-item {
  padding: 1rem 1.25rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--border-gold);
    background: rgba(212, 175, 55, 0.03);
  }
  
  .shishen-name {
    font-weight: 600;
    color: var(--primary-gold);
    margin-bottom: 0.375rem;
  }
  
  .shishen-desc {
    font-size: 0.8125rem;
    color: var(--text-secondary);
  }
}

// Actions
.actions-bar {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--border-subtle);
  
  .export-group, .action-group {
    display: flex;
    gap: 1rem;
    justify-content: center;
  }
}

.export-error {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  border-radius: 12px;
  margin-top: 1rem;
  color: var(--secondary-rose);
  
  button {
    background: none;
    border: none;
    color: inherit;
    font-size: 1.25rem;
    cursor: pointer;
    padding: 0;
    line-height: 1;
  }
}

.export-container {
  padding: 1rem;
  background: var(--bg-dark);
}

.btn-outline {
  background: transparent;
  border: 1px solid var(--border-gold);
  color: var(--primary-gold);
  padding: 0.75rem 1.5rem;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover:not(:disabled) {
    background: rgba(212, 175, 55, 0.1);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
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
  .pillars-container {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .pillar-char .char-main {
    font-size: 2rem;
  }
  
  .wuxing-content {
    grid-template-columns: 1fr;
  }
  
  .shishen-grid {
    grid-template-columns: 1fr;
  }
  
  .actions-bar {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
}

// Share Menu
.share-wrapper {
  position: relative;
}

.share-menu {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%);
  margin-bottom: 0.5rem;
  background: var(--bg-card);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  padding: 0.5rem;
  min-width: 160px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  z-index: 100;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -6px;
    left: 50%;
    transform: translateX(-50%);
    border-left: 6px solid transparent;
    border-right: 6px solid transparent;
    border-top: 6px solid var(--bg-card);
  }
}

.share-option {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: var(--text-primary);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    background: rgba(212, 175, 55, 0.1);
  }
  
  .share-icon {
    font-size: 1.125rem;
  }
}

.share-divider {
  height: 1px;
  background: var(--border-subtle);
  margin: 0.5rem 0;
}

.share-toast {
  position: fixed;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.75rem 1.5rem;
  background: var(--primary-gold);
  color: var(--bg-dark);
  border-radius: 100px;
  font-size: 0.875rem;
  font-weight: 500;
  z-index: 1000;
  animation: toast-in 0.3s ease;
}

@keyframes toast-in {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
</style>
