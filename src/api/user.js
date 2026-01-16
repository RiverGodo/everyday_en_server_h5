import axios from '@/libs/api.request'

export const login = (code) => {
  return axios.request({
    url: 'api/v1.0/user/webLogin',
    data:{
      code:code
    },  
    method: 'post'
  })
}
