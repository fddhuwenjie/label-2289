/**
 * 验证器单元测试
 */
import { describe, it, expect } from 'vitest'
import {
  validateBirthInfo,
  getFieldError,
  getAllErrors
} from '../validator'

describe('validateBirthInfo - 出生信息验证', () => {
  describe('必填字段验证', () => {
    it('所有必填字段为空时返回错误', () => {
      const result = validateBirthInfo({
        year: null,
        month: null,
        day: null,
        hour: null
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errors.length).toBeGreaterThan(0)
      expect(result.errorsByField.year).toBeTruthy()
      expect(result.errorsByField.month).toBeTruthy()
      expect(result.errorsByField.day).toBeTruthy()
      expect(result.errorsByField.hour).toBeTruthy()
    })

    it('所有必填字段有效时返回成功', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 15,
        hour: 12
      })
      
      expect(result.isValid).toBe(true)
      expect(result.errors.length).toBe(0)
    })
  })

  describe('年份验证', () => {
    it('年份小于1900返回错误', () => {
      const result = validateBirthInfo({
        year: 1899,
        month: 6,
        day: 15,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.year).toBeTruthy()
    })

    it('年份大于当前年份返回错误', () => {
      const futureYear = new Date().getFullYear() + 1
      const result = validateBirthInfo({
        year: futureYear,
        month: 6,
        day: 15,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.year).toBeTruthy()
    })
  })

  describe('月份验证', () => {
    it('月份小于1返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 0,
        day: 15,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.month).toBeTruthy()
    })

    it('月份大于12返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 13,
        day: 15,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.month).toBeTruthy()
    })
  })

  describe('日期验证', () => {
    it('日期小于1返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 0,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.day).toBeTruthy()
    })

    it('日期大于31返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 32,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.day).toBeTruthy()
    })

    it('2月30日返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 2,
        day: 30,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.day).toBeTruthy()
    })

    it('闰年2月29日有效', () => {
      const result = validateBirthInfo({
        year: 2000,
        month: 2,
        day: 29,
        hour: 12
      })
      
      expect(result.isValid).toBe(true)
    })

    it('非闰年2月29日返回错误', () => {
      const result = validateBirthInfo({
        year: 2001,
        month: 2,
        day: 29,
        hour: 12
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.day).toBeTruthy()
    })
  })

  describe('时辰验证', () => {
    it('时辰小于0返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 15,
        hour: -1
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.hour).toBeTruthy()
    })

    it('时辰大于23返回错误', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 15,
        hour: 24
      })
      
      expect(result.isValid).toBe(false)
      expect(result.errorsByField.hour).toBeTruthy()
    })

    it('时辰为0有效', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 15,
        hour: 0
      })
      
      expect(result.isValid).toBe(true)
    })

    it('时辰为23有效', () => {
      const result = validateBirthInfo({
        year: 1990,
        month: 6,
        day: 15,
        hour: 23
      })
      
      expect(result.isValid).toBe(true)
    })
  })
})

describe('getFieldError - 获取字段错误', () => {
  it('返回指定字段的错误信息', () => {
    const result = validateBirthInfo({
      year: null,
      month: 6,
      day: 15,
      hour: 12
    })
    
    const error = getFieldError(result, 'year')
    expect(error).toBeTruthy()
    expect(typeof error).toBe('string')
  })

  it('字段无错误时返回空字符串', () => {
    const result = validateBirthInfo({
      year: 1990,
      month: 6,
      day: 15,
      hour: 12
    })
    
    expect(getFieldError(result, 'year')).toBe('')
  })
})

describe('getAllErrors - 获取所有错误', () => {
  it('返回所有错误信息数组', () => {
    const result = validateBirthInfo({
      year: null,
      month: null,
      day: 15,
      hour: 12
    })
    
    const errors = getAllErrors(result)
    expect(Array.isArray(errors)).toBe(true)
    expect(errors.length).toBeGreaterThan(0)
    errors.forEach(err => {
      expect(typeof err).toBe('string')
    })
  })

  it('无错误时返回空数组', () => {
    const result = validateBirthInfo({
      year: 1990,
      month: 6,
      day: 15,
      hour: 12
    })
    
    expect(getAllErrors(result)).toEqual([])
  })
})
