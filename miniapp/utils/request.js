const auth = require('./auth')

/**
 * 你本地后端地址
 *
 * 使用说明：
 * 1. 真机或微信开发者工具联调时，需要改成你本机可访问地址
 * 2. 如果后端在本机 48080 端口，可改成 http://127.0.0.1:48080
 * 3. 微信开发者工具里要勾选“不校验合法域名”
 */
const BASE_URL = 'http://127.0.0.1:48080'
const TENANT_ID = '1'

/**
 * 是否正在处理 401，避免重复跳转
 */
let handling401 = false

/**
 * 统一请求方法
 * @param {Object} options
 * @returns {Promise<any>}
 */
function request(options) {
  return new Promise((resolve, reject) => {
    const token = auth.getAccessToken()
    const header = Object.assign({}, options.header || {})
    header['tenant-id'] = header['tenant-id'] || TENANT_ID

    if (token) {
      header['Authorization'] = 'Bearer ' + token
    }

    wx.request({
      url: BASE_URL + options.url,
      method: options.method || 'GET',
      data: options.data || {},
      timeout: options.timeout || 15000,
      header,
      success(res) {
        const result = res.data

        // HTTP 层异常
        if (res.statusCode === 401) {
          handleUnauthorized()
          reject(result)
          return
        }

        if (res.statusCode < 200 || res.statusCode >= 300) {
          wx.showToast({
            title: '网络请求失败',
            icon: 'none'
          })
          reject(result)
          return
        }

        // 若依 CommonResult 结构：{ code, data, msg }
        if (result && typeof result.code !== 'undefined') {
          if (result.code === 0) {
            resolve(result.data)
            return
          }

          if (result.code === 401) {
            handleUnauthorized()
            reject(result)
            return
          }

          wx.showToast({
            title: result.msg || '请求失败',
            icon: 'none'
          })
          reject(result)
          return
        }

        // 兼容非 CommonResult 返回
        resolve(result)
      },
      fail(error) {
        console.error('请求失败', error)
        wx.showToast({
          title: '服务器连接失败',
          icon: 'none'
        })
        reject(error)
      }
    })
  })
}

/**
 * 统一处理未登录/登录失效
 */
function handleUnauthorized() {
  if (handling401) return
  handling401 = true

  auth.clearAuth()

  wx.showToast({
    title: '登录已失效，请重新登录',
    icon: 'none'
  })

  setTimeout(() => {
    auth.goLogin()
    handling401 = false
  }, 600)
}

module.exports = request
module.exports.request = request

