import axios from '@/libs/api.request'
import { TOKEN_KEY } from '@/libs/util'
import Cookies from 'js-cookie'
let method = 'post'
let token = Cookies.get(TOKEN_KEY)
// token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJ4Z2tqIiwidXNlcl9pZCI6IjQyNjc2MCIsImV4cCI6MTU4Mjg1OTEwMTg1MCwicm9sZV9pZCI6MCwiZGF0YSI6eyJ1c2VyX2lkIjoiNDI2NzYwIiwicm9sZV9pZCI6MH19.PVlbrNY52u-0g-JfR5UslNG7QllsHgOaIE094PWukOU"

export default (url, data) => {
  // if (token) token = Cookies.get(TOKEN_KEY)
  return axios.request({
    url: url,
    data: { token, ...data },
    method
  })
}
