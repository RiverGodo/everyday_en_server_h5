import Vue from 'vue'
import App from './App'
import router from './router'
import store from './store'
import './globalRegistration'
import './less'
import Vant from 'vant'
import 'vant/lib/index.css'

import myCharts from './libs/myCharts.js'
Vue.use(myCharts)

Vue.use(require('vue-wechat-title'));
Vue.use(Vant)
import 'swiper/dist/css/swiper.css';
import VConsole from 'vconsole'
Vue.prototype.$vconsole = VConsole;


import moment from 'moment'
//定义一个全局过滤器实现日期格式化
Vue.filter('datrfmt',function (input,fmtstring) {//当input为时间戳时，需转为Number类型
  // 使用momentjs这个日期格式化类库实现日期的格式化功能
  return moment(input).format(fmtstring);
})
// var vConsole = new VConsole();

// import RouteTransition from 'vue-route-transition'
// Vue.use(RouteTransition)

// 实际打包时应该不引入mock,若接口可用 则注释下列
// import env from '../config/env'
// env === 'development' && require('@/mock')

Vue.config.productionTip = false

new Vue({
  el: '#app',
  router,
  store,
  render: h => h(App)
})
