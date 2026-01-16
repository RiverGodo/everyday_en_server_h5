<template>
  <div>
    <div
      :class="
        item.camp_open_time !== null && item.camp_close_time !== null
          ? 'column-item-home'
          : 'column-item'
      "
      @click="tapChannel()"
    >
      <img class="icon" :src="item.icon_url">
      <!-- <div v-if="{{item.is_buy == 1}}" class='detail-price-hasbuy'>订阅</div> -->
      <!-- <div v-else class='detail-price-hasbuy'  style="color:#8c9095">未订阅</div> -->
      <div class="content">
        <div class="content-top">
          <div
            v-if="item.camp_open_time !== null && item.camp_close_time !== null"
          >
            <img
              v-if="
                comparetime(
                  item.on_sale_time,
                  item.camp_open_time,
                  item.camp_close_time
                ) == 1
              "
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype1.png"
            >
            <img
              v-if="
                comparetime(
                  item.on_sale_time,
                  item.camp_open_time,
                  item.camp_close_time
                ) == 2
              "
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype2.png"
            >
            <img
              v-if="
                comparetime(
                  item.on_sale_time,
                  item.camp_open_time,
                  item.camp_close_time
                ) == 3
              "
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype3.png"
            >
            <img
              v-if="
                comparetime(
                  item.on_sale_time,
                  item.camp_open_time,
                  item.camp_close_time
                ) == 4
              "
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype4.png"
            >
          </div>
          <div class="title">{{ item.name }}</div>
        </div>

        <div
          v-if="item.camp_open_time !== null && item.camp_close_time !== null"
          class="sub_titles"
        >
          <p>{{item.camp_open_time | datrfmt("YYYY/MM/DD") }} - {{ item.camp_close_time | datrfmt("YYYY/MM/DD") }}</p>
        </div>
        <!-- <div class="info">已更新{{item.product_count}}期 | {{item.buy_count}}人订阅 | {{item.price}}元</div> -->
        <div class="detail">
          <p class="detailItem people-number"
            >{{ item.user_count }}人订阅</p
          >
          <p class="detailItem detail-text">更新{{ item.issue }}期</p>
          <div class="detailItem" v-if="item.is_buy == 0">
            <div
              v-if="item.price != 0 && item.is_buy == 0 && isAndroid"
              class="detail-price-content"
            >
              <p class="detail-price-float">{{ getFloat(item.price) }}</p>
              <p class="detail-price-int">￥{{ getInt(item.price) }}</p>
              <p
                class="detail-original-price"
                v-if="item.price < item.original_price"
                >￥{{ fixed2(item.original_price) }}</p
              >
            </div>
            <div
              v-else-if="item.price == 0 && item.is_buy == 0"
              class="detailItem detail-price-free"
              >免费</div
            >
          </div>
          <div class="detailItem oreadyOrder" v-else>
            已订阅
          </div>
        </div>
      </div>

      <!-- <div class="button-container">
    <div v-if="{{item.is_buy == 0}}" class="subscribe-button" catchtap="handleSubscribe">
      <text class="subscribe-text">＋ 订阅</text>
    </div>
    <div v-else class="subscribe-button subscribe-button-subscribed">
      <text class="subscribe-text subscribe-text-subscribed">已订阅</text>
    </div>
  </div> -->
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      show_illegal_video: true
    };
  },
  props: {
    item: {
      type: Object
    },
    isShowTag: {
      type: Boolean
    },
    canClick: {
      type: Boolean
    },
    redirectTo: {
      type: Number,
      default: 0
    },
    isAndroid: {
      type: Boolean,
      default: true
    },
    cssType: {
      type: Number,
      default: 0
    }
  },
  methods: {
    comparetime(startime, secondtime, endtime) {
      // startime 开售时间
      // secondtime 开营时间
      // endtime 结营时间
      var dates = new Date();
      if (dates < new Date(startime)) {
        return 1;
      } else if (new Date(startime) < dates && dates < new Date(secondtime)) {
        return 2;
      } else if (new Date(secondtime) < dates && dates < new Date(endtime)) {
        return 3;
      } else {
        return 4;
      }
    },
    getInt(num) {
      return parseInt(num);
    },

    getFloat(num) {
      var numstr = parseFloat(num).toFixed(2) - parseInt(num);
      numstr = numstr * 100;
      numstr = Math.round(numstr);
      if (numstr.toString().length == 1) {
        numstr = "0" + numstr;
      }
      return "." + numstr;
    },

    fixed(num) {
      return num.toFixed(0);
    },
    fixed2(num) {
      return parseFloat(num).toFixed(2);
    },
    tapChannel(){
      // console.log(this.item.package_id);
      
      if (this.redirectTo == 1) {
        this.$router.push({
          name:"column",
          query:{
            package_id:this.item.package_id
          }
        })
      }else{
        this.$router.push({
          name:"column",
          query:{
            package_id:this.item.package_id
          }
        })
      }
    }
  },
  mounted() {
    // console.log(this.item);
  }
};
</script>

<style lang="less" scoped>

/* components/columnItem/columnItem.wxss */

.column-item {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.9rem;
  padding: 0.2rem 0.1rem 0.15rem 0.1rem;
  border-bottom: 1px solid #f5f5f5;
  margin-left: 0.15rem;
  margin-right: 0rem;
  box-sizing: border-box;
  width: 3.45rem;
  border-radius: 0.025rem;
  background: #ffffff;
  box-shadow: 0 0 0.05rem 0 rgba(235,235,235,0.60);
  margin: 0 auto;
  margin-top: 0.1rem;
}

.column-item-home {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 1.13rem;
  padding: 0.2rem 0.1rem 0.2rem 0.1rem;
  border-bottom: 1px solid #f5f5f5;
  margin-left: 0.15rem;
  margin-right: 0rem;
  box-sizing: border-box;
  width: 3.45rem;
  border-radius: 0.025rem;
  background: #ffffff;
  box-shadow: 0 0 0.05rem 0 rgba(235,235,235,0.60);
  margin: 0 auto;
  margin-top: 0.1rem;
}

.column-item:active {
  opacity: 0.5;
}

.icon {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  margin-right: 0.1rem;
}

.content {
  display: flex;
  flex: 1;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
}

.title {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  opacity: 0.8;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
}

.info {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.button-container {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  width: 0.65rem;
}

.subscribe-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 0.5rem;
  height: 0.18rem;
  border-radius: 0.1rem;
  border: 1px  solid #f5a623;
}

.subscribe-button-subscribed {
  border: 1px  solid #bdbfc2;
}

.subscribe-text {
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
}

.subscribe-text-subscribed {
  color: #8c9095;
}

.detail {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
}
.detailItem{
  flex: 1;
}

.detail-text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.detail-price-content {
  flex-grow: 2;
  display: flex;
  flex-direction: row-reverse;
  align-items: flex-end;
  text-align: right;
}

.detail-price-free {
  font-size: 0.1rem;
  color: #62bb00;
  letter-spacing: 0;
}

.detail-price-hasbuy {
  position: absolute;
  right: 0;
  top: 0;
  font-size: 0.1rem;
  color: #62bb00;
  letter-spacing: 0;
}

.detail-price-int {
  font-size: 0.16rem;
  color: #f16b31;
  letter-spacing: 0.005rem;
}

.detail-price-float {
  font-size: 0.1rem;
  color: #f16b31;
  letter-spacing: 0.005rem;
  margin-bottom: 0.02rem;
}

.detail-original-price {
  margin-left: 0.05rem;
  margin-bottom: 0.02rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  text-decoration: line-through;
}

.oreadyOrder{
  color: #62bb00;
  font-size: 0.16rem;
  text-align: right;
}
.sub_titles{
  font-family: PingFangSC-Regular;
  font-size: 0.12rem;
  color: #8C9095;
  letter-spacing: 0;
}
.people-number{
  font-family: PingFangSC-Regular;
  font-size: 0.1rem;
  color: #8C9095;
  letter-spacing: 0;
}
.content-top img{
  width: 0.34rem;
  height: 0.15rem;
  margin-right: 0.05rem;
}

.content-top{
  display: flex;
  align-items: center;
}

</style>
