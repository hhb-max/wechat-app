const BASE_URL = 'http://127.0.0.1:8080/api'

function answerLetterToIndex(letter) {
  const map = { A: 0, B: 1, C: 2, D: 3 }
  return map[String(letter || 'A').toUpperCase()] ?? 0
}

function transformQuestion(q) {
  if (!q) return q
  if (q.question && Array.isArray(q.options)) return q
  return {
    id: q.id,
    categoryId: q.categoryId,
    knowledgeId: q.knowledgeId,
    question: q.title || q.question || '',
    options: [q.optionA, q.optionB, q.optionC, q.optionD].filter(Boolean),
    answer: typeof q.answer === 'number' ? q.answer : answerLetterToIndex(q.correctAnswer),
    explanation: q.analysis || q.explanation || '',
    type: 'single',
    difficulty: q.difficulty || 'medium'
  }
}

function transformQuestions(list) {
  return (list || []).map(transformQuestion)
}

const api = {
  getCategories() {
    return new Promise((resolve) => {
      wx.request({
        url: `${BASE_URL}/categories`,
        method: 'GET',
        timeout: 10000,
        success: (res) => {
          if (res.data && res.data.success) {
            resolve(res.data.data)
          } else {
            resolve(getMockCategories())
          }
        },
        fail: () => resolve(getMockCategories())
      })
    })
  },

  getQuestionsByCategory(categoryId, knowledgeId = null) {
    return new Promise((resolve) => {
      let url = `${BASE_URL}/questions/category/${categoryId}`
      if (knowledgeId) {
        url += `?knowledgeId=${knowledgeId}`
      }
      wx.request({
        url,
        method: 'GET',
        timeout: 10000,
        success: (res) => {
          if (res.data && res.data.success) {
            resolve(transformQuestions(res.data.data))
          } else {
            resolve(getMockQuestions(categoryId, knowledgeId))
          }
        },
        fail: () => resolve(getMockQuestions(categoryId, knowledgeId))
      })
    })
  },

  getRandomQuestions(count = 10, categoryId = null, knowledgeId = null) {
    return new Promise((resolve) => {
      let url = `${BASE_URL}/questions/random?count=${count}`
      if (categoryId) url += `&categoryId=${categoryId}`
      if (knowledgeId) url += `&knowledgeId=${parseInt(knowledgeId, 10) || knowledgeId}`

      wx.request({
        url,
        method: 'GET',
        timeout: 10000,
        success: (res) => {
          if (res.data && res.data.success && res.data.data && res.data.data.length) {
            resolve(transformQuestions(res.data.data))
          } else {
            resolve(getMockRandomQuestions(count, categoryId, knowledgeId))
          }
        },
        fail: () => resolve(getMockRandomQuestions(count, categoryId, knowledgeId))
      })
    })
  },

  getKnowledgePoints(categoryId) {
    return new Promise((resolve) => {
      wx.request({
        url: `${BASE_URL}/knowledge/category/${categoryId}`,
        method: 'GET',
        timeout: 10000,
        success: (res) => {
          if (res.data && res.data.success) {
            resolve(res.data.data)
          } else {
            resolve(getMockKnowledgePoints(categoryId))
          }
        },
        fail: () => resolve(getMockKnowledgePoints(categoryId))
      })
    })
  },

  getAIResponse(prompt) {
    return new Promise((resolve, reject) => {
      wx.request({
        url: `${BASE_URL}/ai/chat`,
        method: 'POST',
        header: { 'Content-Type': 'application/json' },
        data: { prompt },
        timeout: 120000,
        success: (res) => {
          if (res.statusCode === 200 && res.data && res.data.success && res.data.data && res.data.data.reply) {
            resolve(res.data.data)
            return
          }
          const msg = res.data?.message || res.data?.data?.error || 'AI 服务返回异常'
          reject(msg)
        },
        fail: (err) => {
          const msg = err.errMsg || ''
          if (msg.indexOf('timeout') >= 0) {
            reject('AI 响应超时，请稍后重试')
          } else if (msg.indexOf('fail') >= 0) {
            reject('无法连接后端服务，请确认 Spring Boot 已启动（127.0.0.1:8080）')
          } else {
            reject(msg || '网络请求失败')
          }
        }
      })
    })
  }
}

function getMockCategories() {
  return [
    { id: 1, name: '数学', icon: '📐', questionCount: 120, description: '代数、几何、概率统计' },
    { id: 2, name: '英语', icon: '🔤', questionCount: 150, description: '词汇、语法、阅读理解' },
    { id: 3, name: '物理', icon: '⚛️', questionCount: 100, description: '力学、电学、光学' },
    { id: 4, name: '化学', icon: '🧪', questionCount: 80, description: '无机、有机、化学反应' },
    { id: 5, name: '生物', icon: '🧬', questionCount: 90, description: '细胞、遗传、生态' },
    { id: 6, name: '历史', icon: '📜', questionCount: 70, description: '中国史、世界史' },
    { id: 7, name: '地理', icon: '🌍', questionCount: 85, description: '自然地理、人文地理' },
    { id: 8, name: '政治', icon: '📚', questionCount: 65, description: '哲学、政治学、经济学' }
  ]
}

function getMockKnowledgePoints(categoryId) {
  const knowledgeMap = {
    1: ['函数', '三角函数', '数列', '概率统计', '立体几何', '解析几何'],
    2: ['词汇辨析', '语法填空', '阅读理解', '完形填空', '翻译写作', '听力理解'],
    3: ['力学', '电磁学', '热学', '光学', '原子物理', '波动'],
    4: ['无机化学', '有机化学', '化学反应原理', '化学实验', '元素周期律', '溶液'],
    5: ['细胞生物学', '遗传学', '生态学', '分子生物学', '生物进化', '生命活动调节'],
    6: ['中国古代史', '中国近现代史', '世界古代史', '世界近现代史', '文化史', '经济史'],
    7: ['自然地理', '人文地理', '区域地理', '地理信息技术', '环境保护', '城市规划'],
    8: ['哲学基础', '政治常识', '经济常识', '文化生活', '国际关系', '法律基础']
  }
  return (knowledgeMap[categoryId] || []).map((name, index) => ({
    id: categoryId * 10 + index + 1,
    name,
    categoryId
  }))
}

function getMockQuestions(categoryId, knowledgeId) {
  const questionTemplates = [
    {
      question: '已知函数 f(x) = x² - 2x + 1，则 f(2) 的值为？',
      options: ['0', '1', '2', '3'],
      answer: 1,
      explanation: '将 x = 2 代入函数：f(2) = 4 - 4 + 1 = 1'
    },
    {
      question: '下列选项中，属于奇函数的是？',
      options: ['f(x) = x²', 'f(x) = x³', 'f(x) = x + 1', 'f(x) = |x|'],
      answer: 1,
      explanation: '奇函数满足 f(-x) = -f(x)，x³ 满足这个条件'
    },
    {
      question: '等差数列 2, 5, 8, 11,... 的第 10 项是？',
      options: ['26', '29', '32', '35'],
      answer: 1,
      explanation: '公差 d = 3，第 10 项 = 29'
    },
    {
      question: '若 log₂(x) = 3，则 x 的值为？',
      options: ['6', '8', '9', '12'],
      answer: 1,
      explanation: 'log₂(x) = 3 表示 2³ = x = 8'
    },
    {
      question: '圆 x² + y² = 4 的半径是？',
      options: ['1', '2', '4', '16'],
      answer: 1,
      explanation: '半径 r = 2'
    }
  ]

  return questionTemplates.map((q, index) => ({
    id: `${categoryId}-${knowledgeId || 'all'}-${index + 1}`,
    categoryId,
    knowledgeId: knowledgeId || 'all',
    ...q,
    type: 'single'
  }))
}

function getMockRandomQuestions(count, categoryId, knowledgeId) {
  const templates = getMockQuestions(categoryId || 1, knowledgeId)
  const questions = []
  for (let i = 0; i < count; i++) {
    questions.push({ ...templates[i % templates.length], id: `random-${Date.now()}-${i}` })
  }
  return questions
}

module.exports = api
