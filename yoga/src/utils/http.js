/**
 * HTTP 请求封装
 * 后续对接 uniCloud 后，可替换为 uniCloud.callFunction()
 */

export const http = (options) => {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      dataType: 'json',
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else if (res.statusCode === 401) {
          reject(res)
        } else {
          !options.hideErrorToast &&
            uni.showToast({
              icon: 'none',
              title: (res.data && res.data.msg) || '请求错误',
            })
          reject(res)
        }
      },
      fail(err) {
        uni.showToast({
          icon: 'none',
          title: '网络错误，换个网络试试',
        })
        reject(err)
      },
    })
  })
}

export const httpGet = (url, query) => {
  return http({ url, query, method: 'GET' })
}

export const httpPost = (url, data, query) => {
  return http({ url, query, data, method: 'POST' })
}

http.get = httpGet
http.post = httpPost
