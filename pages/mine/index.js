const app = getApp()
const { storage } = require('../../utils/index.js')

Page({
  data: {
    userInfo: null,
    userLevel: 1,
    levelName: '新手',
    stats: {
      totalQuestions: 0,
      correctCount: 0,
      wrongCount: 0,
      studyDays: 0
    },
    accuracy: 0,
    wrongCount: 0,
    theme: 'light'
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
    this.loadWrongCount()
    this.setData({
      theme: storage.getTheme()
    })
  },

  loadUserInfo() {
    const userInfo = storage.getUserInfo()
    this.setData({ userInfo })
  },

  loadStats() {
    const stats = storage.getStudyStats()
    const accuracy = stats.totalQuestions > 0 
      ? Math.round((stats.correctCount / stats.totalQuestions) * 100) 
      : 0
    
    const level = this.calculateLevel(stats.totalQuestions)
    
    this.setData({ 
      stats, 
      accuracy,
      userLevel: level.level,
      levelName: level.name
    })
  },

  loadWrongCount() {
    const wrongQuestions = storage.getWrongQuestions()
    this.setData({ wrongCount: wrongQuestions.length })
  },

  calculateLevel(total) {
    if (total >= 500) return { level: 10, name: '学霸' }
    if (total >= 400) return { level: 9, name: '学神' }
    if (total >= 300) return { level: 8, name: '尖子生' }
    if (total >= 200) return { level: 7, name: '优等生' }
    if (total >= 150) return { level: 6, name: '进步生' }
    if (total >= 100) return { level: 5, name: '勤奋生' }
    if (total >= 50) return { level: 4, name: '努力生' }
    if (total >= 20) return { level: 3, name: '积极生' }
    if (total >= 10) return { level: 2, name: '初学者' }
    return { level: 1, name: '新手' }
  },

  chooseAvatar() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        const userInfo = res.userInfo
        storage.setUserInfo(userInfo)
        this.setData({ userInfo })
      },
      fail: () => {
        wx.showToast({
          title: '登录失败',
          icon: 'none'
        })
      }
    })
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

  goToWrongBook() {
    wx.navigateTo({ url: '/pages/wrongBook/index' })
  },

  goToStatistics() {
    wx.navigateTo({ url: '/pages/statistics/index' })
  },

  goToCategory() {
    wx.navigateTo({ url: '/pages/category/index' })
  },

  goToAI() {
    wx.navigateTo({ url: '/pages/aiChat/index' })
  },

  clearCache() {
    wx.showModal({
      title: '确认清除',
      content: '确定要清除所有数据吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          storage.clearAll()
          this.loadData()
          wx.showToast({
            title: '清除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  showAbout() {
    wx.showModal({
      title: '关于刷题学习',
      content: '版本：1.0.0\n\n一款面向学生的刷题学习应用，帮助你高效学习、查漏补缺。\n\n功能特色：\n• 题库分类\n• 随机刷题\n• 错题收藏\n• 成绩统计\n• 智能客服',
      showCancel: false
    })
  }
})