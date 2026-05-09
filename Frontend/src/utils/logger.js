// 日志记录工具

const LOG_LEVELS = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3
}

// 当前日志级别（生产环境可设为 WARN）
const currentLevel = import.meta.env.DEV ? LOG_LEVELS.DEBUG : LOG_LEVELS.WARN

// 日志存储（最多保留100条）
const logHistory = []
const MAX_LOG_HISTORY = 100

// 格式化时间
function formatTime() {
  const now = new Date()
  return now.toISOString()
}

// 格式化日志消息
function formatMessage(level, module, message, data) {
  return {
    timestamp: formatTime(),
    level,
    module,
    message,
    data: data ? JSON.parse(JSON.stringify(data)) : undefined
  }
}

// 添加到历史记录
function addToHistory(logEntry) {
  logHistory.push(logEntry)
  if (logHistory.length > MAX_LOG_HISTORY) {
    logHistory.shift()
  }
}

// 日志输出
function log(level, levelName, module, message, data) {
  if (level < currentLevel) return

  const logEntry = formatMessage(levelName, module, message, data)
  addToHistory(logEntry)

  const prefix = `[${logEntry.timestamp}] [${levelName}] [${module}]`
  
  switch (level) {
    case LOG_LEVELS.ERROR:
      console.error(prefix, message, data || '')
      break
    case LOG_LEVELS.WARN:
      console.warn(prefix, message, data || '')
      break
    case LOG_LEVELS.INFO:
      console.info(prefix, message, data || '')
      break
    default:
      console.log(prefix, message, data || '')
  }
}

// 创建模块日志器
export function createLogger(module) {
  return {
    debug: (message, data) => log(LOG_LEVELS.DEBUG, 'DEBUG', module, message, data),
    info: (message, data) => log(LOG_LEVELS.INFO, 'INFO', module, message, data),
    warn: (message, data) => log(LOG_LEVELS.WARN, 'WARN', module, message, data),
    error: (message, data) => log(LOG_LEVELS.ERROR, 'ERROR', module, message, data)
  }
}

// 获取日志历史
export function getLogHistory() {
  return [...logHistory]
}

// 清空日志历史
export function clearLogHistory() {
  logHistory.length = 0
}

// 导出日志为文本
export function exportLogs() {
  return logHistory.map(entry => {
    const dataStr = entry.data ? ` | ${JSON.stringify(entry.data)}` : ''
    return `${entry.timestamp} [${entry.level}] [${entry.module}] ${entry.message}${dataStr}`
  }).join('\n')
}

export default { createLogger, getLogHistory, clearLogHistory, exportLogs }
