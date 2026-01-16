import Main from '@/view/main'
import Exam from '@/view/exam'
import parentView from '@/components/parent-view'

console.log(process.env.NODE_ENV);
// alert(process.env.NODE_ENV)

if (process.env.NODE_ENV == "production") {
  var routype = '/'
}else{
  var routype = '/dev/'
}




export const loginRouter = {
  path: '/login',
  name: 'login',
  component: () => import('@/view/login/login.vue')
}

export const page404 = {
  path: '*',
  name: 'error_404',
  component: () => import('@/view/error-page/404.vue')
}
export const page401 = {
  path: '/401',
  name: 'error_401',
  component: () => import('@/view/error-page/401.vue')
}
export const page500 = {
  path: '/500',
  name: 'error_500',
  component: () => import('@/view/error-page/500.vue')
}
// 作为Main组件的子页面展示但是不在左侧菜单显示的路由写在otherRouter里
export const otherRouter = {
  path: routype,
  name: 'home',
  redirect: routype + 'home',
  title: '首页',
  component: Main,
  meta: {
    index: 1
  },
  children: [{
      path: routype + 'home',
      name: 'home',
      meta: {
        index: 1,
        title: '首页'
      },
      component: resolve => require(['@/view/single-page/home/home'], resolve)
    },
    {
      path: routype + 'shop',
      name: 'shop',
      meta: {
        index: 1,
        title: '商城'
      },
      component: resolve => require(['@/view/single-page/shop/shop'], resolve)
    },
    {
      path: routype + 'mine',
      name: 'mine',
      meta: {
        index: 1,
        title: '我的'
      },
      component: resolve => require(['@/view/single-page/mine/mine'], resolve)
    }, 
    {
      path: routype + 'study',
      name: 'study',
      meta: {
        index: 1,
        title: '学习方案'
      },
      component: () => import('@/view/study/newstudy.vue')
    }
  ]
}

export const exam = {
  path: routype + 'exam',
  name: 'exam',
  // redirect: '/exam',
  meta: {
    title: '专项测评',
    index: 2
  },
  component: Exam,
  children:[
    {
      path: 'stageExam',
      name: 'stageExam',
      meta: {
        title: '专项测评',
        index: 3
      },
      component: () => import('@/view/study/stage-exam.vue')
    },
    {
      path: 'stageReport',
      name: 'stageReport',
      meta: {
        title: '专项测评报告',
        index: 4
      },
      component: () => import('@/view/study/stage-report.vue')
    },
    {
      path: 'clozeReport',
      name: 'clozeReport',
      meta: {
        title: '完形专项测评报告',
        index: 4
      },
      component: () => import('@/view/study/cloze-report.vue')
    },
    {
      path: 'stageList',
      name: 'stageList',
      meta: {
        title: '历史方案',
        index: 3
      },
      component: () => import('@/view/study/stage-list.vue')
    },
    {
      path: 'historystudy',
      name: 'historystudy',
      meta: {
        title: '历史学习',
        index: 3
      },
      component: () => import('@/view/study/historystudy.vue')
    },
    {
      path: 'newstudy',
      name: 'newstudy',
      meta: {
        title: '学习方案',
        index: 3
      },
      component: () => import('@/view/study/newstudy.vue')
    },
    {
      path: 'normalExam',
      name: 'normalExam',
      meta: {
        title: '测试',
        index: 6
      },
      component: () => import('@/view/exam/normal-exam.vue')
    },
    {
      path: 'examResult',
      name: 'examResult',
      meta: {
        title: '考试结果',
        index: 7
      },
      component: () => import('@/view/exam/examResult.vue')
    },
    {
      path: 'examAnalysis',
      name: 'examAnalysis',
      meta: {
        title: '考试分析',
        index: 8
      },
      component: () => import('@/view/exam/examAnalysis.vue')
    },
    {
      path: 'presentation',
      name: 'presentation',
      meta: {
        title: '测评结果',
        index: 9
      },
      component: () => import('@/view/exam/presentation.vue')
    }
  ]
}

export const adaptiveExam = {
  path: routype + 'adaptiveTest',
  name: 'adaptiveTest',
  meta: {
    index: 4,
    title: '自适应测评'
  },
  component: () => import('@/view/single-page/adaptiveTest/adaptiveExam.vue')
}
export const adaptiveReport = {
  path: routype + 'adaptiveReport',
  name: 'adaptiveReport',
  meta: {
    index: 4,
    title: '自适应测评报告'
  },
  component: () => import('@/view/single-page/adaptiveTest/adaptiveReport.vue')
}

export const coulumn = {
  path: routype + 'column',
  name: 'column',
  meta: {
    index: 4,
    title: '专栏'
  },
  component: () => import('@/view/single-page/column/column.vue')
}

export const columnHome = {
  path: routype + 'columnHome',
  name: 'columnHome',
  meta: {
    index: 2,
    title: '全部专栏'
  },
  component: () => import('@/view/single-page/columnHome/columnHome.vue')
}

export const productHome = {
  path: routype + 'productHome',
  name: 'productHome',
  meta: {
    index: 2,
    title: '全部文章'
  },
  component: () => import('@/view/single-page/productHome/productHome.vue')
}

export const product = {
  path: routype + 'product',
  name: 'product',
  meta: {
    index: 5,
    title: '课程'
  },
  component: () => import('@/view/single-page/product/product.vue')
}

export const buyProduct = {
  path: routype + 'buyProduct',
  name: 'buyProduct',
  meta: {
    index: 3,
    title: '文章购买'
  },
  component: () => import('@/view/single-page/buyProduct/buyProduct.vue')
}


export const test = {
  path: routype + 'test',
  name: 'test',
  meta: {
    index: 2,
    title: '测试'
  },
  component: () => import('@/view/test/test.vue')
}

export const member = {
  path:routype + 'member',
  name:'member',
  meta: {
    index: 2,
    title: '天利会员'
  },
  component: () => import ('@/view/single-page/member/member.vue')
}

export const exchange = {
  path:routype + 'exchange',
  name:'exchange',
  meta: {
    index: 2,
    title: '兑换课程'
  },
  component: () => import ('@/view/single-page/exchange/exchange.vue')
}

export const myPackage = {
  path:routype + 'myPackage',
  name:'myPackage',
  meta: {
    index: 2,
    title: '我的专栏'
  },
  component: () => import ('@/view/single-page/myPackage/myPackage.vue')
}

export const myArticle = {
  path:routype + 'myArticle',
  name:'myArticle',
  meta: {
    index: 2,
    title: '我的文章'
  },
  component: () => import ('@/view/single-page/myArticle/myArticle.vue')
}

export const myValueadded = {
  path:routype + 'myValueadded',
  name:'myValueadded',
  meta: {
    index: 2,
    title: '我的增值'
  },
  component: () => import ('@/view/single-page/myValueadded/myValueadded.vue')
}


export const myCoupon = {
  path:routype + 'myCoupon',
  name:'myCoupon',
  meta: {
    index: 2,
    title: '我的优惠券'
  },
  component: () => import ('@/view/single-page/myCoupon/myCoupon.vue')
}


export const bookValueAddedDetail = {
  path:routype + 'bookValueAddedDetail',
  name:'bookValueAddedDetail',
  meta: {
    index: 2,
    title: '我的增值'
  },
  component: () => import ('@/view/single-page/bookValueAddedDetail/bookValueAddedDetail.vue')
}


export const userInfoEdit = {
  path:routype + 'userInfoEdit',
  name:'userInfoEdit',
  meta: {
    index: 2,
    title: '编辑资料'
  },
  component: () => import ('@/view/single-page/userInfoEdit/userInfoEdit.vue')
}

export const editNickName = {
  path:routype + 'editNickName',
  name:'editNickName',
  meta: {
    index: 3,
    title: '修改昵称'
  },
  component: () => import ('@/view/single-page/editNickName/editNickName.vue')
}

export const bindPhone = {
  path:routype + 'bindPhone',
  name:'bindPhone',
  meta: {
    index: 3,
    title: '绑定手机号'
  },
  component: () => import ('@/view/single-page/bindPhone/bindPhone.vue')
}


export const wrongQuestionBook = {
  path:routype + 'wrongQuestionBook',
  name:'wrongQuestionBook',
  meta: {
    index: 2,
    title: '错题本'
  },
  component: () => import ('@/view/single-page/wrongQuestionBook/wrongQuestionBook.vue')
}

export const newWordBook = {
  path:routype + 'newWordBook',
  name:'newWordBook',
  meta: {
    index: 2,
    title: '生词本'
  },
  component: () => import ('@/view/single-page/newWordBook/newWordBook.vue')
}

export const wrongDetail = {
  path:routype + 'wrongDetail',
  name:'wrongDetail',
  meta: {
    index: 3,
    title: '解析'
  },
  component: () => import ('@/view/single-page/wrongDetail/wrongDetail.vue')
}

export const selectCity = {
  path:routype + 'selectCity',
  name:'selectCity',
  meta: {
    index: 2,
    title: '所在地区'
  },
  component: () => import ('@/view/single-page/selectCity/selectCity.vue')
}


export const comment = {
  path:routype + 'comment',
  name:'comment',
  meta: {
    index: 6,
    title: '写评论'
  },
  component: () => import ('@/view/single-page/comment/comment.vue')
}

export const studyRecord = {
  path:routype + 'studyRecord',
  name:'studyRecord',
  meta: {
    index: 2,
    title: '学习记录'
  },
  component: () => import ('@/view/single-page/studyRecord/studyRecord.vue')
}

export const readingAbility = {
  path:routype + 'readingAbility',
  name:'readingAbility',
  meta: {
    index: 2,
    title: '阅读能力'
  },
  component: () => import ('@/view/single-page/readingAbility/readingAbility.vue')
}
export const clozeAbility = {
  path:routype + 'clozeAbility',
  name:'clozeAbility',
  meta: {
    index: 2,
    title: '完形能力'
  },
  component: () => import ('@/view/single-page/clozeAbility/clozeAbility.vue')
}
// export const newStudyindex =  {
//   path: routype + 'newstudyindex',
//   name: 'newstudyindex',
//   meta: {
//     index: 2,
//     title: '学习阶段'
//   },
//   component: () => import('@/view/study/newindex.vue')
// }

export const studyStage =  {
  path: routype + 'studyStage',
  name: 'studyStage',
  meta: {
    index: 2,
    title: '学习阶段'
  },
  component: () => import('@/view/study/index.vue')
}

export default [
  loginRouter,
  otherRouter,
  page500,
  page401,
  page404,
  exam,
  coulumn,
  productHome,
  columnHome,
  product,
  buyProduct,
  test,
  adaptiveExam,
  adaptiveReport,
  member,
  exchange,
  myPackage,
  myArticle,
  myValueadded,
  myCoupon,
  bookValueAddedDetail,
  userInfoEdit,
  editNickName,
  bindPhone,
  wrongQuestionBook,
  newWordBook,
  wrongDetail,
  selectCity,
  comment,
  studyRecord,
  readingAbility,
  clozeAbility,
  studyStage
  // newStudyindex,
  // oldStudy
];