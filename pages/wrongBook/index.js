const { storage, api } = require('../../utils/index.js')

Page({
  data: {
    wrongQuestions: [],
    filteredQuestions: [],
    reviewedCount: 0,
    unreviewedCount: 0,
    filter: 'all',
    categories: [],
    theme: 'light'
  },

  onLoad() {
    this.loadData()
    this.setData({
      theme: storage.getTheme()
    })
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    this.loadWrongQuestions()
    this.loadCategories()
  },

  loadWrongQuestions() {
    const questions = storage.getWrongQuestions()
    this.setData({ wrongQuestions: questions }, () => this.updateFiltered())
  },

  loadCategories() {
    api.getCategories().then(categories => {
      this.setData({ categories })
    })
  },

  updateFiltered() {
    const { wrongQuestions, filter } = this.data
    let filteredQuestions = wrongQuestions

    if (filter === 'unreviewed') {
      filteredQuestions = wrongQuestions.filter(q => !q.reviewed)
    } else if (filter === 'reviewed') {
      filteredQuestions = wrongQuestions.filter(q => q.reviewed)
    }

    this.setData({
      filteredQuestions,
      reviewedCount: wrongQuestions.filter(q => q.reviewed).length,
      unreviewedCount: wrongQuestions.filter(q => !q.reviewed).length
    })
  },

  setFilter(e) {
    const filter = e.currentTarget.dataset.filter
    this.setData({ filter }, () => this.updateFiltered())
  },

  getCategoryName(categoryId) {
    const category = this.data.categories.find(c => c.id === categoryId)
    return category ? category.name : '未知'
  },

  formatTime(timestamp) {
    if (!timestamp) return '未知'
    const date = new Date(timestamp)
    return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
  },

  toggleReview(e) {
    const questionId = e.currentTarget.dataset.id
    const questions = this.data.wrongQuestions.map(q => {
      if (q.id === questionId) {
        return { ...q, reviewed: !q.reviewed }
      }
      return q
    })
    storage.setWrongQuestions(questions)
    this.setData({ wrongQuestions: questions }, () => this.updateFiltered())
  },

  removeQuestion(e) {
    const questionId = e.currentTarget.dataset.id

    wx.showModal({
      title: '确认删除',
      content: '确定要删除这道错题吗？',
      success: (res) => {
        if (res.confirm) {
          storage.removeWrongQuestion(questionId)
          this.loadWrongQuestions()
          wx.showToast({
            title: '删除成功',
            icon: 'success'
          })
        }
      }
    })
  },

  clearAll() {
    wx.showModal({
      title: '确认清空',
      content: '确定要清空所有错题吗？此操作不可恢复。',
      success: (res) => {
        if (res.confirm) {
          storage.setWrongQuestions([])
          this.loadWrongQuestions()
          wx.showToast({
            title: '清空成功',
            icon: 'success'
          })
        }
      }
    })
  },

  viewQuestion(e) {
    const question = e.currentTarget.dataset.question
    wx.showModal({
      title: '题目详情',
      content: `${question.question}\n\n选项：${question.options.join('、')}\n\n答案：${String.fromCharCode(65 + question.answer)}\n\n解析：${question.explanation}`,
      showCancel: false
    })
  },

  startReview() {
    const unreviewed = this.data.wrongQuestions.filter(q => !q.reviewed)
    if (unreviewed.length === 0) {
      wx.showToast({
        title: '没有待复习的错题',
        icon: 'none'
      })
      return
    }

    wx.navigateTo({
      url: '/pages/randomPractice/index?mode=review'
    })
  },

  goToPractice() {
    wx.navigateTo({
      url: '/pages/randomPractice/index'
    })
  }
})
