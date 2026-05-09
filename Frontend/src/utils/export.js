/**
 * 八字排盘结果导出工具
 * 支持导出为图片、PDF格式和社交平台分享
 */

import { createLogger } from './logger'

const logger = createLogger('ExportUtil')

/**
 * 社交平台分享配置
 */
const SHARE_PLATFORMS = {
  weibo: {
    name: '微博',
    icon: '📱',
    urlTemplate: 'https://service.weibo.com/share/share.php?title={text}&url={url}'
  },
  qq: {
    name: 'QQ',
    icon: '💬',
    urlTemplate: 'https://connect.qq.com/widget/shareqq/index.html?title={title}&summary={text}&url={url}'
  },
  douban: {
    name: '豆瓣',
    icon: '📖',
    urlTemplate: 'https://www.douban.com/share/service?name={title}&text={text}&href={url}'
  }
}

/**
 * 将DOM元素导出为图片
 * @param {HTMLElement} element - 要导出的DOM元素
 * @param {string} filename - 文件名（不含扩展名）
 * @returns {Promise<void>}
 */
export async function exportToImage(element, filename = 'bazi-result') {
  logger.info('开始导出图片', { filename })
  
  try {
    // 动态导入 html2canvas
    const html2canvas = (await import('html2canvas')).default
    
    const canvas = await html2canvas(element, {
      backgroundColor: '#0a0a0f',
      scale: 2, // 高清导出
      useCORS: true,
      logging: false
    })
    
    // 转换为图片并下载
    const link = document.createElement('a')
    link.download = `${filename}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
    
    logger.info('图片导出成功')
    return true
  } catch (error) {
    logger.error('图片导出失败', { error: error.message })
    throw new Error(`图片导出失败: ${error.message}`)
  }
}

/**
 * 将八字结果导出为PDF
 * @param {HTMLElement} element - 要导出的DOM元素
 * @param {string} filename - 文件名（不含扩展名）
 * @returns {Promise<void>}
 */
export async function exportToPDF(element, filename = 'bazi-result') {
  logger.info('开始导出PDF', { filename })
  
  try {
    // 动态导入依赖
    const html2canvas = (await import('html2canvas')).default
    const { jsPDF } = await import('jspdf')
    
    const canvas = await html2canvas(element, {
      backgroundColor: '#0a0a0f',
      scale: 2,
      useCORS: true,
      logging: false
    })
    
    const imgData = canvas.toDataURL('image/png')
    
    // A4尺寸 (mm)
    const pdfWidth = 210
    const pdfPageHeight = 297
    
    // 计算图片在PDF中的尺寸
    const imgWidth = pdfWidth
    const imgHeight = (canvas.height * pdfWidth) / canvas.width
    
    // 计算需要多少页
    const totalPages = Math.ceil(imgHeight / pdfPageHeight)
    
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    })
    
    // 设置PDF背景色与内容一致
    const bgColor = [10, 10, 15] // #0a0a0f
    
    // 逐页添加图片
    for (let page = 0; page < totalPages; page++) {
      if (page > 0) {
        pdf.addPage()
      }
      // 先填充背景色
      pdf.setFillColor(...bgColor)
      pdf.rect(0, 0, pdfWidth, pdfPageHeight, 'F')
      // 计算当前页图片的Y偏移
      const yOffset = -(page * pdfPageHeight)
      pdf.addImage(imgData, 'PNG', 0, yOffset, imgWidth, imgHeight)
    }
    
    pdf.save(`${filename}.pdf`)
    
    logger.info('PDF导出成功')
    return true
  } catch (error) {
    logger.error('PDF导出失败', { error: error.message })
    throw new Error(`PDF导出失败: ${error.message}`)
  }
}

/**
 * 生成纯文本格式的八字结果
 * @param {Object} result - 八字计算结果
 * @returns {string} 格式化的文本
 */
export function generateTextReport(result) {
  const { bazi, birthInfo, dayMaster, dayMasterWuxing, wuxingStats, strengthAnalysis, patterns } = result
  
  const lines = [
    '═══════════════════════════════════════',
    '           八 字 排 盘 结 果',
    '═══════════════════════════════════════',
    '',
    `姓名：${birthInfo.name || '未填写'}`,
    `性别：${birthInfo.gender === 'male' ? '乾造（男）' : '坤造（女）'}`,
    `出生：${birthInfo.year}年${birthInfo.month}月${birthInfo.day}日 ${birthInfo.hour}时`,
    birthInfo.location ? `地点：${birthInfo.location}` : '',
    '',
    '───────────────────────────────────────',
    '                四柱八字',
    '───────────────────────────────────────',
    '',
    `        年柱      月柱      日柱      时柱`,
    `天干    ${bazi.year.gan}        ${bazi.month.gan}        ${bazi.day.gan}        ${bazi.hour.gan}`,
    `地支    ${bazi.year.zhi}        ${bazi.month.zhi}        ${bazi.day.zhi}        ${bazi.hour.zhi}`,
    '',
    '───────────────────────────────────────',
    '                五行分布',
    '───────────────────────────────────────',
    '',
    `木: ${wuxingStats['木']}  火: ${wuxingStats['火']}  土: ${wuxingStats['土']}  金: ${wuxingStats['金']}  水: ${wuxingStats['水']}`,
    '',
    `日主：${dayMaster}（${dayMasterWuxing}）`,
    `强弱：${strengthAnalysis.strength}`,
    `分析：${strengthAnalysis.description}`,
    ''
  ]
  
  if (patterns && patterns.length > 0) {
    lines.push('───────────────────────────────────────')
    lines.push('                格局分析')
    lines.push('───────────────────────────────────────')
    lines.push('')
    patterns.forEach(p => {
      lines.push(`【${p.name}】`)
      lines.push(p.description)
      lines.push('')
    })
  }
  
  lines.push('═══════════════════════════════════════')
  lines.push('        由八字排盘系统生成')
  lines.push('═══════════════════════════════════════')
  
  return lines.filter(l => l !== undefined).join('\n')
}

/**
 * 导出为文本文件
 * @param {Object} result - 八字计算结果
 * @param {string} filename - 文件名
 */
export function exportToText(result, filename = 'bazi-result') {
  const text = generateTextReport(result)
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = `${filename}.txt`
  link.click()
  URL.revokeObjectURL(link.href)
  
  logger.info('文本导出成功')
  return true
}

/**
 * 生成分享文本
 * @param {Object} result - 八字计算结果
 * @returns {string} 分享文本
 */
export function generateShareText(result) {
  const { bazi, birthInfo, dayMaster, dayMasterWuxing, strengthAnalysis } = result
  const fourPillars = `${bazi.year.gan}${bazi.year.zhi} ${bazi.month.gan}${bazi.month.zhi} ${bazi.day.gan}${bazi.day.zhi} ${bazi.hour.gan}${bazi.hour.zhi}`
  
  return `【八字排盘结果】
${birthInfo.name || '命主'}
四柱：${fourPillars}
日主：${dayMaster}（${dayMasterWuxing}）
${strengthAnalysis.strength}
——由八字排盘系统生成`
}

/**
 * 复制文本到剪贴板
 * @param {string} text - 要复制的文本
 * @returns {Promise<boolean>}
 */
export async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text)
    } else {
      // 降级方案
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
    }
    logger.info('复制到剪贴板成功')
    return true
  } catch (error) {
    logger.error('复制到剪贴板失败', { error: error.message })
    return false
  }
}

/**
 * 使用系统分享API分享
 * @param {Object} shareData - 分享数据
 * @returns {Promise<boolean>}
 */
export async function systemShare(shareData) {
  if (!navigator.share) {
    logger.warn('系统不支持 Web Share API')
    return false
  }
  
  try {
    await navigator.share(shareData)
    logger.info('系统分享成功')
    return true
  } catch (error) {
    if (error.name === 'AbortError') {
      logger.info('用户取消分享')
    } else {
      logger.error('系统分享失败', { error: error.message })
    }
    return false
  }
}

/**
 * 分享到社交平台
 * @param {string} platform - 平台标识 (weibo, qq, douban)
 * @param {Object} result - 八字计算结果
 * @param {string} url - 分享链接
 * @returns {boolean}
 */
export function shareToSocialPlatform(platform, result, url = window.location.href) {
  const config = SHARE_PLATFORMS[platform]
  if (!config) {
    logger.error('不支持的分享平台', { platform })
    return false
  }
  
  const text = generateShareText(result)
  const title = `${result.birthInfo.name || '命主'}的八字排盘结果`
  
  const shareUrl = config.urlTemplate
    .replace('{text}', encodeURIComponent(text))
    .replace('{title}', encodeURIComponent(title))
    .replace('{url}', encodeURIComponent(url))
  
  // 打开分享窗口
  const width = 600
  const height = 500
  const left = (window.innerWidth - width) / 2
  const top = (window.innerHeight - height) / 2
  
  window.open(
    shareUrl,
    `share_${platform}`,
    `width=${width},height=${height},left=${left},top=${top},toolbar=no,menubar=no,scrollbars=yes`
  )
  
  logger.info('打开社交平台分享', { platform })
  return true
}

/**
 * 获取可用的分享平台列表
 * @returns {Array} 平台列表
 */
export function getSharePlatforms() {
  return Object.entries(SHARE_PLATFORMS).map(([key, value]) => ({
    id: key,
    name: value.name,
    icon: value.icon
  }))
}

/**
 * 检测是否支持系统分享
 * @returns {boolean}
 */
export function isSystemShareSupported() {
  return typeof navigator.share === 'function'
}

/**
 * 综合分享功能
 * @param {Object} result - 八字计算结果
 * @param {Object} options - 分享选项
 * @returns {Promise<Object>} 分享结果
 */
export async function share(result, options = {}) {
  const { preferSystem = true, fallbackToCopy = true } = options
  const text = generateShareText(result)
  const title = `${result.birthInfo.name || '命主'}的八字排盘结果`
  const url = window.location.href
  
  // 优先使用系统分享
  if (preferSystem && isSystemShareSupported()) {
    const success = await systemShare({ title, text, url })
    if (success) {
      return { success: true, method: 'system' }
    }
  }
  
  // 降级到复制
  if (fallbackToCopy) {
    const success = await copyToClipboard(text)
    return { success, method: 'clipboard' }
  }
  
  return { success: false, method: null }
}
