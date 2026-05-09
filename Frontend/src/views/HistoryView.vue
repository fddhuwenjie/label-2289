<template>
  <div class="history-view">
    <header class="page-header">
      <div class="header-content">
        <div class="header-icon">史</div>
        <div class="header-text">
          <h1>历史记录</h1>
          <p>查看您的排盘历史</p>
        </div>
      </div>
      
      <button 
        v-if="store.history.length" 
        class="btn btn-ghost" 
        @click="handleClearAll"
      >
        清空全部
      </button>
    </header>
    
    <div class="history-list" v-if="store.history.length">
      <TransitionGroup name="list">
        <div 
          class="history-item card" 
          v-for="item in store.history" 
          :key="item.id"
          @click="handleView(item)"
        >
          <div class="item-main">
            <div class="item-avatar" :class="getWuxingClass(item.dayMaster)">
              {{ item.dayMaster }}
            </div>
            
            <div class="item-content">
              <div class="item-header">
                <span class="item-name">{{ item.birthInfo.name || '未命名' }}</span>
                <span class="item-gender">{{ item.birthInfo.gender === 'male' ? '乾造' : '坤造' }}</span>
              </div>
              
              <div class="item-bazi">
                <span class="bazi-pillar" v-for="key in ['year', 'month', 'day', 'hour']" :key="key">
                  <span :class="getWuxingClass(item.bazi[key].gan)">{{ item.bazi[key].gan }}</span>
                  <span :class="getWuxingClass(item.bazi[key].zhi)">{{ item.bazi[key].zhi }}</span>
                </span>
              </div>
              
              <div class="item-meta">
                <span class="meta-tag">
                  日主 {{ item.dayMaster }}{{ item.dayMasterWuxing }}
                </span>
                <span class="meta-tag" :class="getStrengthClass(item.strengthAnalysis.strength)">
                  {{ item.strengthAnalysis.strength }}
                </span>
                <span class="meta-time">{{ formatTime(item.timestamp) }}</span>
              </div>
            </div>
          </div>
          
          <button class="delete-btn" @click.stop="handleDelete(item.id)">
            <span>×</span>
          </button>
        </div>
      </TransitionGroup>
    </div>
    
    <div class="empty-state" v-else>
      <div class="empty-visual">
        <div class="empty-icon">卷</div>
        <div class="empty-rings">
          <div class="ring ring-1"></div>
          <div class="ring ring-2"></div>
          <div class="ring ring-3"></div>
        </div>
      </div>
      <h2>暂无历史记录</h2>
      <p>您的排盘记录将会保存在这里</p>
      <button class="btn btn-primary" @click="$router.push('/')">
        开始排盘
      </button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useBaziStore } from '@/stores/bazi'
import { getWuxing, getWuxingClass as getWuxingClassUtil } from '@/utils/bazi'

const router = useRouter()
const store = useBaziStore()

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diff = now - date
  
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return `${Math.floor(diff / 60000)}分钟前`
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}小时前`
  if (diff < 604800000) return `${Math.floor(diff / 86400000)}天前`
  
  return `${date.getFullYear()}.${(date.getMonth() + 1).toString().padStart(2, '0')}.${date.getDate().toString().padStart(2, '0')}`
}

const getWuxingClass = (char) => {
  const wuxing = getWuxing(char)
  return getWuxingClassUtil(wuxing)
}

const getStrengthClass = (strength) => {
  if (strength === '身强') return 'strong'
  if (strength === '身弱') return 'weak'
  return 'neutral'
}

const handleView = (item) => {
  store.loadFromHistory(item)
  router.push('/result')
}

const handleDelete = (id) => {
  if (confirm('确定要删除这条记录吗？')) {
    store.deleteHistory(id)
  }
}

const handleClearAll = () => {
  if (confirm('确定要清空所有历史记录吗？')) {
    store.clearHistory()
  }
}
</script>

<style lang="scss" scoped>
.history-view {
  max-width: 800px;
  margin: 0 auto;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2.5rem;
  
  .header-content {
    display: flex;
    align-items: center;
    gap: 1.25rem;
  }
  
  .header-icon {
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
  
  .header-text {
    h1 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 0.25rem;
    }
    
    p {
      font-size: 0.875rem;
      color: var(--text-secondary);
    }
  }
}

.history-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  padding: 1.5rem;
  
  &:hover {
    .item-avatar {
      transform: scale(1.05);
    }
  }
  
  .item-main {
    display: flex;
    align-items: center;
    gap: 1.25rem;
    flex: 1;
  }
  
  .item-avatar {
    width: 56px;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 16px;
    font-size: 1.5rem;
    font-weight: 600;
    transition: transform 0.3s ease;
    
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
  
  .item-content {
    flex: 1;
  }
  
  .item-header {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.5rem;
    
    .item-name {
      font-size: 1.125rem;
      font-weight: 600;
    }
    
    .item-gender {
      font-size: 0.75rem;
      color: var(--text-muted);
      padding: 0.125rem 0.5rem;
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
    }
  }
  
  .item-bazi {
    display: flex;
    gap: 1rem;
    margin-bottom: 0.75rem;
    
    .bazi-pillar {
      font-size: 1rem;
      font-weight: 500;
      
      span {
        &.wood { color: var(--wood-color); }
        &.fire { color: var(--fire-color); }
        &.earth { color: var(--earth-color); }
        &.metal { color: var(--metal-color); }
        &.water { color: var(--water-color); }
      }
    }
  }
  
  .item-meta {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    
    .meta-tag {
      font-size: 0.75rem;
      padding: 0.25rem 0.625rem;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid var(--border-subtle);
      border-radius: 100px;
      color: var(--text-secondary);
      
      &.strong { color: var(--fire-color); border-color: rgba(255, 138, 128, 0.2); }
      &.weak { color: var(--water-color); border-color: rgba(130, 177, 255, 0.2); }
      &.neutral { color: var(--earth-color); border-color: rgba(255, 213, 79, 0.2); }
    }
    
    .meta-time {
      font-size: 0.75rem;
      color: var(--text-muted);
    }
  }
  
  .delete-btn {
    width: 36px;
    height: 36px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: 1px solid var(--border-subtle);
    border-radius: 10px;
    color: var(--text-muted);
    font-size: 1.25rem;
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0;
    
    &:hover {
      background: rgba(255, 107, 107, 0.1);
      border-color: rgba(255, 107, 107, 0.3);
      color: #ff6b6b;
    }
  }
  
  &:hover .delete-btn {
    opacity: 1;
  }
}

// List animation
.list-enter-active,
.list-leave-active {
  transition: all 0.4s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

// Empty state
.empty-state {
  text-align: center;
  padding: 6rem 2rem;
  
  .empty-visual {
    position: relative;
    width: 120px;
    height: 120px;
    margin: 0 auto 2rem;
  }
  
  .empty-icon {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 3rem;
    color: var(--primary-gold);
    opacity: 0.5;
    z-index: 1;
  }
  
  .empty-rings {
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
      opacity: 0.3;
      
      &-1 {
        width: 60px;
        height: 60px;
        animation: pulse-ring 3s ease-in-out infinite;
      }
      
      &-2 {
        width: 90px;
        height: 90px;
        animation: pulse-ring 3s ease-in-out infinite 0.5s;
      }
      
      &-3 {
        width: 120px;
        height: 120px;
        animation: pulse-ring 3s ease-in-out infinite 1s;
      }
    }
  }
  
  h2 {
    font-size: 1.25rem;
    margin-bottom: 0.5rem;
  }
  
  p {
    color: var(--text-secondary);
    margin-bottom: 2rem;
  }
}

@keyframes pulse-ring {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.5; }
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }
  
  .history-item {
    .item-bazi {
      flex-wrap: wrap;
      gap: 0.5rem;
    }
    
    .delete-btn {
      opacity: 1;
    }
  }
}
</style>
