<template>
  <div>
    <div
      :class="
        newcssType == 0 ? 'product_item' : 'product_item new_product_item'
      "
      @click="tapItem"
      v-if="show_illegal_video ? true : item.type !== 2"
    >
      <div class="imgWrapper">
        <img class="cover" :src="item.cover_img" />
        <img
          class="icon"
          v-if="item.type == 1 ? false : true"
          :src="
            item.type == 2
              ? 'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video.png'
              : 'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/audio.png'
          "
        />
      </div>
      <div class="content">
        <div class="contentItem title">{{ item.product_name }}</div>
        <div class="contentItem sub_title">{{ item.product_short_desc }}</div>
        <div class="contentItem detail" v-if="item.is_try_view == -1">
          <div
            v-if="isShowTag && item.package_id != 0"
            class="detailItem tag_border"
          >
            <p class="tag_text">{{ item.package_type }}</p>
          </div>
          <div v-else class="detailItem tag_border">
            <p class="tag_text"></p>
          </div>
          <div
            class="detailItem state"
            :style="
              item.is_buy != 0 && !item.is_buy
                ? 'text-align:right'
                : 'text-align:left'
            "
          >
            {{ item.read_count }}人阅读
          </div>
          <div class="detailItem" v-if="item.is_buy == 0">
            <!-- {{item.price}}-{{item.is_buy}}-{{isAndroid}} -->
            <div
              v-if="item.price != 0 && item.is_buy == 0 && isAndroid"
              class="detail-price-content"
            >
              <p class="detail-price-float">{{ getFloat(item.price) }}</p>
              <p class="detail-price-int">￥{{ getInt(item.price) }}</p>
              <p
                class="detail-original-price"
                v-if="item.price < item.original_price"
              >
                ￥{{ fixed2(item.original_price) }}
              </p>
            </div>
            <div
              v-else-if="item.price == 0 && item.is_buy == 0"
              class="detailItem detail-price-free"
            >
              免费
            </div>
            <div v-else class="detailItem detail-price-free"></div>
          </div>
          <div class="detailItem oreadyOrder" v-if="item.is_buy == 1">
            已订阅
          </div>
          <!-- <p class="state" style='margin-left:0.1rem'>{{DTC.datetime_to_date_minute(item.update_time)}}</p> -->
          <!-- <div class="detailItem"> -->
          <!-- <div v-if="{{item.price != 0 && item.is_buy == 0 && isAndroid}}" class='detailItem detail-price-content'>
          <p class='detail-price-int'>￥{{NC.getInt(item.price)}}</p>
          <p class='detail-price-float'>{{NC.getFloat(item.price)}}</p>
          <p class='detail-original-price' v-if="{{item.price < item.original_price}}">
            ￥{{NC.fixed2(item.original_price)}}
          </p>
        </div>
        <div v-else-if="{{item.price == 0 && item.is_buy == 0}}" class='detailItem detail-price-free'>免费</div>
        <div v-else-if="{{item.is_buy == 1}}" class='detailItem detail-price-hasbuy'>已订阅</div> -->

          <!-- <div v-else class='detailItem detail-price-hasbuy' style="color:#8c9095">未订阅</div> -->
          <!-- </div> -->
        </div>
        <div class="detail" v-if="item.is_try_view == 1">
          <div class="tag_border_green">
            <p class="tag_text_green">试看</p>
          </div>
          <p class="state">{{ item.package_name }}</p>
        </div>
      </div>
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
    newcssType: {
      type: Number,
      default: 0
    }
  },
  methods: {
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
    //   console.log(this.item);
  }
};
</script>

<style lang="less" scoped>
/* components/productItem/productItem.wxss */

.product_item {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.96rem;
  padding: 0.15rem 0.1rem 0.15rem 0rem;
   border-top: 1px solid #f5f5f5;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  box-sizing: border-box;
}

.product_item:active {
  opacity: 0.5;
}

.cover {
  width: 1.1rem;
  height: 0.66rem;
  margin-right: 0.1rem;
}

.icon {
  position: absolute;
  width: 0.25rem;
  height: 0.25rem;
  left: 0.575rem;
  top: 0.355rem;
}

.content {
  display: flex;
  height: 0.66rem;
  flex-direction: column;
  width: 100%;
  /* justify-content: space-between; */
}
.content .contentItem{
  flex: 1;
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
  line-height: 2;
  color: #8c9095;
  letter-spacing: 0;
}

.detail {
  width: 100%;
  display: flex;
  align-items: center;
}
.detail .detailItem{
  flex: 1;
}

.state {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.tag_border {
  display: flex;
  border-radius: 0.02rem;
  /* padding: 0rem 0.05rem; */
  overflow: hidden;
  margin-right: 0.05rem;
}

.tag_border_green {
  width: 0.25rem;
  display: flex;
  background: rgba(98,187,0,0.10);
  border-radius: 0.02rem;
  /* padding: 0rem 0.05rem; */
  overflow: hidden;
  margin-right: 0.05rem;
}

.tag_text {
  padding: 0rem 0.05rem;
  font-size: 0.1rem;
  color: #f5a623;
  background: rgba(245, 166, 35, 0.10);
  letter-spacing: 0;
}

.tag_text_green {
  font-size: 0.1rem;
  color: #62BB00;
  letter-spacing: 0;
}

.new_product_item{
  width: 3.45rem;
  background: #FFFFFF;
  box-shadow: 0 0 0.05rem 0 rgba(235,235,235,0.60);
  border-radius: 0.05rem;
  margin: 0 auto;
  margin-top: 0.1rem;
  padding: 0.2rem 0.15rem;
}


.detail .detail-text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.detail .detail-price-content {
  display: flex;
  flex-direction: row-reverse;
  align-items: flex-end;
  
}

.detail .detail-price-free {
  flex-grow: 2;
  font-size: 0.16rem;
  color: #62bb00;
  letter-spacing: 0;
  text-align: right;
}

.detail .detail-price-hasbuy {
  font-size: 0.16rem;
  color: #62bb00;
  letter-spacing: 0;
  text-align: right;
}

.detail .detail-price-int {
  font-size: 0.16rem;
  color: #f16b31;
  letter-spacing: 0.005rem;
}

.detail .detail-price-float {
  font-size: 0.1rem;
  color: #f16b31;
  letter-spacing: 0.005rem;
  margin-bottom: 0.02rem;
}

.detail .detail-original-price {
  margin-left: 0.05rem;
  margin-bottom: 0.02rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  text-decoration: line-through;
}
.detail .sub_titles{
  font-family: PingFangSC-Regular;
  font-size: 0.12rem;
  color: #8C9095;
  letter-spacing: 0;
}
.detail .people-number{
  font-family: PingFangSC-Regular;
  font-size: 0.1rem;
  color: #8C9095;
  letter-spacing: 0;
}
.detail .content-top image{
  width: 0.34rem;
  height: 0.15rem;
  margin-right: 0.05rem;
}

.detail .content-top{
  display: flex;
  align-items: center;
}
.oreadyOrder{
  text-align: right;
  color: #62bb00;
  font-size: 0.14rem;
}
</style>
