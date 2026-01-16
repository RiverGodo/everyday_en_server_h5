<template>
  <div>
    <div class="BookValueAddedList">
      <div class="bookCover">
        <div class="validate">已验证</div>
        <img class="coverImg" mode="aspectFill" :src="bookParams.img_url" />
      </div>

      <div class="book-info">
        <div class="book-name">{{ bookParams.title }}</div>
        <div class="tag">
          <p
            class="item year"
            style="color:#F5A623;background:rgba(245,166,35,0.20)"
          >{{ bookParams.version_years }}年</p>
          <p
            class="item grade"
            style="color:#5C9CE6;background:rgba(71,130,189,0.2)"
          >{{ bookParams.grade_id === 10 ? "初中" : "高中" }}</p>
          <p class="item subject" style="color:#F87989;background:rgba(248,121,137,0.20)">{{ "英语" }}</p>
        </div>
      </div>
      <div class="book-content-title">
        <div style="padding-left: 0.16rem">
          <p style="border-left: 0.04rem solid #00A874;padding-left:0.11rem;">我的增值</p>
        </div>
        <div></div>
      </div>
      <div
        class="valueAddedItem"
        v-for="(item, index) in bookValueAddList"
        :key="index"
        @click="tapItem(item)"
      >
        <div class="book-item-detail">{{ item.name }}</div>
        <div class="go-next">
          <img
            mode="aspectFit"
            src="https://sfile.tledu100.com/tl-book/wxa/images/next.png"
            style="width:0.17rem;height: 0.16rem;position:relative;top:0.02rem;"
            role="img"
          />
        </div>
      </div>
    </div>
    <!-- 背单词小程序增值弹窗 -->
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
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
export default {
  name: "bookValueAddedDetail",
  data() {
    return {
      bookParams: {},
      bookValueAddList: [],
      book_id: 0,
      shoWind: false
    };
  },
  methods: {
    handleGetBookValueAddList(book_id) {
      api
        .getBookValueAddList({
          book_id: book_id
        })
        .then(res => {
          this.bookValueAddList = res.data;
        });
    },

    handleGetBookDetail(book_id) {
      api
        .getBookDetail({
          book_id: book_id
        })
        .then(res => {
          this.bookParams = res.data;
        });
    },
    tapItem(e) {
      
      if (e.type == 4) {
        console.log(e);
        // window.location.href = e.url
        // 弹窗提示
        this.shoWind = true;
        return false;
      }

      switch (e.type) {
        case 2:
          this.$router.push({
            name: "product",
            query: {
              product_id: e.object_id
            }
          });
          break;
        case 1:
          this.$router.push({
            name: "column",
            query: {
              package_id: e.object_id
            }
          });
          break;
        case 3:
          this.$router.push({
            name: "examSingle",
            query: {
              exam: e.object_id
            }
          });
          break;
        default:
          break;
      }
    },
    closeWind() {
      this.shoWind = false;
    }
  },
  mounted() {
    this.book_id = this.$route.query.book_id;
    this.handleGetBookValueAddList(Number(this.book_id));
    this.handleGetBookDetail(Number(this.book_id));
  }
};
</script>

<style lang="less" scoped>
/* pages/bookValueAddedDetail/index.wxss */
.BookValueAddedList .bookCover {
  position: relative;
  height: 2.07rem;
  width: 100%;
  background: #f6f6f8;
  text-align: center;
  overflow: hidden;
}

.BookValueAddedList .bookCover .validate {
  position: absolute;
  right: -0.3rem;
  top: 0.15rem;
  z-index: 1;
  width: 1rem;
  font-size: 0.12rem;
  transform: rotate(45deg);
  background: #00a874;
  color: #fff;
  text-align: center;
}

.BookValueAddedList .bookCover .coverImg {
  width: 1.435rem;
}

.book-info {
  padding: 0.15rem 0 0.1rem;
  margin: 0 0.15rem;
  /* border-bottom: 1px solid #eee; */
}

.BookValueAddedList .book-info .book-name {
  margin-top: 0.1rem;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0.005rem;
  line-height: 0.28rem;
}

.BookValueAddedList .book-info .tag .item {
  display: inline-block;
  border-radius: 0.01rem;
  text-align: center;
  font-size: 0.1rem;
  padding: 0.01rem 0.04rem 0.01rem 0.04rem;
  vertical-align: bottom;
  color: #fff;
}
.BookValueAddedList .book-info .tag .item:nth-child(n + 2) {
  margin-left: 0.075rem;
}

.BookValueAddedList .book-content-title {
  background: #fff;
  display: flex;
  justify-content: space-between;
  font-size: 0.14rem;
  letter-spacing: 0;
  border-bottom: 1px solid #eee;
  border-top: 1px solid #eee;
  height: 0.45rem;
  line-height: 0.45rem;
}

.BookValueAddedList .valueAddedItem {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  height: 0.65rem;
  border-bottom: 1px solid #eee;
  margin-left: 0.15rem;
  padding-top: 0.075rem;
  padding-bottom: 0.075rem;
}

.BookValueAddedList .valueAddedItem .book-item-detail {
  flex: 0 0 88%;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 0.14rem;
  color: #030303;
}

.BookValueAddedList .valueAddedItem .go-next {
  padding-right: 0.15rem;
}

// 背单词弹窗增值
.shadow_box {
  position: fixed;
  top:0;
  z-index: 999;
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
