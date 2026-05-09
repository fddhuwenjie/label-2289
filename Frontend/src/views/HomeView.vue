<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-decoration">
        <div class="hex-grid">
          <div class="hex" v-for="i in 6" :key="i"></div>
        </div>
      </div>
      
      <div class="hero-content">
        <div class="hero-badge">
          <span class="badge-icon">✦</span>
          <span>专业命理分析</span>
        </div>
        
        <h1 class="hero-title">
          <span class="title-line">探索命运</span>
          <span class="title-line highlight">洞察人生</span>
        </h1>
        
        <p class="hero-subtitle">
          基于千年传承的命理智慧，为您精准解读生辰八字
        </p>
        
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-value">10+</span>
            <span class="stat-label">分析维度</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-value">精准</span>
            <span class="stat-label">四柱计算</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <span class="stat-value">专业</span>
            <span class="stat-label">命理解读</span>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Form Section -->
    <section class="form-section">
      <div class="form-container card">
        <div class="form-header">
          <div class="form-icon">
            <span>卜</span>
          </div>
          <div class="form-title-group">
            <h2 class="form-title">输入出生信息</h2>
            <p class="form-desc">请准确填写您的出生时间，以获得精准的命理分析</p>
          </div>
        </div>
        
        <div class="form-body">
          <!-- 错误提示 -->
          <div class="error-alert" v-if="store.error">
            <div class="error-icon">⚠</div>
            <div class="error-content">
              <div class="error-title">{{ store.error.message }}</div>
              <ul class="error-list" v-if="store.error.details?.length">
                <li v-for="(detail, idx) in store.error.details" :key="idx">{{ detail }}</li>
              </ul>
            </div>
            <button class="error-close" @click="store.clearError">×</button>
          </div>
          
          <div class="form-grid">
            <div class="input-group">
              <label>
                <span class="label-icon">◇</span>
                姓名
              </label>
              <input 
                v-model="store.birthInfo.name" 
                type="text" 
                placeholder="请输入姓名（选填）"
              />
            </div>
            
            <div class="input-group">
              <label>
                <span class="label-icon">◇</span>
                性别
              </label>
              <n-select
                v-model:value="genderValue"
                :options="genderOptions"
                placeholder="请选择性别"
                clearable
              />
            </div>
            
            <div class="input-group">
              <label>
                <span class="label-icon">◇</span>
                出生地点
              </label>
              <input 
                v-model="store.birthInfo.location" 
                type="text" 
                placeholder="请输入出生地点（选填）"
              />
            </div>
            
            <!-- 日期选择器 -->
            <div class="input-group date-picker-group" :class="{ 'has-error': getError('year') || getError('month') || getError('day') }">
              <label>
                <span class="label-icon">◇</span>
                出生日期
                <span class="required">*</span>
                <button type="button" class="mode-toggle" @click="showDropdownDate = !showDropdownDate">
                  {{ showDropdownDate ? '切换日历' : '切换下拉' }}
                </button>
              </label>

              <!-- 日历模式 -->
              <n-date-picker
                v-if="!showDropdownDate"
                v-model:value="dateTimestamp"
                type="date"
                :is-date-disabled="isDateDisabled"
                placeholder="请选择出生日期"
                format="yyyy年MM月dd日"
                clearable
                class="date-picker-input"
              />

              <!-- 下拉模式 -->
              <div v-else class="dropdown-row">
                <n-select
                  v-model:value="store.birthInfo.year"
                  :options="yearOptions"
                  placeholder="年"
                  class="year-select"
                  :virtual-scroll="true"
                />
                <n-select
                  v-model:value="store.birthInfo.month"
                  :options="monthOptions"
                  placeholder="月"
                  class="month-select"
                />
                <n-select
                  v-model:value="store.birthInfo.day"
                  :options="dayOptions"
                  placeholder="日"
                  class="day-select"
                />
              </div>

              <span class="field-error" v-if="getError('year')">{{ getError('year') }}</span>
              <span class="field-error" v-if="getError('month')">{{ getError('month') }}</span>
              <span class="field-error" v-if="getError('day')">{{ getError('day') }}</span>
            </div>
            
            <div class="input-group shichen-group" :class="{ 'has-error': getError('hour') }">
              <label>
                <span class="label-icon">◇</span>
                出生时辰
                <span class="required">*</span>
              </label>
              <n-select
                v-model:value="store.birthInfo.hour"
                :options="shichenOptions"
                placeholder="请选择时辰"
                clearable
              />
              <span class="field-error" v-if="getError('hour')">{{ getError('hour') }}</span>
            </div>
          </div>
          
          <div class="form-actions">
            <button class="btn btn-primary btn-large" @click="handleCalculate">
              <span class="btn-text">开始排盘</span>
              <span class="btn-icon">→</span>
            </button>
            <button class="btn btn-ghost" @click="handleReset">
              重置信息
            </button>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Features Section -->
    <section class="features-section">
      <div class="section-header">
        <span class="section-badge">核心功能</span>
        <h2 class="section-title">专业命理分析体系</h2>
        <p class="section-desc">融合传统智慧与现代技术，为您提供全方位的命理解读</p>
      </div>
      
      <div class="features-grid">
        <div class="feature-card" v-for="(feature, index) in features" :key="index">
          <div class="feature-number">{{ String(index + 1).padStart(2, '0') }}</div>
          <div class="feature-icon">{{ feature.icon }}</div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-desc">{{ feature.desc }}</p>
          <div class="feature-line"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useBaziStore } from '@/stores/bazi'
import { SHICHEN_MAP } from '@/utils/bazi'
import { getFieldError } from '@/utils/validator'
import { NDatePicker, NSelect } from 'naive-ui'

const router = useRouter()
const store = useBaziStore()

const hasAttemptedSubmit = ref(false)
const showDropdownDate = ref(false)

// 年份下拉选项（当前年 → 1920）
const currentYear = new Date().getFullYear()
const yearOptions = computed(() => {
  const opts = []
  for (let y = currentYear; y >= 1920; y--) {
    opts.push({ label: `${y}年`, value: y })
  }
  return opts
})

const monthOptions = Array.from({ length: 12 }, (_, i) => ({
  label: `${i + 1}月`,
  value: i + 1,
}))

const daysInMonth = computed(() => {
  if (!store.birthInfo.year || !store.birthInfo.month) return 31
  return new Date(store.birthInfo.year, store.birthInfo.month, 0).getDate()
})

const dayOptions = computed(() =>
  Array.from({ length: daysInMonth.value }, (_, i) => ({
    label: `${i + 1}日`,
    value: i + 1,
  }))
)

// 下拉模式：年月变化时若日超出当月最大值则自动修正
watch(() => [store.birthInfo.year, store.birthInfo.month], () => {
  if (store.birthInfo.day && store.birthInfo.day > daysInMonth.value) {
    store.birthInfo.day = daysInMonth.value
  }
})

// 日期选择器：n-date-picker 绑定时间戳
const dateTimestamp = computed({
  get() {
    if (!store.birthInfo.year || !store.birthInfo.month || !store.birthInfo.day) return null
    return new Date(store.birthInfo.year, store.birthInfo.month - 1, store.birthInfo.day).getTime()
  },
  set(val) {
    if (!val) {
      store.birthInfo.year = null
      store.birthInfo.month = null
      store.birthInfo.day = null
      return
    }
    const d = new Date(val)
    store.birthInfo.year = d.getFullYear()
    store.birthInfo.month = d.getMonth() + 1
    store.birthInfo.day = d.getDate()
  }
})

// 禁用超出范围的日期（1920-01-01 到今天）
const isDateDisabled = (ts) => {
  return ts > Date.now() || ts < new Date(1920, 0, 1).getTime()
}

const genderOptions = [
  { label: '乾造（男）', value: 'male' },
  { label: '坤造（女）', value: 'female' },
]

// store.birthInfo.gender 初始值为 ''，n-select 需要 null 才显示 placeholder
const genderValue = computed({
  get() { return store.birthInfo.gender || null },
  set(val) { store.birthInfo.gender = val ?? '' }
})

const shichenOptions = computed(() => {
  return SHICHEN_MAP.map((sc) => ({
    value: sc.start === 23 ? 23 : sc.start,
    label: `${sc.name}（${sc.start.toString().padStart(2, '0')}:00-${sc.end.toString().padStart(2, '0')}:00）`
  }))
})

const isFormValid = computed(() => {
  const { year, month, day, hour } = store.birthInfo
  return year && month && day && hour !== null && hour !== ''
})

// 获取字段错误
const getError = (field) => {
  if (!hasAttemptedSubmit.value || !store.validationResult) return ''
  return getFieldError(store.validationResult, field)
}

// 监听输入变化，清除错误
watch(() => store.birthInfo, () => {
  if (hasAttemptedSubmit.value) {
    store.validate()
  }
}, { deep: true })

const features = ref([
  { icon: '卦', title: '四柱排盘', desc: '精准计算年月日时四柱，揭示先天命局密码' },
  { icon: '衡', title: '五行分析', desc: '全面解析五行分布，判断命局强弱平衡' },
  { icon: '神', title: '十神解读', desc: '深度剖析十神关系，洞察人生各方面运势' },
  { icon: '格', title: '格局判断', desc: '智能识别命局格局，提供专业命理建议' }
])

const handleCalculate = () => {
  hasAttemptedSubmit.value = true
  
  const result = store.calculate()
  if (result) {
    hasAttemptedSubmit.value = false
    router.push('/result')
  }
}

const handleReset = () => {
  hasAttemptedSubmit.value = false
  store.clearResult()
}
</script>

<style lang="scss" scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
}

// Hero Section
.hero-section {
  text-align: center;
  padding: 4rem 0 6rem;
  position: relative;
}

.hero-decoration {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
  
  .hex-grid {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    display: flex;
    gap: 2rem;
    opacity: 0.1;
    
    .hex {
      width: 60px;
      height: 60px;
      border: 1px solid var(--primary-gold);
      transform: rotate(45deg);
      animation: pulse-hex 4s ease-in-out infinite;
      
      @for $i from 1 through 6 {
        &:nth-child(#{$i}) {
          animation-delay: #{$i * 0.2}s;
        }
      }
    }
  }
}

@keyframes pulse-hex {
  0%, 100% { opacity: 0.3; transform: rotate(45deg) scale(1); }
  50% { opacity: 0.6; transform: rotate(45deg) scale(1.1); }
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 100px;
  font-size: 0.875rem;
  color: var(--primary-gold);
  margin-bottom: 2rem;
  animation: fadeInUp 0.8s ease forwards;
  
  .badge-icon {
    font-size: 0.75rem;
  }
}

.hero-title {
  font-size: clamp(2.5rem, 8vw, 4.5rem);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 1.5rem;
  
  .title-line {
    display: block;
    animation: fadeInUp 0.8s ease forwards;
    opacity: 0;
    
    &:nth-child(1) { animation-delay: 0.1s; }
    &:nth-child(2) { animation-delay: 0.2s; }
    
    &.highlight {
      background: linear-gradient(135deg, var(--primary-gold) 0%, var(--secondary-rose) 50%, var(--primary-gold) 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: fadeInUp 0.8s ease forwards, shimmer 3s linear infinite;
      animation-delay: 0.2s, 0s;
    }
  }
}

@keyframes shimmer {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero-subtitle {
  font-size: 1.125rem;
  color: var(--text-secondary);
  max-width: 500px;
  margin: 0 auto 3rem;
  animation: fadeInUp 0.8s ease forwards;
  animation-delay: 0.3s;
  opacity: 0;
}

.hero-stats {
  display: inline-flex;
  align-items: center;
  gap: 2rem;
  padding: 1.5rem 3rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 100px;
  animation: fadeInUp 0.8s ease forwards;
  animation-delay: 0.4s;
  opacity: 0;
  
  .stat-item {
    text-align: center;
    
    .stat-value {
      display: block;
      font-size: 1.5rem;
      font-weight: 600;
      color: var(--primary-gold);
      margin-bottom: 0.25rem;
    }
    
    .stat-label {
      font-size: 0.75rem;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 1px;
    }
  }
  
  .stat-divider {
    width: 1px;
    height: 40px;
    background: linear-gradient(180deg, transparent, var(--border-gold), transparent);
  }
}

// Form Section
.form-section {
  margin-bottom: 6rem;
}

.form-container {
  max-width: 900px;
  margin: 0 auto;

  &:hover {
    transform: none;
  }
}

.form-header {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--border-subtle);
}

.form-icon {
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(212, 175, 55, 0.2), rgba(212, 175, 55, 0.05));
  border: 1px solid var(--border-gold);
  border-radius: 20px;
  font-size: 1.75rem;
  color: var(--primary-gold);
}

.form-title-group {
  .form-title {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }
  
  .form-desc {
    font-size: 0.875rem;
    color: var(--text-secondary);
  }
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

// 日期选择器与时辰选择器撑满整行
.date-picker-group,
.shichen-group {
  grid-column: span 3;
}

// 日期模式切换按钮
.mode-toggle {
  margin-left: auto;
  background: none;
  border: 1px solid rgba(212, 175, 55, 0.3);
  color: var(--primary-gold);
  font-size: 0.75rem;
  font-family: inherit;
  padding: 0.15rem 0.6rem;
  border-radius: 100px;
  cursor: pointer;
  opacity: 0.8;
  transition: all 0.2s ease;
  letter-spacing: 0.5px;

  &:hover {
    opacity: 1;
    background: rgba(212, 175, 55, 0.08);
  }
}

// 下拉模式年月日三列
.dropdown-row {
  display: flex;
  gap: 0.75rem;

  .year-select { flex: 1.8; }
  .month-select,
  .day-select  { flex: 1; }
}

// Naive UI 组件统一适配
.date-picker-input,
:deep(.n-select),
:deep(.n-date-picker) {
  width: 100%;
  font-family: inherit;
}

// n-date-picker / n-select 内部选择框样式对齐
:deep(.n-input),
:deep(.n-base-selection) {
  --n-border: 1px solid rgba(255, 255, 255, 0.06) !important;
  --n-border-hover: 1px solid rgba(212, 175, 55, 0.4) !important;
  --n-border-focus: 1px solid #d4af37 !important;
  --n-border-active: 1px solid #d4af37 !important;
  --n-color: rgba(255, 255, 255, 0.03) !important;
  --n-color-focus: rgba(212, 175, 55, 0.05) !important;
  --n-box-shadow-focus: 0 0 0 4px rgba(212, 175, 55, 0.1) !important;
  --n-text-color: #f5f5f7 !important;
  --n-placeholder-color: rgba(255, 255, 255, 0.4) !important;
  --n-caret-color: #d4af37 !important;
  --n-height: 3.5625rem !important;
  border-radius: 16px !important;
  font-size: 1rem;
}

// 直接强制高度（覆盖 Naive UI 内联样式），与原生 input 的 57px 对齐
:deep(.n-base-selection) {
  height: 3.5625rem !important;
}

// n-select 内部内容垂直居中
:deep(.n-base-selection-label),
:deep(.n-base-selection__placeholder) {
  line-height: 3.5625rem !important;
  height: 3.5625rem !important;
  padding-left: 1.25rem !important;
}

// date-picker 内部 input wrapper padding 对齐
:deep(.n-input__wrapper) {
  padding-left: 1.25rem !important;
  padding-right: 1.25rem !important;
}

// 错误状态下的边框
.has-error {
  :deep(.n-input),
  :deep(.n-base-selection) {
    --n-border: 1px solid var(--secondary-rose) !important;
    --n-border-hover: 1px solid var(--secondary-rose) !important;
    --n-border-focus: 1px solid var(--secondary-rose) !important;
    --n-border-active: 1px solid var(--secondary-rose) !important;
    --n-box-shadow-focus: 0 0 0 4px rgba(183, 110, 121, 0.15) !important;
  }
}

.input-group {
  label {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    
    .label-icon {
      color: var(--primary-gold);
      font-size: 0.5rem;
    }
    
    .required {
      color: var(--secondary-rose);
      font-size: 0.875rem;
    }
  }
  
  &.has-error {
    select, input {
      border-color: var(--secondary-rose);
      
      &:focus {
        box-shadow: 0 0 0 3px rgba(255, 107, 107, 0.1);
      }
    }
  }
  
  .field-error {
    display: block;
    margin-top: 0.375rem;
    font-size: 0.75rem;
    color: var(--secondary-rose);
  }
}

// 错误提示
.error-alert {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: rgba(255, 107, 107, 0.1);
  border: 1px solid rgba(255, 107, 107, 0.3);
  border-radius: 12px;
  margin-bottom: 1.5rem;
  
  .error-icon {
    font-size: 1.25rem;
    color: var(--secondary-rose);
    flex-shrink: 0;
  }
  
  .error-content {
    flex: 1;
    
    .error-title {
      font-weight: 500;
      color: var(--secondary-rose);
      margin-bottom: 0.5rem;
    }
    
    .error-list {
      margin: 0;
      padding-left: 1.25rem;
      font-size: 0.875rem;
      color: var(--text-secondary);
      
      li {
        margin-bottom: 0.25rem;
        
        &:last-child {
          margin-bottom: 0;
        }
      }
    }
  }
  
  .error-close {
    background: none;
    border: none;
    font-size: 1.25rem;
    color: var(--text-muted);
    cursor: pointer;
    padding: 0;
    line-height: 1;
    transition: color 0.2s;
    
    &:hover {
      color: var(--secondary-rose);
    }
  }
}

.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: center;
  
  .btn-large {
    padding: 1.125rem 3rem;
    font-size: 1.0625rem;
  }
  
  .btn-icon {
    transition: transform 0.3s ease;
  }
  
  .btn:hover .btn-icon {
    transform: translateX(5px);
  }
}

// Features Section
.features-section {
  padding: 4rem 0;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-badge {
  display: inline-block;
  padding: 0.375rem 1rem;
  background: rgba(212, 175, 55, 0.1);
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 100px;
  font-size: 0.75rem;
  color: var(--primary-gold);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.section-desc {
  color: var(--text-secondary);
  max-width: 500px;
  margin: 0 auto;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem;
}

.feature-card {
  position: relative;
  padding: 2rem;
  background: var(--glass-bg);
  border: 1px solid var(--glass-border);
  border-radius: 24px;
  text-align: center;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(212, 175, 55, 0.05), transparent);
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  
  &:hover {
    transform: translateY(-8px);
    border-color: var(--border-gold);
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.3), 0 0 40px rgba(212, 175, 55, 0.1);
    
    &::before {
      opacity: 1;
    }
    
    .feature-icon {
      transform: scale(1.1);
      text-shadow: 0 0 30px var(--primary-gold);
    }
    
    .feature-line {
      width: 60px;
    }
  }
  
  .feature-number {
    position: absolute;
    top: 1rem;
    right: 1rem;
    font-size: 0.75rem;
    color: var(--text-muted);
    font-weight: 500;
  }
  
  .feature-icon {
    font-size: 2.5rem;
    color: var(--primary-gold);
    margin-bottom: 1.5rem;
    transition: all 0.5s ease;
  }
  
  .feature-title {
    font-size: 1.125rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
  }
  
  .feature-desc {
    font-size: 0.875rem;
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }
  
  .feature-line {
    width: 30px;
    height: 2px;
    background: linear-gradient(90deg, var(--primary-gold), transparent);
    margin: 0 auto;
    transition: width 0.5s ease;
  }
}

// Responsive
@media (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 2rem 0 4rem;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1rem;
    padding: 1.5rem 2rem;
    border-radius: 20px;
    
    .stat-divider {
      width: 40px;
      height: 1px;
    }
  }
  
  .form-header {
    flex-direction: column;
    text-align: center;
  }
  
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .date-picker-group,
  .shichen-group {
    grid-column: span 1;
  }

  // 小屏下拉行允许换行
  .dropdown-row {
    flex-wrap: wrap;

    .year-select { flex: 1 1 100%; }
    .month-select,
    .day-select  { flex: 1 1 calc(50% - 0.375rem); }
  }
  
  .form-actions {
    flex-direction: column;
    
    .btn {
      width: 100%;
    }
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
}
</style>
