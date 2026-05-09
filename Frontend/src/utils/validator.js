// 输入校验工具

import { createLogger } from './logger'

const logger = createLogger('Validator')

// 错误类型
export const ErrorTypes = {
  REQUIRED: 'required',
  INVALID_RANGE: 'invalid_range',
  INVALID_FORMAT: 'invalid_format',
  INVALID_DATE: 'invalid_date',
  FUTURE_DATE: 'future_date',
  TOO_OLD: 'too_old'
}

// 错误消息映射
const ErrorMessages = {
  [ErrorTypes.REQUIRED]: (field) => `请选择${field}`,
  [ErrorTypes.INVALID_RANGE]: (field, min, max) => `${field}必须在${min}到${max}之间`,
  [ErrorTypes.INVALID_FORMAT]: (field) => `${field}格式不正确`,
  [ErrorTypes.INVALID_DATE]: () => '所选日期不存在，请检查年月日是否正确',
  [ErrorTypes.FUTURE_DATE]: () => '出生日期不能是未来的日期',
  [ErrorTypes.TOO_OLD]: () => '出生年份不能早于1900年'
}

// 字段名称映射
const FieldNames = {
  year: '出生年份',
  month: '出生月份',
  day: '出生日期',
  hour: '出生时辰',
  gender: '性别',
  name: '姓名'
}

// 创建错误对象
function createError(type, field, ...args) {
  const fieldName = FieldNames[field] || field
  const message = ErrorMessages[type](fieldName, ...args)
  return { type, field, message }
}

// 验证年份
export function validateYear(year) {
  const errors = []
  const currentYear = new Date().getFullYear()
  
  if (year === null || year === undefined || year === '') {
    errors.push(createError(ErrorTypes.REQUIRED, 'year'))
    return errors
  }
  
  const yearNum = Number(year)
  
  if (isNaN(yearNum) || !Number.isInteger(yearNum)) {
    errors.push(createError(ErrorTypes.INVALID_FORMAT, 'year'))
    return errors
  }
  
  if (yearNum < 1900) {
    errors.push(createError(ErrorTypes.TOO_OLD, 'year'))
  }
  
  if (yearNum > currentYear) {
    errors.push(createError(ErrorTypes.INVALID_RANGE, 'year', 1900, currentYear))
  }
  
  return errors
}

// 验证月份
export function validateMonth(month) {
  const errors = []
  
  if (month === null || month === undefined || month === '') {
    errors.push(createError(ErrorTypes.REQUIRED, 'month'))
    return errors
  }
  
  const monthNum = Number(month)
  
  if (isNaN(monthNum) || !Number.isInteger(monthNum)) {
    errors.push(createError(ErrorTypes.INVALID_FORMAT, 'month'))
    return errors
  }
  
  if (monthNum < 1 || monthNum > 12) {
    errors.push(createError(ErrorTypes.INVALID_RANGE, 'month', 1, 12))
  }
  
  return errors
}

// 验证日期
export function validateDay(year, month, day) {
  const errors = []
  
  if (day === null || day === undefined || day === '') {
    errors.push(createError(ErrorTypes.REQUIRED, 'day'))
    return errors
  }
  
  const dayNum = Number(day)
  
  if (isNaN(dayNum) || !Number.isInteger(dayNum)) {
    errors.push(createError(ErrorTypes.INVALID_FORMAT, 'day'))
    return errors
  }
  
  if (dayNum < 1 || dayNum > 31) {
    errors.push(createError(ErrorTypes.INVALID_RANGE, 'day', 1, 31))
    return errors
  }
  
  // 检查日期是否有效
  if (year && month) {
    const daysInMonth = new Date(year, month, 0).getDate()
    if (dayNum > daysInMonth) {
      errors.push(createError(ErrorTypes.INVALID_DATE, 'day'))
    }
  }
  
  return errors
}

// 验证时辰
export function validateHour(hour) {
  const errors = []
  
  if (hour === null || hour === undefined || hour === '') {
    errors.push(createError(ErrorTypes.REQUIRED, 'hour'))
    return errors
  }
  
  const hourNum = Number(hour)
  
  if (isNaN(hourNum) || !Number.isInteger(hourNum)) {
    errors.push(createError(ErrorTypes.INVALID_FORMAT, 'hour'))
    return errors
  }
  
  if (hourNum < 0 || hourNum > 23) {
    errors.push(createError(ErrorTypes.INVALID_RANGE, 'hour', 0, 23))
  }
  
  return errors
}

// 验证完整日期是否为未来
export function validateNotFuture(year, month, day) {
  const errors = []
  
  if (!year || !month || !day) return errors
  
  const birthDate = new Date(year, month - 1, day)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  if (birthDate > today) {
    errors.push(createError(ErrorTypes.FUTURE_DATE, 'day'))
  }
  
  return errors
}

// 完整的出生信息验证
export function validateBirthInfo(birthInfo) {
  logger.debug('开始验证出生信息', birthInfo)
  
  const { year, month, day, hour } = birthInfo
  const errors = []
  
  // 验证各字段
  errors.push(...validateYear(year))
  errors.push(...validateMonth(month))
  errors.push(...validateDay(year, month, day))
  errors.push(...validateHour(hour))
  
  // 如果基本字段都有效，检查是否为未来日期
  if (errors.length === 0) {
    errors.push(...validateNotFuture(year, month, day))
  }
  
  if (errors.length > 0) {
    logger.warn('出生信息验证失败', { errors })
  } else {
    logger.info('出生信息验证通过')
  }
  
  return {
    isValid: errors.length === 0,
    errors,
    errorsByField: errors.reduce((acc, err) => {
      if (!acc[err.field]) acc[err.field] = []
      acc[err.field].push(err)
      return acc
    }, {})
  }
}

// 获取字段的第一个错误消息
export function getFieldError(validationResult, field) {
  const fieldErrors = validationResult.errorsByField[field]
  return fieldErrors && fieldErrors.length > 0 ? fieldErrors[0].message : ''
}

// 获取所有错误消息
export function getAllErrors(validationResult) {
  return validationResult.errors.map(e => e.message)
}

export default {
  validateBirthInfo,
  validateYear,
  validateMonth,
  validateDay,
  validateHour,
  getFieldError,
  getAllErrors,
  ErrorTypes
}
