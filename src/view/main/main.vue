<template>
  <div class="main">
    <router-view></router-view>
    <div class="blocks"></div>
    <van-tabbar v-model="active"  active-color="#f5a623">
      <van-tabbar-item  replace :to="routype1">
        <span>首页</span>
        <img
          slot="icon"
          v-if="this.active == 0"
          src="../../assets/images/home/home_selected.png"
        />
        <img slot="icon" v-else src="../../assets/images/home/home.png" />
      </van-tabbar-item>
      <van-tabbar-item  replace :to="routype2">
        <span>学习</span>
        <img
          slot="icon"
          v-if="this.active == 1"
          src="../../assets/images/home/study_selected.png"
        />
        <img slot="icon" v-else src="../../assets/images/home/study.png" />
      </van-tabbar-item>
      <van-tabbar-item  replace :to="routype3">
        <span>商城</span>
        <img
          slot="icon"
          v-if="this.active == 2"
          src="../../assets/images/home/shop_selected.png"
        />
        <img slot="icon" v-else src="../../assets/images/home/shop.png" />
      </van-tabbar-item>
      <van-tabbar-item  replace :to="routype4">
        <span>我的</span>
        <img
          slot="icon"
          v-if="this.active == 3"
          src="../../assets/images/home/user_selected.png"
        />
        <img slot="icon" v-else src="../../assets/images/home/user.png" />
      </van-tabbar-item>
    </van-tabbar>

  </div>
</template>
<script>
import "./main.less";

export default {
  name: "Main",
  data() {
    return {
      active: 0,
      routype1:"/dev/home",
      routype2:"/dev/study",
      routype3:"/dev/shop",
      routype4:"/dev/mine",
      transitionName:''
    };
  },
   watch: {//使用watch 监听$router的变化
    $route(to, from) {
      //如果to索引大于from索引,判断为前进状态,反之则为后退状态
      if(to.meta.index > from.meta.index){
	    //设置动画名称
        this.transitionName = 'slide-lefts';
      }else{
        this.transitionName = 'slide-rights';
      }
    }
  },
  methods: {
  },
  mounted() {
      switch (this.$route.name) {
      case 'home':
        this.active = 0
        break;
        case 'study':
        this.active = 1
        break;
        case 'shop':
        this.active = 2
        break;
        case 'mine':
        this.active = 3
        break;
      default:
        break;
    }
    if (process.env.NODE_ENV == "production") {
      this.routype1 = "/home",
      this.routype2 = "/study",
      this.routype3 = "/shop",
      this.routype4 = "/mine"
    }
  }
};
</script>
<style lang="less">

</style>
