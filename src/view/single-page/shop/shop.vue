<template>
  <div>
      <!--index.wxml-->
<div class="page-home-wrap">
  <!-- <live-player src="rtmp://live.xuege100.com/AppName/StreamName?auth_key=1522127279-0-0-9688222c664d3f2455f75bc0aad27039" mode="live" autoplay style="width: 3rem; height: 2.25rem;" bindstatechange="statechange" binderror="error"/> -->

  <div class="banner">
        <van-swipe class="my-swipe" :autoplay="3000" indicator-color="white">
            <van-swipe-item v-for="(item, index) in banners.msg" :key="index"><img @click='bannerTap(item)' :src="item.cover_img" alt=""></van-swipe-item>
        </van-swipe>
  </div> 

  <div class="column">
    <div class="column-header">
      <p>文章</p>
      <div @click="handleMoreProduct" class="index-flex">
        <p>更多</p>
        <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/more.png">
      </div>
    </div>
    <product-item :newcssType="1" v-for="(item, index) in products.msg" :key="index" :item="item" class="index_produ"></product-item>
  </div>

  <div class="column">
    <div class="column-header">
      <p>专栏</p>
      <div @click="handleMoreColumn" class="index-flex">
        <p>更多</p>
        <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/more.png">
      </div>
    </div>
    <div v-for="(item, index) in columns.msg" :key="index">
      <!-- <column-item wx:if="{{column.package_type===0}}" newclassType='0' wx:key="package_id"  is-android="{{is_android}}" item="{{column}}" /> -->
      <home-column-item  :item="item" ></home-column-item>
    </div>
    
  </div>

  
</div>
    <!-- <van-tabbar v-model="active" active-color="#f5a623">
        <router-link :to="{name:'home'}">
             <van-tabbar-item @click="changeTab(0)">
                <span>首页</span>
                <img
                slot="icon"
                v-if="this.active == 0"
                src="../../../assets/images/home/home_selected.png"
                />
                <img slot="icon" v-else src="../../../assets/images/home/home.png" />
            </van-tabbar-item>
        </router-link>
     
      <van-tabbar-item @click="changeTab(1)">
        <span>学习</span>
        <img
          slot="icon"
          v-if="this.active == 1"
          src="../../../assets/images/home/study_selected.png"
        />
        <img slot="icon" v-else src="../../../assets/images/home/study.png" />
      </van-tabbar-item>
      <van-tabbar-item @click="changeTab(2)">
        <span>商城</span>
        <img
          slot="icon"
          v-if="this.active == 2"
          src="../../../assets/images/home/shop_selected.png"
        />
        <img slot="icon" v-else src="../../../assets/images/home/shop.png" />
      </van-tabbar-item>
      <van-tabbar-item @click="changeTab(3)">
        <span>我的</span>
        <img
          slot="icon"
          v-if="this.active == 3"
          src="../../../assets/images/home/user_selected.png"
        />
        <img slot="icon" v-else src="../../../assets/images/home/user.png" />
      </van-tabbar-item>
    </van-tabbar> -->
  </div>
</template>

<script>
import homeColumnItem from "../../../components/homeColumnItem";
import ProductItem from "../../../components/ProductItem";
import * as api from '../../../api/data.js';
import 'swiper/dist/css/swiper.css'
import { swiper, swiperSlide } from 'vue-awesome-swiper'
export default {
  name: "shop",
  data() {
    return {
      active: 2,
      banners: [],
        columns: [],
        products: [],
        test: [],
        is_android:true,
        customData: {
            pageSize: 3,
            allLoaded: false,
            pageIndex: 0,
        }
    };
  },
  methods: {
    changeTab(index) {
      this.active = index;
      if (index == 0) {
        this.$router.push("/home");
      }
    },
    handleMoreProduct(){
      this.$router.push({
        name:"productHome"
      })
    },
    handleMoreColumn(){
      this.$router.push({
        name:"columnHome"
      })
    },
    // 点击banner
  bannerTap(event) {
    
    let href = event.href;
    var fdStart = href.indexOf("http");
    if (fdStart == 0) {
    //   ClickManager.freeze(function () {
    //     app.globalData.webViewSrc = href;
    //     wx.navigateTo({
    //       url: "../webView/webView"
    //     })
    //   })
    window.location.href = href
    } else if (fdStart == -1) {
      // console.log(href.substring(href.lastIndexOf('/'),href.length));
      if (href.substring(href.lastIndexOf('/'),href.length) == '/examSingle') {
        this.$router.push({
          name:"stageExam"
        })
      }else{
         if (process.env.NODE_ENV == "production") {
             this.$router.push({
              path:".." + href.substring(href.lastIndexOf('/'),href.length)
            })
          }else{
             this.$router.push({
              path:"../dev" + href.substring(href.lastIndexOf('/'),href.length)
            })
          }
      }
          // window.location.href = ".." + href.substring(href.lastIndexOf('/'),href.length)
         
         
    //   ClickManager.freeze(function () {
    //     wx.navigateTo({
    //       url: href
    //     })
    //   })
    }
  },
      init() {
           
            // Promise.all([
            // api.getBannerList(),
            // // 获取专栏
            // api.getChannelList({ page_index: 0, page_size: 3 }),
            // ]).then(values => {
            //     this.banners = values[0]
            //     this.columns = values[1]
            // }).catch(() => {
               
            // })
            api.getBannerList().then(res=>{
                // console.log(res);
                this.banners = res
                // console.log(this.banners);
                
                
            })
            api.getChannelList({
                page_index: 0, 
                page_size: 3
            }).then(res => {
                //  console.log(res);
                 this.columns = res
            })
        },
        // 获取新产品
  queryProducts() {
    return new Promise((resolve, reject) => {
      api.getProductList({
        page_index: this.customData.pageIndex,
        page_size: this.customData.pageSize,
      }).then((res) => {
        if (res.length < this.customData.pageSize) {
          this.customData.allLoaded = true; // 若数据已全部获取完毕
        }
        // 处理课程所属的专栏，只保留一个
        // res.map(item => {
        //   if (item.packages) {
        //     item.package_id = item.packages[0].package_id;
        //     item.package_name = item.packages[0].package_name;
        //     item.package_type = item.packages[0].package_category_name;
        //   } 
        //   else {
        //     item.package_id = 0;
        //     item.package_name = '';
        //     item.package_type = '';
        //   }
        // })
        resolve(res);
      }).catch(error => {
        console.log(error);
        reject(error);
      })
    })
  },
  },
  mounted() {
     this.init()
     this.queryProducts().then((res) => {
        this.products = res
    })
  },
  components:{
    homeColumnItem,
    ProductItem,
    swiper,
    swiperSlide
  },
};
</script>

<style lang="less" scoped>

/**index.wxss**/

.page-home-wrap {
  background: #f5f5f5;
  padding-bottom: 0.25rem;
}

/**banner**/

.page-home-wrap .banner {
  height: 1.5rem;
}

// .page-home-wrap .banner swiper {
//   height: 1.5rem;
// }

.page-home-wrap .banner img {
  width: 100%;
  height: 1.5rem;
}

/**column**/

.page-home-wrap .column {
  /* margin-left: 0.15rem;
  margin-right: 0.15rem; */
  width: 100%;
  /* margin-top: 0.15rem; */
  background: #fff;
  /* box-shadow: 0 0 0.02rem 0.01rem rgba(235, 235, 235, 0.50);
  border-radius: 0.05rem; */
  padding-bottom: 0.15rem;
}

.page-home-wrap .column .column-header {
  padding-top: 0.2rem;
  padding-bottom: 0.1rem;
  padding-left: 0.15rem;
  padding-right: 0.15rem;
  justify-content: space-between;
  align-items: center;
  display: flex;

}

.page-home-wrap .column .column-header .index-flex{
  display: flex;
  align-items: center;
}

.page-home-wrap .column .column-header .index-flex img{
  width: 0.06rem;
  height: 0.09rem;
}

.page-home-wrap .column .column-header .index-flex p{
  opacity: 0.8;
  font-family: PingFangSC-Regular;
  font-size: 0.12rem;
  color: #8C9095;
  letter-spacing: 0;
  margin-right: 0.08rem;
}

.page-home-wrap .column .column-header p{
  color: #030303;
  font-size: 0.16rem;
  letter-spacing: 0;
  opacity: 0.8;
}

.blocks{
  height: 0.6rem;
}


</style>
