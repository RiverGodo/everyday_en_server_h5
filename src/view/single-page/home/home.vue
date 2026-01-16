<template>
  <div>
    <div v-show="shoWind" class="shadow_box">
      <div class="box_main">
        <img
          @click="closeWind"
          class="close"
          src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/close.png"
          alt
        />
        <p class="title">天利背单词</p>
        <img class="ercode" src="../../../assets/images/home/ercode.png" alt />
        <p class="desc">长按识别进入天利背单词小程序</p>
        <p class="end_desc">为你量身定制的专属背单词神器！</p>
      </div>
    </div>
    <div class="page-home-wrap">
      <div class="page-home-top">
        <div class="page-home-top-block">
          <swiper class="swiper3" style="width:4.82rem" :options="swiperOption" ref="mySwiper">
            <swiper-slide>
              <div @click="jumpStudy('readingAbility')" class="block-left blocks">
                <p class="title">高考阅读能力</p>
                <div class="block-left-cycle">
                  <div class="center">
                    <p class="red">{{topdatas.read_score}}</p>
                    <p>TL</p>
                  </div>
                  <p class="subDes">{{readingLevelDes}}</p>
                </div>
              </div>
            </swiper-slide>
            <swiper-slide>
              <div @click="jumpStudy('clozeAbility')" class="block-middle blocks">
                <p class="title">个人完形能力</p>
                <div class="block-left-cycle">
                  <div class="center">
                    <p class="red">{{topdatas.cloze_score}}</p>
                    <p>TL</p>
                  </div>
                  <p class="subDes">{{clozeLevelDes}}</p>
                </div>
              </div>
            </swiper-slide>
            <swiper-slide>
              <div class="block-right blocks" @click="jumpMemorizewordsLittleProgram">
                <p class="title">高考单词能力</p>
                <div class="blocks-center">
                  <div class="block-right-end">
                    <div class="center">
                      <p class="number">{{topdatas.level}}</p>
                      <p class="title-end">级</p>
                    </div>
                    <p class="title-top">词汇等级</p>
                  </div>
                  <div class="block-right-end">
                    <div class="center">
                      <p class="number">{{topdatas.vocabulary}}</p>
                      <p class="title-end">个</p>
                    </div>
                    <p class="title-top">预估词汇量</p>
                  </div>
                </div>
              </div>
            </swiper-slide>
            <swiper-slide></swiper-slide>
          </swiper>
        </div>
        <div @click="jumpStudy('readingAbility')" v-if="topdatas.show_read_assess_btn" class="page-home-end-block">
          <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/newindex.png" />
        </div>
      </div>

      <div class="column">
        <div class="column-header">
          <p>精选推荐</p>
        </div>
        <home-product-item
          v-for="(item, index) in columns"
          :key="index"
          :item="item"
          class="index_produ"
        ></home-product-item>
      </div>

      <div class="column">
        <div class="column-header">
          <p>训练营</p>
        </div>
        <home-column-item v-for="(item, index) in products" :key="index" :item="item"></home-column-item>
      </div>
      <div class="column">
        <div class="column-header">
          <p>做题地图</p>
        </div>
        <home-product-item
          v-for="(item, index) in domaps"
          :key="index"
          :item="item"
          class="index_produ"
        ></home-product-item>
      </div>
    </div>
  </div>
</template>

<script>
import homeColumnItem from "../../../components/homeColumnItem";
import homeProductItem from "../../../components/homeProductItem";
import "swiper/dist/css/swiper.css";
import { swiper, swiperSlide } from "vue-awesome-swiper";
import * as api from "../../../api/data.js";
export default {
  name: "page-tab-container",
  data() {
    const self = this;
    return {
      shoWind: false,
      active: 0,
      selected: "1",
      // banners: [],
      topdatas: "",
      domaps: [], //做题地图
      columns: [],
      products: [],
      test: [],
      is_android: true,
      swiperpre: "30rpx",
      swipernex: "200rpx",
      customData: {
        pageSize: 10,
        allLoaded: false,
        pageIndex: 1
      },
      swiperOption: {
        //swiper3
        slidesPerView: 2,
        spaceBetween: 150,
        on: {
          transitionStart: function(event) {
            if (this.activeIndex == 1) {
              self.$refs.mySwiper.swiper.setTranslate(-150);
            }
          }
        }
      }
    };
  },
  computed: {
    readingLevelDes: function() {
      let readingLevel = this.topdatas.read_level;
      if (readingLevel <= 3 && readingLevel >= 1) {
        return `读懂简单、熟悉的简短材料`;
      } else if (readingLevel <= 6 && readingLevel >= 4) {
        return `读懂简单的应用文、书信等`;
      } else if (readingLevel <= 9 && readingLevel >= 7) {
        return `能读懂材料并提取关键信息`;
      } else if (readingLevel <= 12 && readingLevel >= 10) {
        return `读懂较复杂、较丰富的的材料`;
      }
      return ``;
    },
    clozeLevelDes: function() {
      let cloze_level = this.topdatas.cloze_level;
      if (cloze_level <= 3 && cloze_level >= 1) {
        return `读懂简单、熟悉的简短材料`;
      } else if (cloze_level <= 6 && cloze_level >= 4) {
        return `读懂简单的应用文、书信等`;
      } else if (cloze_level <= 9 && cloze_level >= 7) {
        return `能读懂材料并提取关键信息`;
      } else if (cloze_level <= 12 && cloze_level >= 10) {
        return `读懂较复杂、较丰富的的材料`;
      }
      return ``;
    }
  },
  methods: {
    jumpMemorizewordsLittleProgram() {
      this.shoWind = true;
    },
    closeWind() {
      this.shoWind = false;
    },
    changeTab(index) {
      this.active = index;
      if (index == 2) {
        this.$router.push("/shop");
      }
    },
    jumpStudy(name) {
      // 判断是否进行过测评，有跳转到测评纪录页面
      // 没有 则 跳转到 一轮阅读测评
      this.$router.push({
        name: name
      });
    },
    // 获取训练营
    queryProducts(type, num) {
      return new Promise((resolve, reject) => {
        api
          .getModuleList({
            module_type: type,
            page_num: this.customData.pageIndex,
            page_size: num
          })
          .then(res => {
            if (res.data.result.length < this.customData.pageSize) {
              this.customData.allLoaded = true; // 若数据已全部获取完毕
            }
            resolve(res.data);
          })
          .catch(error => {
            console.log(error);
            reject(error);
          });
      });
    },
    init() {
      this.queryProducts("camp", 4).then(res => {
        this.products = res.result;
      });
      this.queryProducts("choiceness", 100).then(res => {
        this.columns = res.result;
      });
      this.queryProducts("domap", 100).then(res => {
        this.domaps = res.result;
      });
      this.handleGetScore()
    },
    // 获取能力值
    handleGetScore(){
      api.getScore().then(res=>{
        this.topdatas = res;
      })
    }
  },
  mounted() {
    this.init();
  },
  components: {
    homeColumnItem,
    homeProductItem,
    swiper,
    swiperSlide
  }
};
</script>

<style lang="less" scoped>
.item {
  display: inline-block;
}

.nav {
  padding: 0.1rem;
}

.link {
  color: inherit;
  padding: 0.2rem;
  display: block;
}
/* pages/newindex/newindex.wxss */

/**index.wxss**/

.page-home-wrap {
  background: #f5f5f5;
  /* padding-bottom: 0.25rem; */
}

/**banner**/

.page-home-wrap .banner {
  height: 1.5rem;
}

.page-home-wrap swiper {
  width: 100%;
  height: 1.02rem;
}

.page-home-wrap .banner img {
  width: 100%;
  height: 1.5rem;
}

/**column**/

.page-home-wrap .column {
  /* margin-left: 30rpx;
  margin-right: 30rpx;
  margin-top: 30rpx; */
  padding-bottom: 0.05rem;
  background: #fff;
  /* box-shadow: 0 0 0.04rem 0.02rem rgba(235, 235, 235, 0.50);
  border-radius: 10rpx; */
}

.page-home-wrap .column .column-header {
  padding-top: 0.2rem;
  padding-bottom: 0.1rem;
  padding-left: 0.1rem;
  padding-right: 0.1rem;
  justify-content: flex-start;
  align-items: center;
}

.page-home-wrap .column .column-header p {
  color: #030303;
  font-size: 0.16rem;
  letter-spacing: 0;
  opacity: 0.8;
}

.page-home-top-block {
  display: flex;
  align-items: center;
  justify-content: space-around;
  padding-top: 0.1rem;
  padding-bottom: 0.1rem;
}
.page-home-top-block .blocks {
  width: 2.41rem;
  height: 1rem;
  /* border: 0.01rem solid #030303; */
  border-radius: 0.05rem;
  /* margin-left: 20rpx;
    margin-right: 20rpx; */
}

.page-home-top-block .blocks .title {
  display: block;
  /* text-align: center; */
  padding-top: 0.15rem;
  margin-left: 0.2rem;
  /* margin-bottom: 20rpx; */
  font-size: 0.14rem;
  color: #ffffff;
  font-family: PingFangSC-Regular;
}
.blocks-center {
  display: flex;
  align-items: center;
  justify-content: space-around;
}
.blocks-center p {
  display: block;
  text-align: center;
}
.blocks-center .title-top {
  /* font-size: 28rpx; */
  /* margin-bottom: 16rpx; */
  font-family: PingFangSC-Medium;
  font-size: 0.09rem;
  color: #ffffff;
  letter-spacing: 0.003rem;
  text-align: center;
  width: 0.57rem;
  height: 0.13rem;
  opacity: 0.15;
  background: #825900;
  border-radius: 0.065rem;
}

.blocks-center .title-end {
  font-family: PingFangSC-Regular;
  font-size: 0.12rem;
  color: #ffffff;
  letter-spacing: 0.004rem;
  text-align: center;
}

.page-home-top-block .block-left {
  background: url(https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextop1.png)
    no-repeat;
  background-size: 100%;
}
.page-home-top-block .block-middle {
  background: url(https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextop3.png)
    no-repeat;
  background-size: 100%;
}

.page-home-top-block .block-right {
  background: url(https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextop2.png)
    no-repeat;
  background-size: 100%;
}

.page-home-end-block {
  background: #fff;
  /* border: 0.01rem solid #030303; */
  padding-top: 0.15rem;
}
.page-home-end-block img {
  width: 3.46rem;
  height: 0.91rem;
  display: block;
  margin: 0 auto;
}

.page-home-end-block p {
  text-align: center;
  line-height: 0.32rem;
  display: block;
  font-size: 0.14rem;
}

.page-home-wrap .red {
  color: #f7651a;
}

.page-home-wrap .number {
  font-family: DINAlternate-Bold;
  font-size: 0.3rem;
  color: #ffffff;
  letter-spacing: 0;
}
.page-home-wrap .center {
  display: flex;
  align-items: center;
  margin: 0 auto;
  /* justify-content: center; */
}
.block-right-end p {
  font-size: 0.2rem;
}
.index_produ {
  width: 3.45rem;
  margin: 0 auto;
}
.block-left-cycle .center p {
  font-family: DINAlternate-Bold;
  font-size: 0.3rem;
  color: #ffffff;
  letter-spacing: 0;
}

.block-left-cycle .center {
  margin-left: 0.2rem;
}

.block-left-cycle .subDes {
  margin-left: 0.2rem;
  opacity: 0.8;
  font-family: PingFangSC-Regular;
  font-size: 0.1rem;
  color: #ffffff;
}

.second-swiper {
  display: flex;
  align-items: center;
}

.blocks {
  height: 0.6rem;
}

.swiper3 {
  margin-left: 0.1rem;
}

.shadow_box {
  position: fixed;
  z-index: 2;
  background: rgba(0, 0, 0, 0.5);
  width: 100%;
  height: 100%;
  .box_main {
    width: 3rem;
    height: 3.6rem;
    background: #ffffff;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    border-radius: 0.05rem;

    .close {
      width: 0.2rem;
      height: 0.2rem;
      position: absolute;
      right: 0.1rem;
      top: 0.1rem;
      z-index: 3;
    }
    .ercode {
      width: 2rem;
      height: 2rem;
      display: block;
      margin: 0 auto;
      margin-top: 0.2rem;
    }
    .desc {
      font-size: 0.14rem;
      text-align: center;
      margin-top: 0.1rem;
    }
    .end_desc {
      font-size: 0.16rem;
      text-align: center;
      margin-top: 0.1rem;
    }
    .title {
      text-align: center;
      font-size: 0.26rem;
      margin-top: 0.2rem;
    }
  }
}
</style>
