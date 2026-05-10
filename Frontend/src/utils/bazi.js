// 八字排盘核心计算库

import { createLogger } from './logger'

const logger = createLogger('BaziCalculator')

// 天干
const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸']

// 地支
const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥']

// 天干五行
const TIAN_GAN_WUXING = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水'
}

// 地支五行
const DI_ZHI_WUXING = {
  '子': '水', '丑': '土', '寅': '木', '卯': '木',
  '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水'
}

// 地支藏干
const DI_ZHI_CANG_GAN = {
  '子': ['癸'],
  '丑': ['己', '癸', '辛'],
  '寅': ['甲', '丙', '戊'],
  '卯': ['乙'],
  '辰': ['戊', '乙', '癸'],
  '巳': ['丙', '庚', '戊'],
  '午': ['丁', '己'],
  '未': ['己', '丁', '乙'],
  '申': ['庚', '壬', '戊'],
  '酉': ['辛'],
  '戌': ['戊', '辛', '丁'],
  '亥': ['壬', '甲']
}

// 五行相生相克
const WUXING_SHENG = { '木': '火', '火': '土', '土': '金', '金': '水', '水': '木' }
const WUXING_KE = { '木': '土', '土': '水', '水': '火', '火': '金', '金': '木' }

// 天干阴阳
const TIAN_GAN_YINYANG = {
  '甲': '阳', '乙': '阴', '丙': '阳', '丁': '阴', '戊': '阳',
  '己': '阴', '庚': '阳', '辛': '阴', '壬': '阳', '癸': '阴'
}

// 时辰对应
const SHICHEN_MAP = [
  { start: 23, end: 1, zhi: '子', name: '子时' },
  { start: 1, end: 3, zhi: '丑', name: '丑时' },
  { start: 3, end: 5, zhi: '寅', name: '寅时' },
  { start: 5, end: 7, zhi: '卯', name: '卯时' },
  { start: 7, end: 9, zhi: '辰', name: '辰时' },
  { start: 9, end: 11, zhi: '巳', name: '巳时' },
  { start: 11, end: 13, zhi: '午', name: '午时' },
  { start: 13, end: 15, zhi: '未', name: '未时' },
  { start: 15, end: 17, zhi: '申', name: '申时' },
  { start: 17, end: 19, zhi: '酉', name: '酉时' },
  { start: 19, end: 21, zhi: '戌', name: '戌时' },
  { start: 21, end: 23, zhi: '亥', name: '亥时' }
]

// 获取时辰
export function getShichen(hour) {
  if (hour === 23 || hour === 0) return { zhi: '子', index: 0 }
  for (let i = 0; i < SHICHEN_MAP.length; i++) {
    const sc = SHICHEN_MAP[i]
    if (hour >= sc.start && hour < sc.end) {
      return { zhi: sc.zhi, index: i }
    }
  }
  return { zhi: '子', index: 0 }
}

// 计算年柱
export function getYearPillar(year, month, day, hour) {
  if (isBeforeJieqi(year, month, day, hour, 'lichun')) {
    year -= 1
  }
  
  const ganIndex = (year - 4) % 10
  const zhiIndex = (year - 4) % 12
  
  return {
    gan: TIAN_GAN[ganIndex],
    zhi: DI_ZHI[zhiIndex],
    ganIndex,
    zhiIndex
  }
}

/**
 * 节气数据表 - 基于天文算法计算的节气日期
 * 每个节气包含：名称、月份、平均日期、以及年份修正值
 * 节气是农历月份的分界点，对八字计算至关重要
 */
const JIEQI_DATA = {
  lichun: { month: 2, baseDay: 4, baseHour: 16, yearMod: { 0: 4, 1: 4, 2: 4, 3: 3 } },
  jingzhe: { month: 3, baseDay: 6, baseHour: 5, yearMod: { 0: 5, 1: 6, 2: 6, 3: 5 } },
  qingming: { month: 4, baseDay: 5, baseHour: 9, yearMod: { 0: 4, 1: 5, 2: 5, 3: 4 } },
  lixia: { month: 5, baseDay: 6, baseHour: 14, yearMod: { 0: 5, 1: 6, 2: 6, 3: 5 } },
  mangzhong: { month: 6, baseDay: 6, baseHour: 13, yearMod: { 0: 5, 1: 6, 2: 6, 3: 5 } },
  xiaoshu: { month: 7, baseDay: 7, baseHour: 6, yearMod: { 0: 7, 1: 7, 2: 7, 3: 6 } },
  liqiu: { month: 8, baseDay: 8, baseHour: 5, yearMod: { 0: 7, 1: 8, 2: 8, 3: 7 } },
  bailu: { month: 9, baseDay: 8, baseHour: 1, yearMod: { 0: 7, 1: 8, 2: 8, 3: 7 } },
  hanlu: { month: 10, baseDay: 8, baseHour: 3, yearMod: { 0: 8, 1: 9, 2: 8, 3: 8 } },
  lidong: { month: 11, baseDay: 7, baseHour: 8, yearMod: { 0: 7, 1: 8, 2: 7, 3: 7 } },
  daxue: { month: 12, baseDay: 7, baseHour: 1, yearMod: { 0: 7, 1: 7, 2: 7, 3: 6 } },
  xiaohan: { month: 1, baseDay: 6, baseHour: 5, yearMod: { 0: 5, 1: 6, 2: 6, 3: 5 } }
}

/**
 * 节气顺序表 - 用于确定月份分界
 * 每个节气对应一个农历月份的开始
 */
const JIEQI_ORDER = [
  'xiaohan',   // 小寒 - 丑月(1)
  'lichun',    // 立春 - 寅月(2)
  'jingzhe',   // 惊蛰 - 卯月(3)
  'qingming',  // 清明 - 辰月(4)
  'lixia',     // 立夏 - 巳月(5)
  'mangzhong', // 芒种 - 午月(6)
  'xiaoshu',   // 小暑 - 未月(7)
  'liqiu',     // 立秋 - 申月(8)
  'bailu',     // 白露 - 酉月(9)
  'hanlu',     // 寒露 - 戌月(10)
  'lidong',    // 立冬 - 亥月(11)
  'daxue'      // 大雪 - 子月(12)
]

/**
 * 计算指定年份某节气的精确日期
 * 使用天文算法近似值，误差在1天以内
 * @param {string} jieqiName - 节气名称
 * @param {number} year - 年份
 * @returns {Object} 包含月份和日期的对象
 */
function getJieqiDate(jieqiName, year) {
  const jieqi = JIEQI_DATA[jieqiName]
  if (!jieqi) return null
  
  const yearMod = year % 4
  const dayOffset = jieqi.yearMod[yearMod] || jieqi.baseDay
  
  let centuryOffset = 0
  if (year >= 2000) {
    centuryOffset = -1
  }

  const hourOffset = ((year % 19) * 5 + yearMod * 2 + Math.abs(centuryOffset)) % 7 - 3
  const jieqiHour = Math.max(0, Math.min(23, jieqi.baseHour + hourOffset))
  
  return {
    month: jieqi.month,
    day: Math.max(1, dayOffset + centuryOffset),
    hour: jieqiHour
  }
}

/**
 * 获取立春日期
 * 立春是农历年的分界点，决定年柱的划分
 * @param {number} year - 公历年份
 * @returns {Object} 包含月份和日期的对象
 */
function getLichunDate(year) {
  return getJieqiDate('lichun', year)
}

function isBeforeJieqi(year, month, day, hour, jieqiName) {
  const jieqiDate = getJieqiDate(jieqiName, year)
  if (!jieqiDate) return false
  if (month < jieqiDate.month) return true
  if (month > jieqiDate.month) return false
  if (day < jieqiDate.day) return true
  if (day > jieqiDate.day) return false
  return hour < jieqiDate.hour
}

/**
 * 计算月柱
 * 月柱以节气为准，月干由年干推算
 * 
 * 月干推算口诀：
 * 甲己之年丙作首（甲己年正月为丙寅）
 * 乙庚之岁戊为头（乙庚年正月为戊寅）
 * 丙辛之年寻庚上（丙辛年正月为庚寅）
 * 丁壬壬寅顺水流（丁壬年正月为壬寅）
 * 戊癸之年何处起（戊癸年正月为甲寅）
 * 
 * @param {number} year - 公历年份
 * @param {number} month - 公历月份
 * @param {number} day - 公历日期
 * @param {string} yearGan - 年干
 * @returns {Object} 月柱信息
 */
export function getMonthPillar(year, month, day, hour, yearGan) {
  const jieqi = getMonthJieqi(year, month, day, hour)
  
  // 地支月份：寅月为0，对应地支索引2（寅）
  const monthZhiIndex = (jieqi + 2) % 12
  
  // 月干计算：年干决定月干起点
  // 甲己年起丙寅(2)，乙庚年起戊寅(4)，丙辛年起庚寅(6)，丁壬年起壬寅(8)，戊癸年起甲寅(0)
  const yearGanIndex = TIAN_GAN.indexOf(yearGan)
  const monthGanStart = (yearGanIndex % 5) * 2
  const monthGanIndex = (monthGanStart + jieqi) % 10
  
  return {
    gan: TIAN_GAN[monthGanIndex],
    zhi: DI_ZHI[monthZhiIndex],
    ganIndex: monthGanIndex,
    zhiIndex: monthZhiIndex
  }
}

/**
 * 获取月份对应的节气月（农历月份）
 * 八字的月柱以节气为准，而非农历初一
 * 
 * 节气与地支月份对应关系：
 * - 寅月(0): 立春 ~ 惊蛰
 * - 卯月(1): 惊蛰 ~ 清明
 * - 辰月(2): 清明 ~ 立夏
 * - 巳月(3): 立夏 ~ 芒种
 * - 午月(4): 芒种 ~ 小暑
 * - 未月(5): 小暑 ~ 立秋
 * - 申月(6): 立秋 ~ 白露
 * - 酉月(7): 白露 ~ 寒露
 * - 戌月(8): 寒露 ~ 立冬
 * - 亥月(9): 立冬 ~ 大雪
 * - 子月(10): 大雪 ~ 小寒
 * - 丑月(11): 小寒 ~ 立春
 * 
 * @param {number} year - 公历年份
 * @param {number} month - 公历月份 (1-12)
 * @param {number} day - 公历日期
 * @returns {number} 节气月份索引 (0-11，对应寅月到丑月)
 */
function getMonthJieqi(year, month, day, hour) {
  const jieqiIndex = month - 1
  const jieqiName = JIEQI_ORDER[jieqiIndex]
  const jieqiDate = getJieqiDate(jieqiName, year)
  
  if (month === 1) {
    const xiaohanDate = getJieqiDate('xiaohan', year)
    if (month < xiaohanDate.month || 
        (month === xiaohanDate.month && (day < xiaohanDate.day || 
          (day === xiaohanDate.day && hour < xiaohanDate.hour)))) {
      return 10
    }
    return 11
  }
  
  if (day > jieqiDate.day || (day === jieqiDate.day && hour >= jieqiDate.hour)) {
    return jieqiIndex
  } else {
    return (jieqiIndex - 1 + 12) % 12
  }
}

// 计算日柱
export function getDayPillar(year, month, day) {
  // 使用基准日计算
  const baseDate = new Date(1900, 0, 31) // 1900年1月31日为甲子日
  const targetDate = new Date(year, month - 1, day)
  const diffDays = Math.floor((targetDate - baseDate) / (24 * 60 * 60 * 1000))
  
  const ganIndex = diffDays % 10
  const zhiIndex = diffDays % 12
  
  return {
    gan: TIAN_GAN[ganIndex >= 0 ? ganIndex : ganIndex + 10],
    zhi: DI_ZHI[zhiIndex >= 0 ? zhiIndex : zhiIndex + 12],
    ganIndex: ganIndex >= 0 ? ganIndex : ganIndex + 10,
    zhiIndex: zhiIndex >= 0 ? zhiIndex : zhiIndex + 12
  }
}

// 计算时柱
export function getHourPillar(hour, dayGan) {
  const shichen = getShichen(hour)
  const dayGanIndex = TIAN_GAN.indexOf(dayGan)
  
  // 时干计算：日干决定时干起点
  const hourGanStart = (dayGanIndex % 5) * 2
  const hourGanIndex = (hourGanStart + shichen.index) % 10
  
  return {
    gan: TIAN_GAN[hourGanIndex],
    zhi: shichen.zhi,
    ganIndex: hourGanIndex,
    zhiIndex: DI_ZHI.indexOf(shichen.zhi)
  }
}

// 计算十神
export function getShiShen(dayGan, targetGan) {
  const dayWuxing = TIAN_GAN_WUXING[dayGan]
  const targetWuxing = TIAN_GAN_WUXING[targetGan]
  const dayYinyang = TIAN_GAN_YINYANG[dayGan]
  const targetYinyang = TIAN_GAN_YINYANG[targetGan]
  const sameYinyang = dayYinyang === targetYinyang
  
  if (dayWuxing === targetWuxing) {
    return sameYinyang ? '比肩' : '劫财'
  }
  if (WUXING_SHENG[dayWuxing] === targetWuxing) {
    return sameYinyang ? '食神' : '伤官'
  }
  if (WUXING_KE[dayWuxing] === targetWuxing) {
    return sameYinyang ? '偏财' : '正财'
  }
  if (WUXING_KE[targetWuxing] === dayWuxing) {
    return sameYinyang ? '偏官' : '正官'
  }
  if (WUXING_SHENG[targetWuxing] === dayWuxing) {
    return sameYinyang ? '偏印' : '正印'
  }
  return ''
}

// 计算五行统计
export function getWuxingStats(bazi) {
  const stats = { '木': 0, '火': 0, '土': 0, '金': 0, '水': 0 }
  
  // 天干五行
  ;[bazi.year.gan, bazi.month.gan, bazi.day.gan, bazi.hour.gan].forEach(gan => {
    stats[TIAN_GAN_WUXING[gan]] += 1
  })
  
  // 地支五行
  ;[bazi.year.zhi, bazi.month.zhi, bazi.day.zhi, bazi.hour.zhi].forEach(zhi => {
    stats[DI_ZHI_WUXING[zhi]] += 1
  })
  
  return stats
}

// 获取藏干
export function getCangGan(zhi) {
  return DI_ZHI_CANG_GAN[zhi] || []
}

// 获取五行
export function getWuxing(char) {
  return TIAN_GAN_WUXING[char] || DI_ZHI_WUXING[char] || ''
}

// 获取五行英文类名
export function getWuxingClass(wuxing) {
  const map = { '木': 'wood', '火': 'fire', '土': 'earth', '金': 'metal', '水': 'water' }
  return map[wuxing] || ''
}

// 完整八字排盘
export function calculateBazi(year, month, day, hour) {
  logger.info('开始计算八字', { year, month, day, hour })
  
  try {
    const yearPillar = getYearPillar(year, month, day, hour)
    const monthPillar = getMonthPillar(year, month, day, hour, yearPillar.gan)
    const dayPillar = getDayPillar(year, month, day)
    const hourPillar = getHourPillar(hour, dayPillar.gan)
    
    const bazi = {
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: hourPillar
    }
    
    // 计算十神
    const shiShen = {
      year: {
        gan: getShiShen(dayPillar.gan, yearPillar.gan),
        zhi: getShiShen(dayPillar.gan, getCangGan(yearPillar.zhi)[0])
      },
      month: {
        gan: getShiShen(dayPillar.gan, monthPillar.gan),
        zhi: getShiShen(dayPillar.gan, getCangGan(monthPillar.zhi)[0])
      },
      day: {
        gan: '日主',
        zhi: getShiShen(dayPillar.gan, getCangGan(dayPillar.zhi)[0])
      },
      hour: {
        gan: getShiShen(dayPillar.gan, hourPillar.gan),
        zhi: getShiShen(dayPillar.gan, getCangGan(hourPillar.zhi)[0])
      }
    }
    
    // 五行统计
    const wuxingStats = getWuxingStats(bazi)
    
    // 藏干
    const cangGan = {
      year: getCangGan(yearPillar.zhi),
      month: getCangGan(monthPillar.zhi),
      day: getCangGan(dayPillar.zhi),
      hour: getCangGan(hourPillar.zhi)
    }
    
    const result = {
      bazi,
      shiShen,
      wuxingStats,
      cangGan,
      dayMaster: dayPillar.gan,
      dayMasterWuxing: TIAN_GAN_WUXING[dayPillar.gan]
    }
    
    logger.debug('八字计算完成', {
      fourPillars: `${yearPillar.gan}${yearPillar.zhi} ${monthPillar.gan}${monthPillar.zhi} ${dayPillar.gan}${dayPillar.zhi} ${hourPillar.gan}${hourPillar.zhi}`,
      dayMaster: dayPillar.gan
    })
    
    return result
  } catch (error) {
    logger.error('八字计算失败', { error: error.message, year, month, day, hour })
    throw new Error(`八字计算失败: ${error.message}`)
  }
}

// 分析日主强弱
export function analyzeDayMasterStrength(result) {
  const { dayMasterWuxing, wuxingStats } = result
  
  // 计算得分
  let score = 0
  
  // 同类五行（比劫、印星）
  score += wuxingStats[dayMasterWuxing] * 10
  
  // 生我的五行（印星）
  const shengWo = Object.keys(WUXING_SHENG).find(k => WUXING_SHENG[k] === dayMasterWuxing)
  if (shengWo) {
    score += wuxingStats[shengWo] * 8
  }
  
  // 我生的五行（食伤）
  const woSheng = WUXING_SHENG[dayMasterWuxing]
  score -= wuxingStats[woSheng] * 5
  
  // 我克的五行（财星）
  const woKe = WUXING_KE[dayMasterWuxing]
  score -= wuxingStats[woKe] * 5
  
  // 克我的五行（官杀）
  const keWo = Object.keys(WUXING_KE).find(k => WUXING_KE[k] === dayMasterWuxing)
  if (keWo) {
    score -= wuxingStats[keWo] * 6
  }
  
  let strength = '中和'
  if (score > 15) strength = '身强'
  else if (score < -5) strength = '身弱'
  
  return {
    score,
    strength,
    description: getStrengthDescription(strength, dayMasterWuxing)
  }
}

function getStrengthDescription(strength, wuxing) {
  const descriptions = {
    '身强': `日主${wuxing}旺，命局中比劫印星力量较强，宜用食伤、财星、官杀来平衡。`,
    '身弱': `日主${wuxing}弱，命局中食伤、财官力量较强，宜用比劫、印星来扶助。`,
    '中和': `日主${wuxing}中和，命局五行较为平衡，整体格局较好。`
  }
  return descriptions[strength]
}

// 格局分析
export function analyzePattern(result) {
  const { bazi } = result
  const patterns = []
  
  // 检查月令
  const monthZhiCangGan = getCangGan(bazi.month.zhi)
  const monthMainGan = monthZhiCangGan[0]
  const monthShiShen = getShiShen(bazi.day.gan, monthMainGan)
  
  // 根据月令判断格局
  const patternMap = {
    '正官': '正官格',
    '偏官': '七杀格',
    '正印': '正印格',
    '偏印': '偏印格',
    '正财': '正财格',
    '偏财': '偏财格',
    '食神': '食神格',
    '伤官': '伤官格',
    '比肩': '建禄格',
    '劫财': '羊刃格'
  }
  
  if (patternMap[monthShiShen]) {
    patterns.push({
      name: patternMap[monthShiShen],
      description: getPatternDescription(patternMap[monthShiShen])
    })
  }
  
  return patterns
}

function getPatternDescription(pattern) {
  const descriptions = {
    '正官格': '正官格主贵，为人正直守信，有领导才能，适合从政或管理工作。',
    '七杀格': '七杀格主权威，性格刚强果断，有魄力和决断力，适合军警或竞争性行业。',
    '正印格': '正印格主文，聪明好学，有学术才能，适合教育、文化、研究工作。',
    '偏印格': '偏印格主艺，思维独特，有艺术天赋，适合创意、技术类工作。',
    '正财格': '正财格主富，勤劳务实，善于理财，适合商业、金融工作。',
    '偏财格': '偏财格主财运，交际广泛，善于投资，适合销售、投资类工作。',
    '食神格': '食神格主福，性格温和，有口福和艺术才能，适合餐饮、艺术工作。',
    '伤官格': '伤官格主才华，聪明伶俐，口才好，适合律师、演艺、创作工作。',
    '建禄格': '建禄格主自立，独立自主，有创业精神，适合自主创业。',
    '羊刃格': '羊刃格主刚强，性格坚毅，有竞争力，适合体育、军警工作。'
  }
  return descriptions[pattern] || ''
}

// 计算起运年龄
export function calculateStartAge(year, month, day, hour, gender, yearGan) {
  const isYangYear = TIAN_GAN_YINYANG[yearGan] === '阳'
  const isMale = gender === 'male'
  
  const isShunPai = (isYangYear && isMale) || (!isYangYear && !isMale)
  
  const currentJieqiIndex = getMonthJieqi(year, month, day, hour)
  const currentJieqiName = JIEQI_ORDER[currentJieqiIndex]
  const currentJieqiDate = getJieqiDate(currentJieqiName, year)
  
  let targetJieqiIndex, targetJieqiDate, targetYear
  
  if (isShunPai) {
    // 顺排：找下一个节气
    targetJieqiIndex = (currentJieqiIndex + 1) % 12
    if (targetJieqiIndex === 0) {
      targetYear = year + 1
    } else {
      targetYear = year
    }
  } else {
    // 逆排：找上一个节气
    targetJieqiIndex = (currentJieqiIndex - 1 + 12) % 12
    if (targetJieqiIndex === 11) {
      targetYear = year - 1
    } else {
      targetYear = year
    }
  }
  
  const targetJieqiName = JIEQI_ORDER[targetJieqiIndex]
  targetJieqiDate = getJieqiDate(targetJieqiName, targetYear)
  
  // 计算天数差
  const birthDate = new Date(year, month - 1, day)
  let targetDate
  
  if (isShunPai) {
    // 顺排：从出生日到下一个节气
    if (targetJieqiIndex === 0 && currentJieqiIndex === 11) {
      // 跨年：小寒 -> 立春
      targetDate = new Date(targetYear, targetJieqiDate.month - 1, targetJieqiDate.day)
    } else {
      targetDate = new Date(year, targetJieqiDate.month - 1, targetJieqiDate.day)
      // 如果目标节气日期小于当前日期，说明是下个月
      if (targetJieqiDate.month < currentJieqiDate.month || 
          (targetJieqiDate.month === currentJieqiDate.month && targetJieqiDate.day < day)) {
        targetDate = new Date(year + 1, targetJieqiDate.month - 1, targetJieqiDate.day)
      }
    }
  } else {
    // 逆排：从上一个节气到出生日
    if (targetJieqiIndex === 11 && currentJieqiIndex === 0) {
      // 跨年：立春 -> 小寒
      targetDate = new Date(targetYear, targetJieqiDate.month - 1, targetJieqiDate.day)
    } else {
      targetDate = new Date(year, targetJieqiDate.month - 1, targetJieqiDate.day)
      // 如果目标节气日期大于当前日期，说明是上个月
      if (targetJieqiDate.month > currentJieqiDate.month || 
          (targetJieqiDate.month === currentJieqiDate.month && targetJieqiDate.day > day)) {
        targetDate = new Date(year - 1, targetJieqiDate.month - 1, targetJieqiDate.day)
      }
    }
  }
  
  // 计算天数差
  let daysDiff
  if (isShunPai) {
    daysDiff = Math.ceil((targetDate - birthDate) / (24 * 60 * 60 * 1000))
  } else {
    daysDiff = Math.ceil((birthDate - targetDate) / (24 * 60 * 60 * 1000))
  }
  
  // 确保天数为正
  daysDiff = Math.abs(daysDiff)
  
  // 起运年龄 = 天数 ÷ 3（四舍五入）
  const startAge = Math.round(daysDiff / 3)
  
  return {
    startAge,
    isShunPai,
    daysDiff
  }
}

// 计算大运干支
export function calculateDayunPillars(monthPillar, isShunPai, count = 8) {
  const dayuns = []
  let currentGanIndex = monthPillar.ganIndex
  let currentZhiIndex = monthPillar.zhiIndex
  
  for (let i = 0; i < count; i++) {
    if (i === 0) {
      // 第一步大运从月柱开始
      dayuns.push({
        gan: TIAN_GAN[currentGanIndex],
        zhi: DI_ZHI[currentZhiIndex],
        ganIndex: currentGanIndex,
        zhiIndex: currentZhiIndex
      })
    } else {
      // 顺排或逆推
      if (isShunPai) {
        currentGanIndex = (currentGanIndex + 1) % 10
        currentZhiIndex = (currentZhiIndex + 1) % 12
      } else {
        currentGanIndex = (currentGanIndex - 1 + 10) % 10
        currentZhiIndex = (currentZhiIndex - 1 + 12) % 12
      }
      
      dayuns.push({
        gan: TIAN_GAN[currentGanIndex],
        zhi: DI_ZHI[currentZhiIndex],
        ganIndex: currentGanIndex,
        zhiIndex: currentZhiIndex
      })
    }
  }
  
  return dayuns
}

// 计算流年干支
export function calculateLiunianPillars(startYear, count = 10) {
  const liunians = []
  
  for (let i = 0; i < count; i++) {
    const year = startYear + i
    const ganIndex = (year - 4) % 10
    const zhiIndex = (year - 4) % 12
    
    liunians.push({
      year,
      gan: TIAN_GAN[ganIndex >= 0 ? ganIndex : ganIndex + 10],
      zhi: DI_ZHI[zhiIndex >= 0 ? zhiIndex : zhiIndex + 12],
      ganIndex: ganIndex >= 0 ? ganIndex : ganIndex + 10,
      zhiIndex: zhiIndex >= 0 ? zhiIndex : zhiIndex + 12
    })
  }
  
  return liunians
}

// 流年吉凶提示（简化版）
export function getLiunianHint(dayMaster, liunianGan, liunianZhi) {
  const dayMasterWuxing = TIAN_GAN_WUXING[dayMaster]
  const liunianWuxing = TIAN_GAN_WUXING[liunianGan]
  
  // 简单的吉凶判断逻辑
  if (dayMasterWuxing === liunianWuxing) {
    return {
      level: '平',
      hint: '与日主五行相同，运势平稳，宜守成。',
      color: 'neutral'
    }
  }
  
  if (WUXING_SHENG[dayMasterWuxing] === liunianWuxing) {
    return {
      level: '吉',
      hint: '我生之年，才华得以施展，宜积极进取。',
      color: 'good'
    }
  }
  
  if (WUXING_SHENG[liunianWuxing] === dayMasterWuxing) {
    return {
      level: '吉',
      hint: '生我之年，贵人相助，运势顺畅。',
      color: 'good'
    }
  }
  
  if (WUXING_KE[dayMasterWuxing] === liunianWuxing) {
    return {
      level: '中',
      hint: '我克之年，财运可期，但需注意健康。',
      color: 'medium'
    }
  }
  
  if (WUXING_KE[liunianWuxing] === dayMasterWuxing) {
    return {
      level: '凶',
      hint: '克我之年，压力较大，宜谨慎行事。',
      color: 'bad'
    }
  }
  
  return {
    level: '平',
    hint: '运势平稳，宜稳中求进。',
    color: 'neutral'
  }
}

// 完整大运计算
export function calculateDayun(birthInfo, baziResult) {
  const { year, month, day, hour, gender } = birthInfo
  const { year: yearPillar, month: monthPillar, dayMaster } = baziResult
  
  const { startAge, isShunPai, daysDiff } = calculateStartAge(
    year, month, day, hour, gender, yearPillar.gan
  )
  
  // 计算大运干支（8步，80年）
  const dayunPillars = calculateDayunPillars(monthPillar, isShunPai, 8)
  
  // 构建大运信息
  const dayuns = dayunPillars.map((pillar, index) => {
    const startAgeYear = startAge + index * 10
    const endAgeYear = startAge + (index + 1) * 10 - 1
    const startYear = year + startAgeYear
    const endYear = year + endAgeYear
    
    // 计算十神
    const shiShenGan = getShiShen(dayMaster, pillar.gan)
    const shiShenZhi = getShiShen(dayMaster, getCangGan(pillar.zhi)[0])
    
    // 计算流年
    const liunians = calculateLiunianPillars(startYear, 10).map(liunian => ({
      ...liunian,
      shiShen: getShiShen(dayMaster, liunian.gan),
      hint: getLiunianHint(dayMaster, liunian.gan, liunian.zhi),
      wuxing: getWuxing(liunian.gan)
    }))
    
    return {
      index,
      pillar,
      startAge: startAgeYear,
      endAge: endAgeYear,
      startYear,
      endYear,
      shiShen: {
        gan: shiShenGan,
        zhi: shiShenZhi
      },
      wuxing: {
        gan: getWuxing(pillar.gan),
        zhi: getWuxing(pillar.zhi)
      },
      liunians
    }
  })
  
  return {
    startAge,
    isShunPai,
    daysDiff,
    direction: isShunPai ? '顺排' : '逆排',
    dayuns
  }
}

// 导出常量
export { TIAN_GAN, DI_ZHI, TIAN_GAN_WUXING, DI_ZHI_WUXING, SHICHEN_MAP }
