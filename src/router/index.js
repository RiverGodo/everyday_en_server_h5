import Vue from 'vue'
import Router from 'vue-router'
import routes from './routers'
import store from '@/store'
import Cookies from 'js-cookie'
import * as api from '../api/user'

Vue.use(Router)
const router = new Router({
  routes,
  mode: 'history'
})

var hrefArray = [];

router.beforeEach((to, from, next) => {

  // // if (hrefArray.length > 3) {
  // //   hrefArray.shift();
  // //   hrefArray.push(from.name)
  // // }else{
  //   hrefArray.push(from.name)
  // // }

  // sessionStorage.setItem("hrefArray", hrefArray);
  var u = navigator.userAgent;

  var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端

  // XXX: 修复iOS版微信HTML5 History兼容性问题



  // console.log(hrefArray);

  function GetQueryValue(queryName) {
    var query = decodeURI(window.location.search.substring(1));
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
      var pair = vars[i].split("=");
      if (pair[0] == queryName) {
        return pair[1];
      }
    }
    return null;
  }
  next()
  // 登录验证

  // if (process.env.NODE_ENV == "production") {
  //   if (Cookies.get('token')) {
  //     if (isiOS && to.path !== location.pathname) {

  //       // 此处不可使用location.replace

  //       location.assign(to.fullPath)

  //     } else {
  //       if (isiOS && to.path !== location.pathname) {

  //         // 此处不可使用location.replace

  //         location.assign(to.fullPath)

  //       } else {
  //         next()
  //       }
  //     }
  //   } else {
  //     if (GetQueryValue('code')) {
  //       api.login(GetQueryValue('code')).then(res => {
  //         // console.log(res);
  //         if (res.res_code == 1) {
  //           Cookies.set('token', res.msg.token)
  //           if (isiOS && to.path !== location.pathname) {

  //             // 此处不可使用location.replace

  //             location.assign(to.fullPath)

  //           } else {
  //             if (isiOS && to.path !== location.pathname) {

  //               // 此处不可使用location.replace

  //               location.assign(to.fullPath)

  //             } else {
  //               next()
  //             }
  //           }
  //         } else {
  //           // console.log(res);
  //           window.location.href = "/404"
  //         }
  //       })
  //     } else {
  //       // window.location.href = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx0701678664f955f7&redirect_uri=${window.location.href}&response_type=code&scope=snsapi_userinfo&state=STATE&connect_redirect=1#wechat_redirect`
  //     }
  //   }
  // } else {
  //   if (Cookies.get('token_test')) {
  //     if (isiOS && to.path !== location.pathname) {

  //       // 此处不可使用location.replace

  //       location.assign(to.fullPath)

  //     } else {
  //       if (isiOS && to.path !== location.pathname) {

  //         // 此处不可使用location.replace

  //         location.assign(to.fullPath)

  //       } else {
  //         next()
  //       }
  //     }
  //   } else {
  //     if (GetQueryValue('code')) {
  //       api.login(GetQueryValue('code')).then(res => {
  //         // console.log(res);
  //         if (res.res_code == 1) {
  //           Cookies.set('token_test', res.msg.token)
  //           if (isiOS && to.path !== location.pathname) {

  //             // 此处不可使用location.replace

  //             location.assign(to.fullPath)

  //           } else {
  //             if (isiOS && to.path !== location.pathname) {

  //               // 此处不可使用location.replace

  //               location.assign(to.fullPath)

  //             } else {
  //               next()
  //             }
  //           }
  //         } else {
  //           // console.log(res);
  //           window.location.href = "/404"
  //         }
  //       })
  //     } else {
  //       // window.location.href = `https://open.weixin.qq.com/connect/oauth2/authorize?appid=wx0701678664f955f7&redirect_uri=${window.location.href}&response_type=code&scope=snsapi_userinfo&state=STATE&connect_redirect=1#wechat_redirect`
  //     }
  //   }
  // }


})

router.afterEach(to => {
  window.scrollTo(0, 0)
})

export default router