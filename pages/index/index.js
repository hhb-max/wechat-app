const app = getApp()
const { storage, api } = require('../../utils/index.js')

Page({
  data: {
    userInfo: null,
    userLevel: 1,
    theme: 'light',
    stats: {
      totalQuestions: 0,
      correctCount: 0,
      wrongCount: 0,
      studyDays: 0
    },
    accuracy: 0,
    recentRecords: [],
    todayProgress: 0,
    dailyTarget: 20,
    dailyTips: '坚持每天学习，进步看得见！',
    categories: []
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    this.loadUserInfo()
    this.loadStats()
    this.loadRecentRecords()
    this.loadCategories()
    this.loadTodayProgress()
  },

  loadUserInfo() {
    const userInfo = storage.getUserInfo()
    const theme = storage.getTheme()
    
    this.setData({
      userInfo,
      theme,
      userLevel: this.calculateLevel()
    })

    if (theme === 'dark') {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#1E1B4B'
      })
    } else {
      wx.setNavigationBarColor({
        frontColor: '#ffffff',
        backgroundColor: '#6366F1'
      })
    }
  },

  loadStats() {
    const stats = storage.getStudyStats()
    const accuracy = stats.totalQuestions > 0 
      ? Math.round((stats.correctCount / stats.totalQuestions) * 100) 
      : 0
    
    this.setData({
      stats,
      accuracy
    })
  },

  loadRecentRecords() {
    const records = storage.getAnswerRecords()
    this.setData({
      recentRecords: records.slice(0, 5)
    })
  },

  loadCategories() {
    api.getCategories().then(categories => {
      this.setData({ categories })
    })
  },

  loadTodayProgress() {
    const today = new Date().toDateString()
    const records = storage.getAnswerRecords()
    const todayRecords = records.filter(r => {
      const recordDate = new Date(r.time).toDateString()
      return recordDate === today
    })
    this.setData({
      todayProgress: todayRecords.length,
      dailyProgressPercent: Math.min((todayRecords.length / this.data.dailyTarget) * 100, 100)
    })
    
    this.updateDailyTips(todayRecords.length)
  },

  updateDailyTips(progress) {
    const target = this.data.dailyTarget
    let tips = ''
    
    if (progress >= target) {
      tips = '🎉 今日目标已完成！继续保持！'
    } else if (progress >= target * 0.8) {
      tips = '💪 差一点就完成目标了，加油！'
    } else if (progress >= target * 0.5) {
      tips = '📚 已经完成一半了，继续努力！'
    } else if (progress > 0) {
      tips = '🌱 开始学习了，坚持就是胜利！'
    } else {
      tips = '🎯 今日学习还未开始，快来刷题吧！'
    }
    
    this.setData({ dailyTips: tips })
  },

  calculateLevel() {
    const stats = storage.getStudyStats()
    const total = stats.totalQuestions
    if (total >= 500) return 10
    if (total >= 400) return 9
    if (total >= 300) return 8
    if (total >= 200) return 7
    if (total >= 150) return 6
    if (total >= 100) return 5
    if (total >= 50) return 4
    if (total >= 20) return 3
    if (total >= 10) return 2
    return 1
  },

  toggleTheme() {
    const newTheme = this.data.theme === 'light' ? 'dark' : 'light'
    storage.setTheme(newTheme)
    app.setTheme(newTheme)
    
    this.setData({ theme: newTheme })
    
    wx.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: newTheme === 'dark' ? '#1E1B4B' : '#6366F1'
    })

    wx.showToast({
      title: newTheme === 'dark' ? '已切换深色模式' : '已切换浅色模式',
      icon: 'none'
    })
  },

  getCategoryName(categoryId) {
    const category = this.data.categories.find(c => c.id === categoryId)
    return category ? category.name : '未知'
  },

  formatTime(timestamp) {
    const date = new Date(timestamp)
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    
    if (diff < 60000) {
      return '刚刚'
    } else if (diff < 3600000) {
      return `${Math.floor(diff / 60000)}分钟前`
    } else if (diff < 86400000) {
      return `${Math.floor(diff / 3600000)}小时前`
    } else {
      return `${date.getMonth() + 1}/${date.getDate()}`
    }
  },

  goToMine() {
    wx.navigateTo({
      url: '/pages/mine/index'
    })
  },

  goToRandomPractice() {
    wx.navigateTo({
      url: '/pages/randomPractice/index'
    })
  },

  goToCategory() {
    wx.navigateTo({
      url: '/pages/category/index'
    })
  },

  goToWrongBook() {
    wx.navigateTo({
      url: '/pages/wrongBook/index'
    })
  },

  goToStatistics() {
    wx.navigateTo({
      url: '/pages/statistics/index'
    })
  },

  goToAI() {
    wx.navigateTo({
      url: '/pages/aiChat/index'
    })
  },

  onPullDownRefresh() {
    this.loadData()
    wx.stopPullDownRefresh()
  }
})