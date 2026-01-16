import axios from '@/libs/api.request'
import Cookies from 'js-cookie'

export const wxlog = (url) => {
    return axios.request({
      url: 'api/v1.0/weixin/getXGKJJssdkSign',
      data:{
        url:url,
        token:process.env.NODE_ENV == "production" ? Cookies.get('token') : Cookies.get('token_test')
      },    
      method: 'post'
    })
  }