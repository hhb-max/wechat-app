const { storage, api } = require('../../utils/index.js')

Page({
  data: {
    questions: [],
    currentIndex: 0,
    currentQuestion: null,
    progressPercent: 0,
    score: 0,
    selectedAnswer: null,
    showResult: false,
    correctCount: 0,
    wrongCount: 0,
    categories: [],
    categoryId: null,
    knowledgeId: null,
    theme: 'light'
  },

  onLoad(options) {
    this.setData({
      categoryId: options?.categoryId ? parseInt(options.categoryId, 10) : null,
      knowledgeId: options?.knowledgeId ? parseInt(options.knowledgeId, 10) : null,
      theme: storage.getTheme()
    })
    this.loadQuestions()
    this.loadCategories()
  },

  loadQuestions() {
    const { categoryId, knowledgeId } = this.data
    api.getRandomQuestions(10, categoryId, knowledgeId).then(questions => {
      this.setData({
        questions,
        currentIndex: 0,
        selectedAnswer: null,
        showResult: false,
        correctCount: 0,
        wrongCount: 0
      }, () => this.updateViewState())
    })
  },

  loadCategories() {
    api.getCategories().then(categories => {
      this.setData({ categories })
    })
  },

  updateViewState() {
    const { questions, currentIndex, correctCount, wrongCount } = this.data
    const currentQuestion = questions[currentIndex] || null
    const progressPercent = questions.length
      ? Math.round(((currentIndex + 1) / questions.length) * 100)
      : 0
    const total = correctCount + wrongCount
    const score = total > 0 ? Math.round((correctCount / total) * 100) : 0
    this.setData({ currentQuestion, progressPercent, score })
  },

  selectOption(e) {
    if (this.data.showResult) return

    const index = e.currentTarget.dataset.index
    const currentQuestion = this.data.questions[this.data.currentIndex]
    const isCorrect = index === currentQuestion.answer

    this.setData({
      selectedAnswer: index,
      showResult: true,
      correctCount: this.data.correctCount + (isCorrect ? 1 : 0),
      wrongCount: this.data.wrongCount + (isCorrect ? 0 : 1)
    }, () => this.updateViewState())

    storage.updateStudyStats(isCorrect)
    storage.addAnswerRecord({
      questionId: currentQuestion.id,
      categoryId: currentQuestion.categoryId,
      isCorrect,
      userAnswer: index,
      correctAnswer: currentQuestion.answer
    })

    if (!isCorrect) {
      storage.addWrongQuestion(currentQuestion)
    }
  },

  nextQuestion() {
    if (this.data.currentIndex < this.data.questions.length - 1) {
      this.setData({
        currentIndex: this.data.currentIndex + 1,
        selectedAnswer: null,
        showResult: false
      }, () => this.updateViewState())
    }
  },

  addToWrongBook() {
    storage.addWrongQuestion(this.data.currentQuestion)
    wx.showToast({
      title: '已加入错题本',
      icon: 'success'
    })
  },

  getOptionClass(index) {
    const { showResult, selectedAnswer, currentQuestion } = this.data

    if (!showResult) {
      return selectedAnswer === index ? 'selected' : ''
    }

    if (index === currentQuestion?.answer) {
      return 'correct'
    }

    if (selectedAnswer === index) {
      return 'wrong'
    }

    return ''
  },

  getLetter(index) {
    return String.fromCharCode(65 + index)
  },

  getCategoryName(categoryId) {
    const category = this.data.categories.find(c => c.id === categoryId)
    return category ? category.name : '未知'
  },

  goBack() {
    wx.navigateBack()
  },

  retry() {
    this.setData({
      currentIndex: 0,
      selectedAnswer: null,
      showResult: false,
      correctCount: 0,
      wrongCount: 0
    })
    this.loadQuestions()
  }
})
