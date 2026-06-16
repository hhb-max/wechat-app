const { api, storage } = require('../../utils/index.js')

Page({
  data: {
    messages: [],
    inputText: '',
    canSend: false,
    scrollTop: 0,
    quickQuestions: [
      '如何提高数学成绩？',
      '推荐学习方法',
      '如何做错题本？',
      '考试技巧',
      '时间管理',
      '学习计划制定'
    ],
    isLoading: false,
    theme: 'light'
  },

  onLoad() {
    this.setData({ theme: storage.getTheme() })
  },

  onInputChange(e) {
    const value = e.detail.value || ''
    this.setData({
      inputText: value,
      canSend: value.trim().length > 0
    })
  },

  sendMessage() {
    this.sendMessageWithText(this.data.inputText.trim())
  },

  sendQuickQuestion(e) {
    const question = e.currentTarget.dataset.question
    if (!question || this.data.isLoading) return
    this.sendMessageWithText(question)
  },

  sendMessageWithText(text) {
    if (!text || this.data.isLoading) return

    const userMsg = {
      id: Date.now(),
      type: 'user',
      content: text,
      timeText: this.formatTime(Date.now())
    }
    const pendingMessages = this.data.messages.concat(userMsg)

    this.setData({
      inputText: '',
      canSend: false,
      isLoading: true,
      messages: pendingMessages
    })
    this.scrollToBottom()

    api.getAIResponse(text).then(response => {
      const aiMsg = {
        id: Date.now() + 1,
        type: 'ai',
        content: response.reply || '暂无回复',
        timeText: this.formatTime(Date.now())
      }
      this.setData({
        isLoading: false,
        messages: pendingMessages.concat(aiMsg)
      })
      this.scrollToBottom()
    }).catch((err) => {
      const errMsg = typeof err === 'string'
        ? err
        : '无法连接 AI 服务，请确认后端已启动（端口 8080）。'
      const aiMsg = {
        id: Date.now() + 1,
        type: 'ai',
        content: errMsg,
        timeText: this.formatTime(Date.now()),
        isError: true
      }
      this.setData({
        isLoading: false,
        messages: pendingMessages.concat(aiMsg)
      })
      this.scrollToBottom()
    })
  },

  formatTime(timestamp) {
    const date = new Date(timestamp)
    const h = String(date.getHours()).padStart(2, '0')
    const m = String(date.getMinutes()).padStart(2, '0')
    return `${h}:${m}`
  },

  scrollToBottom() {
    setTimeout(() => {
      this.setData({ scrollTop: this.data.scrollTop + 9999 })
    }, 80)
  }
})
