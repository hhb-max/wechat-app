const { storage, api } = require('../../utils/index.js')

Page({
  data: {
    categories: [],
    filteredCategories: [],
    knowledgePoints: [],
    searchText: '',
    selectedCategory: null,
    selectedKnowledge: null,
    theme: 'light'
  },

  onLoad() {
    this.loadCategories()
    this.setData({
      theme: storage.getTheme()
    })
  },

  loadCategories() {
    api.getCategories().then(categories => {
      this.setData({ categories }, () => this.updateFilteredCategories())
    })
  },

  updateFilteredCategories() {
    let result = this.data.categories

    if (this.data.searchText) {
      const keyword = this.data.searchText.toLowerCase()
      result = result.filter(c =>
        c.name.toLowerCase().includes(keyword) ||
        (c.description || '').toLowerCase().includes(keyword)
      )
    }

    if (this.data.selectedCategory) {
      result = result.filter(c => c.id === this.data.selectedCategory)
    }

    this.setData({ filteredCategories: result })
  },

  onSearchInput(e) {
    this.setData({
      searchText: e.detail.value
    }, () => this.updateFilteredCategories())
  },

  selectCategory(e) {
    const categoryId = e.currentTarget.dataset.id
    const selectedCategory = this.data.selectedCategory === categoryId ? null : categoryId

    this.setData({
      selectedCategory,
      selectedKnowledge: null,
      knowledgePoints: []
    }, () => this.updateFilteredCategories())

    if (selectedCategory) {
      this.loadKnowledgePoints(selectedCategory)
    }
  },

  loadKnowledgePoints(categoryId) {
    api.getKnowledgePoints(categoryId).then(points => {
      this.setData({ knowledgePoints: points })
    })
  },

  selectKnowledge(e) {
    const knowledgeId = e.currentTarget.dataset.id
    const selectedKnowledge = this.data.selectedKnowledge === knowledgeId ? null : knowledgeId

    this.setData({ selectedKnowledge })
  },

  clearKnowledge() {
    this.setData({ selectedKnowledge: null })
  },

  goToPractice(e) {
    const categoryId = e.currentTarget.dataset.category
    const knowledgeId = this.data.selectedKnowledge

    let url = `/pages/randomPractice/index?categoryId=${categoryId}`
    if (knowledgeId) {
      url += `&knowledgeId=${knowledgeId}`
    }

    wx.navigateTo({ url })
  }
})
