/**
 * 八字计算核心功能单元测试
 */
import { describe, it, expect } from 'vitest'
import {
  getShichen,
  getYearPillar,
  getMonthPillar,
  getDayPillar,
  getHourPillar,
  getShiShen,
  getWuxingStats,
  getCangGan,
  getWuxing,
  getWuxingClass,
  calculateBazi,
  analyzeDayMasterStrength,
  analyzePattern,
  TIAN_GAN,
  DI_ZHI
} from '../bazi'

describe('八字计算核心功能', () => {
  describe('getShichen - 时辰计算', () => {
    it('子时（23:00-01:00）', () => {
      expect(getShichen(23).zhi).toBe('子')
      expect(getShichen(0).zhi).toBe('子')
    })

    it('丑时（01:00-03:00）', () => {
      expect(getShichen(1).zhi).toBe('丑')
      expect(getShichen(2).zhi).toBe('丑')
    })

    it('午时（11:00-13:00）', () => {
      expect(getShichen(11).zhi).toBe('午')
      expect(getShichen(12).zhi).toBe('午')
    })

    it('亥时（21:00-23:00）', () => {
      expect(getShichen(21).zhi).toBe('亥')
      expect(getShichen(22).zhi).toBe('亥')
    })
  })

  describe('getYearPillar - 年柱计算', () => {
    it('2024年（甲辰年）立春后', () => {
      const result = getYearPillar(2024, 3, 15, 12)
      expect(result.gan).toBe('甲')
      expect(result.zhi).toBe('辰')
    })

    it('2024年立春前应算2023年（癸卯年）', () => {
      const result = getYearPillar(2024, 1, 15, 12)
      expect(result.gan).toBe('癸')
      expect(result.zhi).toBe('卯')
    })

    it('立春当天时刻之前应算上一年', () => {
      const result = getYearPillar(2024, 2, 3, 10)
      expect(result.gan).toBe('癸')
      expect(result.zhi).toBe('卯')
    })

    it('立春当天时刻之后应算当年', () => {
      const result = getYearPillar(2024, 2, 3, 20)
      expect(result.gan).toBe('甲')
      expect(result.zhi).toBe('辰')
    })

    it('1990年（庚午年）', () => {
      const result = getYearPillar(1990, 6, 15, 12)
      expect(result.gan).toBe('庚')
      expect(result.zhi).toBe('午')
    })
  })

  describe('getDayPillar - 日柱计算', () => {
    it('基准日1900年1月31日为甲子日', () => {
      const result = getDayPillar(1900, 1, 31)
      expect(result.gan).toBe('甲')
      expect(result.zhi).toBe('子')
    })

    it('2024年1月1日', () => {
      const result = getDayPillar(2024, 1, 1)
      // 验证返回有效的天干地支
      expect(TIAN_GAN).toContain(result.gan)
      expect(DI_ZHI).toContain(result.zhi)
    })
  })

  describe('getHourPillar - 时柱计算', () => {
    it('甲日子时为甲子时', () => {
      const result = getHourPillar(0, '甲')
      expect(result.gan).toBe('甲')
      expect(result.zhi).toBe('子')
    })

    it('乙日子时为丙子时', () => {
      const result = getHourPillar(0, '乙')
      expect(result.gan).toBe('丙')
      expect(result.zhi).toBe('子')
    })
  })

  describe('getShiShen - 十神计算', () => {
    it('日主甲木，甲木为比肩', () => {
      expect(getShiShen('甲', '甲')).toBe('比肩')
    })

    it('日主甲木，乙木为劫财', () => {
      expect(getShiShen('甲', '乙')).toBe('劫财')
    })

    it('日主甲木，丙火为食神', () => {
      expect(getShiShen('甲', '丙')).toBe('食神')
    })

    it('日主甲木，丁火为伤官', () => {
      expect(getShiShen('甲', '丁')).toBe('伤官')
    })

    it('日主甲木，戊土为偏财', () => {
      expect(getShiShen('甲', '戊')).toBe('偏财')
    })

    it('日主甲木，己土为正财', () => {
      expect(getShiShen('甲', '己')).toBe('正财')
    })

    it('日主甲木，庚金为偏官', () => {
      expect(getShiShen('甲', '庚')).toBe('偏官')
    })

    it('日主甲木，辛金为正官', () => {
      expect(getShiShen('甲', '辛')).toBe('正官')
    })

    it('日主甲木，壬水为偏印', () => {
      expect(getShiShen('甲', '壬')).toBe('偏印')
    })

    it('日主甲木，癸水为正印', () => {
      expect(getShiShen('甲', '癸')).toBe('正印')
    })
  })

  describe('getCangGan - 藏干', () => {
    it('子藏癸', () => {
      expect(getCangGan('子')).toEqual(['癸'])
    })

    it('丑藏己癸辛', () => {
      expect(getCangGan('丑')).toEqual(['己', '癸', '辛'])
    })

    it('寅藏甲丙戊', () => {
      expect(getCangGan('寅')).toEqual(['甲', '丙', '戊'])
    })
  })

  describe('getWuxing - 五行', () => {
    it('天干五行', () => {
      expect(getWuxing('甲')).toBe('木')
      expect(getWuxing('丙')).toBe('火')
      expect(getWuxing('戊')).toBe('土')
      expect(getWuxing('庚')).toBe('金')
      expect(getWuxing('壬')).toBe('水')
    })

    it('地支五行', () => {
      expect(getWuxing('寅')).toBe('木')
      expect(getWuxing('午')).toBe('火')
      expect(getWuxing('辰')).toBe('土')
      expect(getWuxing('申')).toBe('金')
      expect(getWuxing('子')).toBe('水')
    })
  })

  describe('getWuxingClass - 五行CSS类名', () => {
    it('返回正确的类名', () => {
      expect(getWuxingClass('木')).toBe('wood')
      expect(getWuxingClass('火')).toBe('fire')
      expect(getWuxingClass('土')).toBe('earth')
      expect(getWuxingClass('金')).toBe('metal')
      expect(getWuxingClass('水')).toBe('water')
    })
  })

  describe('calculateBazi - 完整八字计算', () => {
    it('返回完整的八字结果', () => {
      const result = calculateBazi(1990, 6, 15, 12)
      
      expect(result).toHaveProperty('bazi')
      expect(result).toHaveProperty('shiShen')
      expect(result).toHaveProperty('wuxingStats')
      expect(result).toHaveProperty('cangGan')
      expect(result).toHaveProperty('dayMaster')
      expect(result).toHaveProperty('dayMasterWuxing')
      
      // 验证四柱结构
      expect(result.bazi).toHaveProperty('year')
      expect(result.bazi).toHaveProperty('month')
      expect(result.bazi).toHaveProperty('day')
      expect(result.bazi).toHaveProperty('hour')
      
      // 验证每柱有天干地支
      const pillars = ['year', 'month', 'day', 'hour']
      for (const pillar of pillars) {
        expect(TIAN_GAN).toContain(result.bazi[pillar].gan)
        expect(DI_ZHI).toContain(result.bazi[pillar].zhi)
      }
    })

    it('五行统计总数为8', () => {
      const result = calculateBazi(1990, 6, 15, 12)
      const total = Object.values(result.wuxingStats).reduce((a, b) => a + b, 0)
      expect(total).toBe(8)
    })
  })

  describe('analyzeDayMasterStrength - 日主强弱分析', () => {
    it('返回强弱分析结果', () => {
      const baziResult = calculateBazi(1990, 6, 15, 12)
      const strength = analyzeDayMasterStrength(baziResult)
      
      expect(strength).toHaveProperty('score')
      expect(strength).toHaveProperty('strength')
      expect(strength).toHaveProperty('description')
      expect(['身强', '身弱', '中和']).toContain(strength.strength)
    })
  })

  describe('analyzePattern - 格局分析', () => {
    it('返回格局数组', () => {
      const baziResult = calculateBazi(1990, 6, 15, 12)
      const patterns = analyzePattern(baziResult)
      
      expect(Array.isArray(patterns)).toBe(true)
      if (patterns.length > 0) {
        expect(patterns[0]).toHaveProperty('name')
        expect(patterns[0]).toHaveProperty('description')
      }
    })
  })
})

describe('边界情况测试', () => {
  it('处理闰年2月29日', () => {
    const result = calculateBazi(2000, 2, 29, 12)
    expect(result).toBeTruthy()
    expect(result.bazi.day.gan).toBeTruthy()
  })

  it('处理年初（1月1日）', () => {
    const result = calculateBazi(2024, 1, 1, 0)
    expect(result).toBeTruthy()
  })

  it('处理年末（12月31日）', () => {
    const result = calculateBazi(2024, 12, 31, 23)
    expect(result).toBeTruthy()
  })

  it('处理子时跨日（23点）', () => {
    const result = calculateBazi(2024, 6, 15, 23)
    expect(result.bazi.hour.zhi).toBe('子')
  })

  it('立春当天时刻之前年柱和月柱应属上一年', () => {
    const beforeLichun = calculateBazi(2024, 2, 3, 10)
    const afterLichun = calculateBazi(2024, 2, 3, 20)
    expect(beforeLichun.bazi.year.zhi).not.toBe(afterLichun.bazi.year.zhi)
    expect(beforeLichun.bazi.month.zhi).not.toBe(afterLichun.bazi.month.zhi)
  })

  it('节气当天小时精度影响月柱判断', () => {
    const beforeJieqi = calculateBazi(2024, 3, 4, 0)
    const afterJieqi = calculateBazi(2024, 3, 4, 10)
    expect(beforeJieqi.bazi.month.zhi).not.toBe(afterJieqi.bazi.month.zhi)
  })
})
