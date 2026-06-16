const WRONG_QUESTIONS_KEY = 'wrongQuestions'
const STUDY_STATS_KEY = 'studyStats'
const ANSWER_RECORDS_KEY = 'answerRecords'
const USER_INFO_KEY = 'userInfo'
const THEME_KEY = 'theme'
const CATEGORY_KEY = 'currentCategory'
const KNOWLEDGE_KEY = 'currentKnowledge'

const storage = {
  getWrongQuestions() {
    try {
      const data = wx.getStorageSync(WRONG_QUESTIONS_KEY)
      return this.parseStorageData(data, [])
    } catch (e) {
      return []
    }
  },

  setWrongQuestions(questions) {
    try {
      wx.setStorageSync(WRONG_QUESTIONS_KEY, JSON.stringify(questions))
      return true
    } catch (e) {
      return false
    }
  },

  addWrongQuestion(question) {
    const questions = this.getWrongQuestions()
    const exists = questions.some(q => q.id === question.id)
    if (!exists) {
      questions.push({
        ...question,
        addedTime: Date.now()
      })
      this.setWrongQuestions(questions)
    }
    return !exists
  },

  removeWrongQuestion(questionId) {
    const questions = this.getWrongQuestions().filter(q => q.id !== questionId)
    this.setWrongQuestions(questions)
  },

  isWrongQuestion(questionId) {
    const questions = this.getWrongQuestions()
    return questions.some(q => q.id === questionId)
  },

  parseStorageData(data, fallback) {
    if (!data) return fallback
    if (typeof data === 'string') {
      try {
        return JSON.parse(data)
      } catch (e) {
        return fallback
      }
    }
    return data
  },

  getStudyStats() {
    const fallback = {
      totalQuestions: 0,
      correctCount: 0,
      wrongCount: 0,
      studyDays: 0,
      lastStudyDate: '',
      weeklyData: [],
      monthlyData: []
    }
    try {
      const data = wx.getStorageSync(STUDY_STATS_KEY)
      return this.parseStorageData(data, fallback)
    } catch (e) {
      return fallback
    }
  },

  setStudyStats(stats) {
    try {
      wx.setStorageSync(STUDY_STATS_KEY, JSON.stringify(stats))
      return true
    } catch (e) {
      return false
    }
  },

  updateStudyStats(isCorrect) {
    const stats = this.getStudyStats()
    stats.totalQuestions++
    
    if (isCorrect) {
      stats.correctCount++
    } else {
      stats.wrongCount++
    }

    const today = new Date().toDateString()
    if (stats.lastStudyDate !== today) {
      stats.studyDays++
      stats.lastStudyDate = today
    }

    this.updateWeeklyData(stats, isCorrect)
    this.updateMonthlyData(stats, isCorrect)
    
    this.setStudyStats(stats)
    return stats
  },

  updateWeeklyData(stats, isCorrect) {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const dayKey = today.toDateString()

    let weeklyData = stats.weeklyData || []
    const existingIndex = weeklyData.findIndex(d => d.date === dayKey)

    if (existingIndex >= 0) {
      weeklyData[existingIndex].total++
      if (isCorrect) weeklyData[existingIndex].correct++
    } else {
      weeklyData.push({
        date: dayKey,
        total: 1,
        correct: isCorrect ? 1 : 0
      })
    }

    weeklyData.sort((a, b) => new Date(a.date) - new Date(b.date))
    if (weeklyData.length > 7) {
      weeklyData = weeklyData.slice(-7)
    }

    stats.weeklyData = weeklyData
  },

  updateMonthlyData(stats, isCorrect) {
    const today = new Date()
    const monthKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}`
    
    let monthlyData = stats.monthlyData || []
    const existingIndex = monthlyData.findIndex(d => d.month === monthKey)
    
    if (existingIndex >= 0) {
      monthlyData[existingIndex].total++
      if (isCorrect) monthlyData[existingIndex].correct++
    } else {
      monthlyData.push({
        month: monthKey,
        total: 1,
        correct: isCorrect ? 1 : 0
      })
    }
    
    if (monthlyData.length > 6) {
      monthlyData = monthlyData.slice(-6)
    }
    
    stats.monthlyData = monthlyData
  },

  getAnswerRecords() {
    try {
      const data = wx.getStorageSync(ANSWER_RECORDS_KEY)
      return this.parseStorageData(data, [])
    } catch (e) {
      return []
    }
  },

  setAnswerRecords(records) {
    try {
      wx.setStorageSync(ANSWER_RECORDS_KEY, JSON.stringify(records))
      return true
    } catch (e) {
      return false
    }
  },

  addAnswerRecord(record) {
    const records = this.getAnswerRecords()
    records.unshift({
      ...record,
      time: Date.now()
    })
    if (records.length > 100) {
      records.pop()
    }
    this.setAnswerRecords(records)
  },

  getUserInfo() {
    try {
      const data = wx.getStorageSync(USER_INFO_KEY)
      return data ? JSON.parse(data) : null
    } catch (e) {
      return null
    }
  },

  setUserInfo(userInfo) {
    try {
      wx.setStorageSync(USER_INFO_KEY, JSON.stringify(userInfo))
      return true
    } catch (e) {
      return false
    }
  },

  getTheme() {
    try {
      return wx.getStorageSync(THEME_KEY) || 'light'
    } catch (e) {
      return 'light'
    }
  },

  setTheme(theme) {
    try {
      wx.setStorageSync(THEME_KEY, theme)
      return true
    } catch (e) {
      return false
    }
  },

  getCurrentCategory() {
    try {
      const data = wx.getStorageSync(CATEGORY_KEY)
      return data ? JSON.parse(data) : null
    } catch (e) {
      return null
    }
  },

  setCurrentCategory(category) {
    try {
      wx.setStorageSync(CATEGORY_KEY, JSON.stringify(category))
      return true
    } catch (e) {
      return false
    }
  },

  getCurrentKnowledge() {
    try {
      const data = wx.getStorageSync(KNOWLEDGE_KEY)
      return data ? JSON.parse(data) : null
    } catch (e) {
      return null
    }
  },

  setCurrentKnowledge(knowledge) {
    try {
      wx.setStorageSync(KNOWLEDGE_KEY, JSON.stringify(knowledge))
      return true
    } catch (e) {
      return false
    }
  },

  clearAll() {
    try {
      wx.clearStorageSync()
      return true
    } catch (e) {
      return false
    }
  }
}

module.exports = storage