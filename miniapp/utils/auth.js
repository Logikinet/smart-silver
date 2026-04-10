const ACCESS_TOKEN_KEY = 'silver_access_token'
const REFRESH_TOKEN_KEY = 'silver_refresh_token'
const PROFILE_KEY = 'silver_profile'

/**
 * 保存 accessToken
 * @param {string} token
 */
function setAccessToken(token) {
  wx.setStorageSync(ACCESS_TOKEN_KEY, token || '')
}

/**
 * 获取 accessToken
 * @returns {string}
 */
function getAccessToken() {
  return wx.getStorageSync(ACCESS_TOKEN_KEY) || ''
}

/**
 * 保存 refreshToken
 * @param {string} token
 */
function setRefreshToken(token) {
  wx.setStorageSync(REFRESH_TOKEN_KEY, token || '')
}

/**
 * 获取 refreshToken
 * @returns {string}
 */
function getRefreshToken() {
  return wx.getStorageSync(REFRESH_TOKEN_KEY) || ''
}

/**
 * 保存用户信息
 * @param {Object} profile
 */
function setProfile(profile) {
  wx.setStorageSync(PROFILE_KEY, profile || null)
}

/**
 * 获取用户信息
 * @returns {Object|null}
 */
function getProfile() {
  return wx.getStorageSync(PROFILE_KEY) || null
}

/**
 * 是否已登录
 * @returns {boolean}
 */
function isLogin() {
  return !!getAccessToken()
}

/**
 * 清理登录态
 */
function clearAuth() {
  wx.removeStorageSync(ACCESS_TOKEN_KEY)
  wx.removeStorageSync(REFRESH_TOKEN_KEY)
  wx.removeStorageSync(PROFILE_KEY)
}

/**
 * 跳转到登录页
 */
function goLogin() {
  const pages = getCurrentPages()
  const current = pages && pages.length ? pages[pages.length - 1] : null
  const currentRoute = current ? `/${current.route}` : ''

  if (currentRoute === '/pages/login/index') {
    return
  }

  wx.navigateTo({
    url: '/pages/login/index'
  })
}

module.exports = {
  setAccessToken,
  getAccessToken,
  setRefreshToken,
  getRefreshToken,
  setProfile,
  getProfile,
  isLogin,
  clearAuth,
  goLogin
}

