App({
  onLaunch() {
    this.initTheme()
  },

  initTheme() {
    const theme = wx.getStorageSync('theme') || 'light'
    this.globalData.theme = theme
    wx.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: theme === 'dark' ? '#1E1B4B' : '#6366F1'
    })
  },

  globalData: {
    theme: 'light'
  },

  setTheme(theme) {
    this.globalData.theme = theme
    wx.setStorageSync('theme', theme)
    wx.setNavigationBarColor({
      frontColor: '#ffffff',
      backgroundColor: theme === 'dark' ? '#1E1B4B' : '#6366F1'
    })
  }
})
