<template>
  <div>
    <div v-if="item.element_type_index == 1" class="second">
      <div
        :class="
          item.camp_open_time !== null && item.camp_close_time !== null
            ? 'column-item-home'
            : 'column-item'
        "
        @click="tapChannel"
      >
        <img class="icon" :src="item.icon_url" />
        <div class="content">
          <div class="content-top">
            <div
              v-if="
                item.camp_open_time !== null && item.camp_close_time !== null
              "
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
              />
              <img
                v-if="
                  comparetime(
                    item.on_sale_time,
                    item.camp_open_time,
                    item.camp_close_time
                  ) == 2
                "
                src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype2.png"
              />
              <img
                v-if="
                  comparetime(
                    item.on_sale_time,
                    item.camp_open_time,
                    item.camp_close_time
                  ) == 3
                "
                src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype3.png"
              />
              <img
                v-if="
                  comparetime(
                    item.on_sale_time,
                    item.camp_open_time,
                    item.camp_close_time
                  ) == 4
                "
                src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype4.png"
              />
            </div>
            <div class="title">{{ item.name }}</div>
          </div>
          <div
            v-if="item.camp_open_time !== null && item.camp_close_time !== null"
            class="sub_titles"
          >
            <p>{{ item.camp_open_time }}-{{ item.camp_close_time }}</p>
          </div>
          <!-- <div class="info">已更新{{item.product_count}}期 | {{item.buy_count}}人订阅 | {{item.price}}元</div> -->
          <div class="detail">
            <!-- <div v-if="{{item.price != 0 && item.is_buy == 0&&isAndroid}}" class='detail-price-content'>
        <p class='detail-price-int' >￥{{getInt(item.price)}}</p>
        <p class='detail-price-float' >{{getFloat(item.price)}}</p>
        <p class='detail-original-price' v-if="{{item.price < item.original_price}}">￥{{fixed2(item.original_price)}}</p>
      </div>
      <div v-else-if="{{item.price == 0 && item.is_buy == 0}}" class='detail-price-free'>免费</div>
      <div v-else-if="{{item.is_buy == 1}}" class='detail-price-hasbuy'>已订阅</div>
      <div v-else class='detail-price-hasbuy'  style="color:#8c9095">未订阅</div>
      <p class="people-number">{{item.user_count}}人订阅</p>
      <p class='detail-p'>更新{{item.issue}}期</p> -->
            <p class="detailItem people-number">{{ item.user_count }}人订阅</p>
            <p class="detailItem detail-p">更新{{ item.issue }}期</p>
            <div class="detailItem" v-if="item.is_buy == 0 && isAndroid">
              <div v-if="item.price != 0" class="detail-price-content">
                <p
                  class="detail-original-price"
                  v-if="item.price < item.original_price"
                >
                  ￥{{ fixed2(item.original_price) }}
                </p>
                <p class="detail-price-int">￥{{ getInt(item.price) }}</p>
                <p class="detail-price-float">{{ getFloat(item.price) }}</p>
              </div>
              <div
                v-else-if="item.price == 0"
                class="detailItem detail-price-free"
              >
                免费
              </div>
            </div>
            <div class="detailItem oreadyOrder" v-else>已订阅</div>
          </div>
        </div>
        <!-- <div class="button-container">
    <div v-if="{{item.is_buy == 0}}" class="subscribe-button" catchtap="handleSubscribe">
      <p class="subscribe-p">＋ 订阅</p>
    </div>
    <div v-else class="subscribe-button subscribe-button-subscribed">
      <p class="subscribe-p subscribe-p-subscribed">已订阅</p>
    </div>
  </div> -->
      </div>
    </div>
    <div v-else class="first">
      <div
        class="product_item"
        @click="tapItem"
        v-if="show_illegal_video ? true : item.element_type_index !== 3"
      >
        <img class="cover" :src="item.cover_img" />
        <!-- {{item.cover_img}} -->
        <img
          class="iconCover"
          v-if="
            item.element_type_index == 1 || item.element_type_index == 2
              ? false
              : true
          "
          :src="
            item.element_type_index == 3
              ? 'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video.png'
              : 'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/audio.png'
          "
        />
        <div class="content">
          <div class="title">{{ item.name }}</div>
          <div class="sub_title">{{ item.short_desc }}</div>
          <div class="detail">
            <div class="detailItem tag_border">
              <p class="tag_text">{{ item.element_type }}</p>
            </div>
            <div class="detailItem state">{{ item.user_count }}人阅读</div>
            <!-- <p class="state" style='margin-left:0.1rem'>{{DTC.datetime_to_date_minute(item.on_sale_time)}}</p> -->
            <div
              v-if="item.price != 0 && isAndroid"
              class="detailItem detail-price-content"
            >
              <p class="detail-price-float">{{ getFloat(item.price) }}</p>
              <p class="detail-price-int">￥{{ getInt(item.price) }}</p>
            </div>
            <div
              v-else-if="item.price == 0 && isAndroid"
              class="detailItem detail-price-free"
            >
              免费
            </div>
            <div v-else class="detailItem detail-price-free"></div>
          </div>
          <!-- <div class="detail" v-if="{{item.is_try_view == 1}}">
      <div class="tag_border_green">
        <p class="tag_text_green">试看</p>
      </div>

      <p class="state">{{item.package_name}}</p>
    </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as DTC from "../../src/libs/datetimeConverter";
import * as NC from "../../src/libs/numConverter";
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
        if (this.redirectTo == 1) {
          this.$router.push({
          name:"column",
          query:{
            package_id:this.item.package_id
          }
        })
        } else {
          this.$router.push({
          name:"column",
          query:{
            package_id:this.item.package_id
          }
        })
        }
    },
    tapItem() {
      if (this.item.is_try_view == 1) {
        this.$router.push({
          name: "product",
          query: {
            product_id: this.item.product_id,
            package_id: this.item.package_id
          }
        });
      } else {
        if (this.item.is_buy == 0) {
          if (this.item.packages && this.item.packages.length == 1) {
            this.$router.push({
              name: "column",
              query: {
                package_id: this.item.packages[0].package_id
              }
            });
          } else {
            this.$router.push({
              name: "buyProduct",
              query: {
                product_id: this.item.product_id,
                package_id: this.item.package_id
              }
            });
          }
        } else {
          this.$router.push({
            name: "product",
            query: {
              product_id: this.item.product_id,
              package_id: this.item.package_id
            }
          });
        }
      }
    }
  },
  mounted() {
    // console.log(this.item);
  }
};
</script>

<style>

.product_item {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.96rem;
  padding: 0.15rem 0.1rem 0.15rem 0.1rem;
  /* border-top: 0.01rem solid #f5f5f5; */
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  box-sizing: border-box;
  width: 3.45rem;
  border-radius: 0.025rem;
  background: #ffffff;
  box-shadow: 0 0 0.05rem 0 rgba(235,235,235,0.60);
  margin: 0 auto;
  margin-top: 0.1rem;
}

.product_item:active {
  opacity: 0.5;
}

.cover {
  width: 1.1rem;
  height: 0.66rem;
  margin-right: 0.1rem;
  border-radius: 0.05rem;
}

.iconCover {
  position: absolute;
  width: 0.25rem;
  height: 0.25rem;
  left: 0.55rem;
  top: 0.355rem;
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

.sub_title {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  font-size: 0.12rem;
  color: #8c9095;
  letter-spacing: 0;
}

.detail {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.detail .money{
  font-family: PingFangSC-Medium;
  font-size: 0.16rem;
  color: #F16B31;
  letter-spacing: 0.01rem;
}
.detailItem{
  flex:1;
  font-size: 0.1rem;
}
.state {
  flex-grow: 1.5;
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  text-align: left;
  /* width: 2.5rem; */
}

.tag_border {
  border-radius: 0.02rem;
  overflow: hidden;
}

.tag_border_green {
  width: 0.25rem;
  display: flex;
  background: rgba(98,187,0,0.10);
  border-radius: 0.02rem;
  padding: 0rem 0.05rem;
  overflow: hidden;
  margin-right: 0.05rem;
}

.tag_text {
  float: left;
  padding:0.005rem 0.025rem;
  text-align: center;
  line-height: 1.5;
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
  background: rgba(245, 166, 35, 0.10);
}

.tag_text_green {
  font-size: 0.1rem;
  color: #62BB00;
  letter-spacing: 0;
}

.detail-price-content {
  display: flex;
  flex-direction: row-reverse;
  align-items: flex-end;
}

.detail-price-free {
  font-size: 0.15rem;
  color: #62bb00;
  letter-spacing: 0;
  text-align: right;
}

.detail-price-hasbuy {
  font-size: 0.15rem;
  color: #62bb00;
  letter-spacing: 0;
}

.detail-price-int {
  font-size: 0.16rem;
  color: #f16b31;
  letter-spacing: 0.01rem;
}

.detail-price-float {
  font-size: 0.1rem;
  color: #f16b31;
  letter-spacing: 0.01rem;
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



.second .column-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.9rem;
  padding: 0.2rem 0.1rem 0.2rem 0.1rem;
  border-bottom: 0.01rem solid #f5f5f5;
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

.second .column-item-home {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 1.13rem;
  padding: 0.2rem 0.15rem 0.15rem 0.1rem;
  border-bottom: 0.01rem solid #f5f5f5;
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

.second .column-item:active {
  opacity: 0.5;
}

.second .icon {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  margin-right: 0.1rem;
}

.second .content {
  display: flex;
  flex: 1;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
}

.second .title {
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

.second .info {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.second .button-container {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  width: 0.65rem;
}

.second .subscribe-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 0.5rem;
  height: 0.18rem;
  border-radius: 0.1rem;
  border: 0.01rem solid #f5a623;
}

.second .subscribe-button-subscribed {
  border: 0.01rem solid #bdbfc2;
}

.second .subscribe-text {
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
}

.second .subscribe-text-subscribed {
  color: #8c9095;
}

.second .detail {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
}

.second .detail-text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.second .detail-price-content {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
}

.second .detail-price-free {
  font-size: 0.1rem;
  color: #62bb00;
  letter-spacing: 0;
}

.second .detail-price-hasbuy {
  font-size: 0.1rem;
  color: #62bb00;
  letter-spacing: 0;
}

.second .detail-price-int {
  font-size: 0.16rem;
  color: #f16b31;
  letter-spacing: 0.01rem;
}

.second .detail-price-float {
  font-size: 0.1rem;
  color: #f16b31;
  letter-spacing: 0.01rem;
  margin-bottom: 0.02rem;
}

.second .detail-original-price {
  margin-left: 0.05rem;
  margin-bottom: 0.02rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  text-decoration: line-through;
}
.second .sub_titles{
  font-family: PingFangSC-Regular;
  font-size: 0.12rem;
  color: #8C9095;
  letter-spacing: 0;
}
.second .people-number{
  font-family: PingFangSC-Regular;
  font-size: 0.1rem;
  color: #8C9095;
  letter-spacing: 0;
}
.second .content-top img{
  width: 0.34rem;
  height: 0.15rem;
  margin-right: 0.05rem;
}

.second .content-top{
  display: flex;
  align-items: center;
}
.oreadyOrder{
  text-align: right;
  color: #62bb00;
  font-size: 0.14rem;
}


</style>
