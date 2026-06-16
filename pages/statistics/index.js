const { storage, api } = require('../../utils/index.js')

const BAR_MAX_RPX = 180

function pad2(n) {
  return String(n).padStart(2, '0')
}

function formatTime(timestamp) {
  const date = new Date(timestamp)
  return `${date.getMonth() + 1}/${date.getDate()} ${pad2(date.getHours())}:${pad2(date.getMinutes())}`
}

function aggregateFromRecords(records) {
  const dailyMap = {}
  const monthlyMap = {}

  ;(records || []).forEach(record => {
    if (!record || !record.time) return
    const date = new Date(record.time)
    if (Number.isNaN(date.getTime())) return

    date.setHours(0, 0, 0, 0)
    const dayKey = date.toDateString()
    if (!dailyMap[dayKey]) {
      dailyMap[dayKey] = { date: dayKey, total: 0, correct: 0 }
    }
    dailyMap[dayKey].total++
    if (record.isCorrect) dailyMap[dayKey].correct++

    const monthKey = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`
    if (!monthlyMap[monthKey]) {
      monthlyMap[monthKey] = { month: monthKey, total: 0, correct: 0 }
    }
    monthlyMap[monthKey].total++
    if (record.isCorrect) monthlyMap[monthKey].correct++
  })

  return {
    daily: Object.values(dailyMap),
    monthly: Object.values(monthlyMap)
  }
}

function buildWeeklyChart(dailyData) {
  const weekdays = ['日', '一', '二', '三', '四', '五', '六']
  const chart = []

  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    date.setHours(0, 0, 0, 0)
    const dayKey = date.toDateString()
    const existing = dailyData.find(d => d.date === dayKey)
    const total = existing ? existing.total : 0
    const correct = existing ? existing.correct : 0

    chart.push({
      date: dayKey,
      dayLabel: i === 0 ? '今天' : `周${weekdays[date.getDay()]}`,
      total,
      correct
    })
  }

  const maxTotal = Math.max(...chart.map(d => d.total), 1)
  return chart.map(item => {
    const barTotalRpx = item.total > 0
      ? Math.max(12, Math.round((item.total / maxTotal) * BAR_MAX_RPX))
      : 0
    const barCorrectRpx = item.total > 0
      ? Math.max(8, Math.round((item.correct / maxTotal) * BAR_MAX_RPX))
      : 0

    return {
      ...item,
      barBgStyle: barTotalRpx > 0 ? `height:${barTotalRpx}rpx;` : 'height:0;',
      barCorrectStyle: barCorrectRpx > 0 ? `height:${barCorrectRpx}rpx;` : 'height:0;'
    }
  })
}

function buildMonthlyChart(monthlyData) {
  const chart = []

  for (let i = 5; i >= 0; i--) {
    const date = new Date()
    date.setDate(1)
    date.setMonth(date.getMonth() - i)
    const monthKey = `${date.getFullYear()}-${pad2(date.getMonth() + 1)}`
    const existing = monthlyData.find(d => d.month === monthKey)
    const total = existing ? existing.total : 0
    const correct = existing ? existing.correct : 0

    chart.push({
      month: monthKey,
      monthLabel: `${date.getMonth() + 1}月`,
      total,
      correct,
      accuracy: total > 0 ? Math.round((correct / total) * 100) : 0
    })
  }

  const maxTotal = Math.max(...chart.map(d => d.total), 1)
  return chart.map(item => {
    const barWidth = item.total > 0 ? Math.round((item.total / maxTotal) * 100) : 0
    const correctWidth = item.total > 0 ? Math.round((item.correct / maxTotal) * 100) : 0

    return {
      ...item,
      barBgStyle: barWidth > 0 ? `width:${barWidth}%;` : 'width:0;',
      barCorrectStyle: correctWidth > 0 ? `width:${correctWidth}%;` : 'width:0;'
    }
  })
}

function buildCategoryMap(categories) {
  const map = {}
  ;(categories || []).forEach(category => {
    map[category.id] = category.name
    map[String(category.id)] = category.name
  })
  return map
}

Page({
  data: {
    stats: {
      totalQuestions: 0,
      correctCount: 0,
      wrongCount: 0,
      studyDays: 0
    },
    weeklyChart: [],
    monthlyChart: [],
    recentRecords: [],
    accuracy: 0,
    accuracyBarStyle: 'width:0%;',
    theme: 'light',
    hasRecords: false
  },

  onLoad() {
    this.setData({ theme: storage.getTheme() })
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    let stats = storage.getStudyStats()
    const records = storage.getAnswerRecords()

    if (records.length > 0 && stats.totalQuestions === 0) {
      stats = {
        ...stats,
        totalQuestions: records.length,
        correctCount: records.filter(r => r.isCorrect).length,
        wrongCount: records.filter(r => !r.isCorrect).length
      }
    }

    const { daily, monthly } = aggregateFromRecords(records)

    const accuracy = stats.totalQuestions > 0
      ? Math.round((stats.correctCount / stats.totalQuestions) * 100)
      : 0

    api.getCategories().then(categories => {
      this.applyPageData(stats, records, daily, monthly, accuracy, buildCategoryMap(categories))
    }).catch(() => {
      this.applyPageData(stats, records, daily, monthly, accuracy, {})
    })
  },

  applyPageData(stats, records, daily, monthly, accuracy, categoryMap) {
    const recentRecords = records.slice(0, 10).map((item, index) => ({
      ...item,
      recordKey: `${item.time || index}-${index}`,
      categoryName: categoryMap[item.categoryId] || categoryMap[String(item.categoryId)] || '未知分类',
      timeText: formatTime(item.time)
    }))

    this.setData({
      stats,
      accuracy,
      accuracyBarStyle: `width:${accuracy}%;`,
      weeklyChart: buildWeeklyChart(daily),
      monthlyChart: buildMonthlyChart(monthly),
      recentRecords,
      hasRecords: records.length > 0
    })
  },

  onPullDownRefresh() {
    this.loadData()
    setTimeout(() => wx.stopPullDownRefresh(), 300)
  }
})
