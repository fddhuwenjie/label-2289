<template>
  <div class="about-view">
    <!-- Hero -->
    <section class="about-hero">
      <div class="hero-visual">
        <div class="visual-symbol">☯</div>
        <div class="visual-rings">
          <div class="ring" v-for="i in 3" :key="i"></div>
        </div>
      </div>
      
      <h1 class="hero-title">八字排盘</h1>
      <p class="hero-subtitle">BAZI DESTINY CALCULATOR</p>
      <span class="hero-version">Version 1.0.0</span>
    </section>
    
    <!-- About -->
    <section class="about-section card">
      <div class="section-header">
        <div class="section-icon">述</div>
        <h2>关于应用</h2>
      </div>
      <p class="section-content">
        八字排盘是一款专业的命理分析工具，融合千年传承的命理智慧与现代技术，
        为用户提供准确的生辰八字排盘和深度命理分析服务。我们致力于让传统文化
        以更优雅、更易懂的方式呈现给每一位用户。
      </p>
    </section>
    
    <!-- Features -->
    <section class="features-section card">
      <div class="section-header">
        <div class="section-icon">能</div>
        <h2>功能特点</h2>
      </div>
      
      <div class="features-grid">
        <div class="feature-item" v-for="(feature, idx) in features" :key="idx">
          <div class="feature-number">{{ String(idx + 1).padStart(2, '0') }}</div>
          <p>{{ feature }}</p>
        </div>
      </div>
    </section>
    
    <!-- Knowledge -->
    <section class="knowledge-section card">
      <div class="section-header">
        <div class="section-icon">识</div>
        <h2>八字基础知识</h2>
      </div>
      
      <div class="knowledge-content">
        <div class="knowledge-item">
          <h3>什么是八字？</h3>
          <p>
            八字，又称四柱，是中国传统命理学的核心概念。它由年柱、月柱、日柱、时柱
            四个部分组成，每柱包含一个天干和一个地支，共八个字，故称"八字"。
            八字蕴含着一个人出生时的天地能量信息，是命理分析的基础。
          </p>
        </div>
        
        <div class="knowledge-item">
          <h3>天干地支</h3>
          <div class="tiangan-dizhi">
            <div class="td-group">
              <span class="td-label">天干</span>
              <div class="td-chars">
                <span v-for="g in tiangan" :key="g" :class="getWuxingClass(g)">{{ g }}</span>
              </div>
            </div>
            <div class="td-group">
              <span class="td-label">地支</span>
              <div class="td-chars">
                <span v-for="z in dizhi" :key="z" :class="getWuxingClass(z)">{{ z }}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="knowledge-item">
          <h3>五行属性</h3>
          <div class="wuxing-table">
            <div class="wuxing-row" v-for="wx in wuxingData" :key="wx.name">
              <div class="wx-element" :class="wx.class">
                <span class="wx-char">{{ wx.name }}</span>
              </div>
              <div class="wx-chars">{{ wx.chars }}</div>
            </div>
          </div>
        </div>
        
        <div class="knowledge-item">
          <h3>十神关系</h3>
          <p>
            十神是以日干为中心，与其他干支的五行生克关系来定义的。
            包括：比肩、劫财、食神、伤官、偏财、正财、偏官（七杀）、正官、偏印（枭神）、正印。
            十神反映了命主与周围人事物的关系，是命理分析的重要工具。
          </p>
        </div>
      </div>
    </section>
    
    <!-- Disclaimer -->
    <section class="disclaimer-section card">
      <div class="section-header">
        <div class="section-icon">告</div>
        <h2>免责声明</h2>
      </div>
      <div class="disclaimer-content">
        <p>
          本应用仅供娱乐和学习传统文化之用，排盘结果仅供参考，不构成任何决策建议。
          命运掌握在自己手中，请理性看待命理分析。人生的精彩在于不断探索与创造，
          愿您在了解命理的同时，更加积极地把握人生。
        </p>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getWuxing, getWuxingClass as getWuxingClassUtil } from '@/utils/bazi'

const tiangan = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']
const dizhi = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

const features = ref([
  '精准的四柱八字计算，支持公历日期输入',
  '完整的十神关系解析，揭示命理奥秘',
  '五行分布分析，判断日主强弱',
  '格局分析，提供专业命理解读',
  '历史记录保存，方便查阅对比',
  '结果分享导出，便于交流讨论'
])

const wuxingData = ref([
  { name: '木', class: 'wood', chars: '甲、乙、寅、卯' },
  { name: '火', class: 'fire', chars: '丙、丁、巳、午' },
  { name: '土', class: 'earth', chars: '戊、己、辰、戌、丑、未' },
  { name: '金', class: 'metal', chars: '庚、辛、申、酉' },
  { name: '水', class: 'water', chars: '壬、癸、子、亥' }
])

const getWuxingClass = (char) => {
  const wuxing = getWuxing(char)
  return getWuxingClassUtil(wuxing)
}
</script>

<style lang="scss" scoped>
.about-view {
  max-width: 800px;
  margin: 0 auto;
}

// Hero
.about-hero {
  text-align: center;
  padding: 4rem 0;
  margin-bottom: 2rem;
}

.hero-visual {
  position: relative;
  width: 140px;
  height: 140px;
  margin: 0 auto 2rem;
  
  .visual-symbol {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 4rem;
    color: var(--primary-gold);
    z-index: 1;
    animation: rotate-slow 30s linear infinite;
  }
  
  .visual-rings {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    
    .ring {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      border: 1px solid var(--border-gold);
      border-radius: 50%;
      
      &:nth-child(1) {
        width: 80px;
        height: 80px;
        animation: pulse-ring 4s ease-in-out infinite;
      }
      
      &:nth-child(2) {
        width: 110px;
        height: 110px;
        animation: pulse-ring 4s ease-in-out infinite 0.5s;
      }
      
      &:nth-child(3) {
        width: 140px;
        height: 140px;
        animation: pulse-ring 4s ease-in-out infinite 1s;
      }
    }
  }
}

@keyframes rotate-slow {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}

@keyframes pulse-ring {
  0%, 100% { opacity: 0.3; transform: translate(-50%, -50%) scale(1); }
  50% { opacity: 0.6; transform: translate(-50%, -50%) scale(1.05); }
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, var(--text-primary), var(--primary-gold));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.hero-subtitle {
  font-size: 0.75rem;
  color: var(--primary-gold);
  letter-spacing: 4px;
  margin-bottom: 1rem;
}

.hero-version {
  display: inline-block;
  padding: 0.375rem 1rem;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 100px;
  font-size: 0.75rem;
  color: var(--text-secondary);
}

// Sections
.card {
  margin-bottom: 1.5rem;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-subtle);
  
  .section-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.15), rgba(212, 175, 55, 0.05));
    border: 1px solid var(--border-gold);
    border-radius: 14px;
    font-size: 1.25rem;
    color: var(--primary-gold);
  }
  
  h2 {
    font-size: 1.25rem;
    font-weight: 600;
  }
}

.section-content {
  color: var(--text-secondary);
  line-height: 1.8;
}

// Features
.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.feature-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: var(--border-gold);
    background: rgba(212, 175, 55, 0.03);
  }
  
  .feature-number {
    font-size: 0.75rem;
    color: var(--primary-gold);
    font-weight: 600;
    opacity: 0.7;
  }
  
  p {
    font-size: 0.9375rem;
    color: var(--text-secondary);
    line-height: 1.5;
  }
}

// Knowledge
.knowledge-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.knowledge-item {
  h3 {
    font-size: 1rem;
    font-weight: 600;
    color: var(--primary-gold);
    margin-bottom: 0.75rem;
  }
  
  p {
    color: var(--text-secondary);
    line-height: 1.8;
  }
}

.tiangan-dizhi {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  
  .td-group {
    display: flex;
    align-items: center;
    gap: 1rem;
    
    .td-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      width: 40px;
    }
    
    .td-chars {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      
      span {
        padding: 0.375rem 0.75rem;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid var(--border-subtle);
        border-radius: 8px;
        font-size: 0.9375rem;
        transition: all 0.3s ease;
        
        &:hover {
          transform: translateY(-2px);
        }
        
        &.wood { color: var(--wood-color); border-color: rgba(125, 211, 160, 0.2); }
        &.fire { color: var(--fire-color); border-color: rgba(255, 138, 128, 0.2); }
        &.earth { color: var(--earth-color); border-color: rgba(255, 213, 79, 0.2); }
        &.metal { color: var(--metal-color); border-color: rgba(232, 234, 237, 0.2); }
        &.water { color: var(--water-color); border-color: rgba(130, 177, 255, 0.2); }
      }
    }
  }
}

.wuxing-table {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.wuxing-row {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.75rem 1rem;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 12px;
  
  .wx-element {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
    
    .wx-char {
      font-size: 1.25rem;
      font-weight: 600;
    }
    
    &.wood {
      background: linear-gradient(135deg, rgba(125, 211, 160, 0.2), rgba(125, 211, 160, 0.05));
      color: var(--wood-color);
    }
    &.fire {
      background: linear-gradient(135deg, rgba(255, 138, 128, 0.2), rgba(255, 138, 128, 0.05));
      color: var(--fire-color);
    }
    &.earth {
      background: linear-gradient(135deg, rgba(255, 213, 79, 0.2), rgba(255, 213, 79, 0.05));
      color: var(--earth-color);
    }
    &.metal {
      background: linear-gradient(135deg, rgba(232, 234, 237, 0.2), rgba(232, 234, 237, 0.05));
      color: var(--metal-color);
    }
    &.water {
      background: linear-gradient(135deg, rgba(130, 177, 255, 0.2), rgba(130, 177, 255, 0.05));
      color: var(--water-color);
    }
  }
  
  .wx-chars {
    color: var(--text-secondary);
    font-size: 0.9375rem;
  }
}

// Disclaimer
.disclaimer-content {
  padding: 1.25rem;
  background: rgba(183, 110, 121, 0.08);
  border-left: 3px solid var(--secondary-rose);
  border-radius: 0 12px 12px 0;
  
  p {
    color: var(--text-secondary);
    line-height: 1.8;
    font-size: 0.9375rem;
  }
}

@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .tiangan-dizhi .td-group {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
