import axios from '@/libs/api.request'
import Cookies from 'js-cookie'
import apios from 'axios'

//获取oss签名

export const getOssSign = (payload) => {
    return axios.request({
      url: 'api/v1.0/ali_oss/get_sign',
      method: 'post',
      data:payload
    })
  }

  export const uploadToAliyun = (url,formData) => {
    // let instance = apios.create({
    //         timeout: 6000,
    //         headers: {
    //             'Content-Type': 'application/x-www-form-urlencoded'
    //         }
    //     })

      return apios.request({
          method: 'POST',
          url: url,
          data: formData,
        });
}
