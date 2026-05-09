import { defineStore } from 'pinia'
import { ref } from 'vue'
import { calculateBazi, analyzeDayMasterStrength, analyzePattern } from '@/utils/bazi'
import { validateBirthInfo, getAllErrors } from '@/utils/validator'
import { createLogger } from '@/utils/logger'

const logger = createLogger('BaziStore')

export const useBaziStore = defineStore('bazi', () => {
  // 状态
  const birthInfo = ref({
    name: '',
    gender: '',
    year: null,
    month: null,
    day: null,
    hour: null,
    location: '',
    isLunar: false
  })
  
  const result = ref(null)
  const history = ref([])
  const error = ref(null)
  const validationResult = ref(null)
  
  // 从localStorage加载历史记录
  const loadHistory = () => {
    const saved = localStorage.getItem('bazi_history')
    if (saved) {
      try {
        history.value = JSON.parse(saved)
        logger.info('历史记录加载成功', { count: history.value.length })
      } catch (e) {
        logger.error('历史记录加载失败', { error: e.message })
        history.value = []
      }
    }
  }
  
  // 保存历史记录
  const saveHistory = () => {
    try {
      localStorage.setItem('bazi_history', JSON.stringify(history.value))
      logger.debug('历史记录保存成功')
    } catch (e) {
      logger.error('历史记录保存失败', { error: e.message })
    }
  }
  
  // 验证输入
  const validate = () => {
    validationResult.value = validateBirthInfo(birthInfo.value)
    return validationResult.value
  }
  
  // 清除错误
  const clearError = () => {
    error.value = null
    validationResult.value = null
  }
  
  // 计算八字
  const calculate = () => {
    logger.info('开始计算八字', { birthInfo: birthInfo.value })
    clearError()
    
    // 验证输入
    const validation = validate()
    if (!validation.isValid) {
      const errorMessages = getAllErrors(validation)
      error.value = {
        type: 'validation',
        message: '输入信息有误',
        details: errorMessages
      }
      logger.warn('输入验证失败', { errors: errorMessages })
      return null
    }
    
    const { year, month, day, hour } = birthInfo.value
    
    try {
      const baziResult = calculateBazi(year, month, day, hour)
      const strengthAnalysis = analyzeDayMasterStrength(baziResult)
      const patterns = analyzePattern(baziResult)
      
      result.value = {
        ...baziResult,
        strengthAnalysis,
        patterns,
        birthInfo: { ...birthInfo.value },
        timestamp: Date.now()
      }
      
      logger.info('八字计算成功', {
        dayMaster: result.value.dayMaster,
        strength: strengthAnalysis.strength
      })
      
      // 添加到历史记录
      history.value.unshift({
        id: Date.now(),
        ...result.value
      })
      
      // 只保留最近20条
      if (history.value.length > 20) {
        history.value = history.value.slice(0, 20)
      }
      
      saveHistory()
      
      return result.value
    } catch (e) {
      error.value = {
        type: 'calculation',
        message: '八字计算出错',
        details: [e.message || '未知错误，请稍后重试']
      }
      logger.error('八字计算失败', { error: e.message, stack: e.stack })
      return null
    }
  }
  
  // 清除结果
  const clearResult = () => {
    result.value = null
    error.value = null
    validationResult.value = null
    birthInfo.value = {
      name: '',
      gender: '',
      year: null,
      month: null,
      day: null,
      hour: null,
      location: '',
      isLunar: false
    }
    logger.debug('结果已清除')
  }
  
  // 删除历史记录
  const deleteHistory = (id) => {
    history.value = history.value.filter(item => item.id !== id)
    saveHistory()
    logger.info('删除历史记录', { id })
  }
  
  // 清空历史记录
  const clearHistory = () => {
    history.value = []
    saveHistory()
    logger.info('清空所有历史记录')
  }
  
  // 从历史记录加载
  const loadFromHistory = (item) => {
    result.value = item
    birthInfo.value = { ...item.birthInfo }
    clearError()
    logger.info('从历史记录加载', { id: item.id })
  }
  
  // 初始化
  loadHistory()
  
  return {
    birthInfo,
    result,
    history,
    error,
    validationResult,
    calculate,
    validate,
    clearResult,
    clearError,
    deleteHistory,
    clearHistory,
    loadFromHistory
  }
})
