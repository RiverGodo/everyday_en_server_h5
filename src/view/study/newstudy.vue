<template>
  <div class="newstudy">
    <div
      v-for="(item, index) in schemeData"
      :key="index"
      @click="item.is_start ? handleStudy(item.id,item.type) : test(item.product_id)"
      class="newstudy_single"
    >
      <img v-if="item.is_start" :src="item.open_cover_img" alt />
      <img v-else :src="item.close_cover_img" alt />
      <div class="nestudy_single_right">
        <div class="nestudy_single_left_top">
          <h4 v-if="item.is_start">{{item.name}}</h4>
          <h4 v-else style="color: rgba(3,3,3,0.5);">{{item.name}}</h4>
          <span v-if="item.is_start">正在学</span>
          <span
            v-else
            style="background-image: linear-gradient(225deg, #BFBFBF 0%, #919191 100%);color: #FFFFFF;"
          >未解锁</span>
        </div>
        <p class="book_title">对应图书：《{{item.book_name}}》</p>
        <div v-if="item.is_start">
          <p class="newstudy_douation">
            做题进度：
            <span>{{item.progress * 100}}%</span>
          </p>
          <div class="nestudy_single_left_end">
            <div
              :style="'width:' + item.progress * 2.5 + 'rem'"
              class="nestudy_single_left_end_center"
            ></div>
          </div>
        </div>
        <div v-else>
          <p class="newstudy_douation">
            做题进度：
            <span style="color: #8C9095;">0%</span>
          </p>
          <div class="nestudy_single_left_end"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { getListScheme } from "@/api/study.js";
export default {
  name: "newstudy",
  data() {
    return {
      schemeData: {}
    };
  },
  mounted() {
    getListScheme({ page_num: 1, page_size: 10 }).then(res => {
      this.schemeData = res.msg.schemeList;
    });
  },
  methods: {
    handleStudy(id, type) {
      this.$router.push({
        name: "studyStage",
        query: {
          schid: id,
          schtype: type
        }
      });
    },
    test(product_id) {
      this.$router.push({
        name: "product",
        query: {
          product_id: product_id
        }
      });
    }
  }
};
</script>

<style lang="less" scoped>
.newstudy_single {
  width: 3.55rem;
  height: 1.35rem;
  display: flex;
  align-items: center;
  margin: 0 auto;
  border-bottom: 0.01rem solid #eeeeee;
  img {
    height: 1.07rem;
    margin-right: 0.1rem;
  }
  .nestudy_single_right {
    .nestudy_single_left_top {
      display: flex;
      align-items: center;
      justify-content: space-between;

      p {
        opacity: 0.8;
        font-size: 0.16rem;
        color: #030303;
        letter-spacing: 0;
      }
      span {
        display: inline-block;
        width: 0.34rem;
        height: 0.15rem;
        background-image: linear-gradient(225deg, #ffd667 0%, #faad14 100%);
        border-radius: 0.03rem;
        border-radius: 0.03rem;
        font-size: 0.1rem;
        color: #ffffff;
        letter-spacing: 0;
        text-align: center;
        line-height: 0.15rem;
      }
    }
    .book_title {
      font-size: 0.1rem;
      color: #8c9095;
      letter-spacing: 0;
      margin-top: 0.05rem;
      height: 0.48rem;
      display: -webkit-box;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
      overflow: hidden;
    }
    .newstudy_douation {
      font-size: 0.14rem;
      color: #8c9095;
      letter-spacing: 0;
      margin-bottom: 0.05rem;
      span {
        font-size: 0.14rem;
        color: #f5a623;
        letter-spacing: 0;
      }
    }
    .nestudy_single_left_end {
      width: 2.5rem;
      height: 0.06rem;
      background: #e8e9ea;
      background: rgba(232, 233, 234, 0.5);
      border-radius: 0.08rem;
      .nestudy_single_left_end_center {
        width: 0.67rem;
        height: 0.06rem;
        background: #f7b84f;
        border-radius: 0.08rem;
      }
    }
  }
}
</style>