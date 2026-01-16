<template>
  <div>
    <div
      class="page-buy-wrap"
      :style="
        is_can_single_buy == 0
          ? 'padding-bottom:1rem'
          : 'padding-bottom:2rem'
      "
    >
      <div class="buy-header">
        <img class="banner" :src="cover_img" />
        <div class="buy-header-content">
          <div class="class-header-title">{{ product_name }}</div>
          <div class="class-header-desc">{{ product_short_desc }}</div>
        </div>
        <div class="detail">
          <!-- <rich-p class="ql-editor" nodes="{{detail}}"></rich-p> -->
          <div v-html="detail"></div>
        </div>
        <div class="buy-header-info-content">
          <p>{{ read_count }}人阅读</p>
          <!-- <p>{{ datetime_to_date_minute(update_time) }}</p> -->
        </div>
      </div>

      <div class="column-body" v-if="packages.length > 0">
        <div class="buy-body-header">相关专栏</div>
        <column-item
          v-for="(item, index) in packages"
          :key="index"
          :item="item"
          :cssType="1"
          :redirectTo="1"
        />
      </div>

      <div class="column-footer" v-if="is_can_single_buy == 1 && price == 0 && is_buy != 1">
        <button class="column-footer-btn" @click="buy">免费获取</button>
      </div>

      <div class="column-footer2" v-if="is_can_single_buy == 1 && price != 0 && is_android">
        <div class="column-footer-price-content">
          <p class="column-footer-price">价格：￥{{ fixed2(price) }}</p>
          <p
            class="column-footer-price-original"
            v-if="price < original_price"
          >{{ fixed2(original_price) }}</p>
        </div>
        <button class="column-footer-btn2" @click="buy">购买文章</button>
      </div>
      <div class="column-footer2" v-if="is_can_single_buy == 1 && price != 0 && !is_android">
        <div style="flex:1">
          <button open-type="contact" plain="true" class="contact-ios">
            <div class="column-footer-price-content-ios">
              <img class="zixun" src="https://sfile.tledu100.com/yytfk/wxa/imgs/zixun.png" />
              <p class="p">咨询</p>
            </div>
          </button>
        </div>
        <div class="column-footer-btn2-ios">根据相关规定，ios不支持课程购买</div>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import ColumnItem from "../../../components/ColumnItem";
export default {
  name: "buyProduct",
  data() {
    return {
      package_id: 0,
      product_id: 0,
      product_name: "",
      product_short_desc: "",
      cover_img: "",
      product_desc: "",
      exercise_id: 0,
      is_android: true,
      is_can_single_buy: 0,
      detail: "",
      read_count: 0,
      update_time: "0000/00/00",
      packages: [],
      original_price: 0,
      is_buy: 0,
      price: 0
    };
  },
  methods: {
    init() {
      api
        .getProductDetail({
          product_id: this.product_id
        })
        .then(res => {
          if (res.msg.detail) {
            res.msg.detail = res.msg.detail.replace(/<img/g, '<img style="width: 100%"')
          }
          this.product_id = res.msg.product_id;
          this.product_name = res.msg.product_name;
          this.product_short_desc = res.msg.product_short_desc;
          this.cover_img = res.msg.cover_img;
          this.product_desc = res.msg.product_desc;
          this.exercise_id = res.msg.exercise_id;
          this.is_can_single_buy = res.msg.is_can_single_buy;
          this.detail = res.msg.detail;
          this.read_count = res.msg.read_count;
          this.update_time = res.msg.update_time;
          this.packages = res.msg.packages;
          this.original_price = res.msg.original_price;
          this.is_buy = res.msg.is_buy;
          this.price = res.msg.price;
          // 埋点
          TDAPP.onEvent(`进入文章${this.product_id}`);
        });
    },
    datetime_to_date_minute(datetime) {
      var date = getDate(datetime);
      var hour = date.getHours().toString();
      if (hour.toString().length == 1) {
        hour = "0" + hour;
      }
      var minute = date.getMinutes().toString();
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      if (Math.abs(getDate() - date) < 3600 * 1000) {
        return "刚刚";
      } else if (Math.abs(getDate() - date) < 24 * 3600 * 1000) {
        return (
          parseInt(Math.abs(getDate() - date) / (3600 * 1000)).toString() +
          "小时前"
        );
      } else if (Math.abs(getDate() - date) < 72 * 3600 * 1000) {
        return (
          parseInt(Math.abs(getDate() - date) / (24 * 3600 * 1000)).toString() +
          "天前"
        );
      } else {
        return (
          date.getMonth() + 1 + "-" + date.getDate() + " " + hour + ":" + minute
        );
      }
    },
    fixed2(num) {
      return parseFloat(num).toFixed(2);
    },
    buy() {
      if (this.price != 0) {
        api.getWebSign({ related_id: this.product_id, type: 2 }).then(res => {
          if (res.res_code == 1) {
            this.payWX(res.msg);
          } else {
            alert(res.msg);
          }
        });
      } else {
        TDAPP.onEvent(`点击免费获取文章${this.product_id}`);
        api
          .buyFree({
            related_id: this.product_id,
            type: 2
          })
          .then(res => {
            window.location.href =
              window.location.href.split("/buyProduct")[0] +
              "/product?product_id=" +
              this.product_id +
              "&package_id=" +
              this.package_id;
          });
      }
    },
    payWX(res3) {
      if (typeof WeixinJSBridge == "undefined") {
        if (document.addEventListener) {
          document.addEventListener(
            "WeixinJSBridgeReady",
            onBridgeReady,
            false
          );
        } else if (document.attachEvent) {
          document.attachEvent("WeixinJSBridgeReady", onBridgeReady);
          document.attachEvent("onWeixinJSBridgeReady", onBridgeReady);
        }
      } else {
        this.onBridgeReady(res3);
      }
    },
    onBridgeReady(res2) {
      var vm = this;
      let p = {
        appId: res2.appId, //公众号名称，由商户传入
        timeStamp: res2.timeStamp, //时间戳，自1970年以来的秒数
        nonceStr: res2.nonceStr, //随机串
        package: res2.package,
        signType: "MD5", //微信签名方式：
        paySign: res2.paySign //微信签名
      };
      WeixinJSBridge.invoke("getBrandWCPayRequest", p, function(res) {
        if (res.err_msg == "get_brand_wcpay_request:ok") {
          //  vm.$router.push({
          //     name:"product",
          //     query:{
          //       product_id:vm.product_id,
          //       package_id:vm.package_id
          //     }
          //   })
          window.location.href =
            window.location.href.split("/buyProduct")[0] +
            "/product?product_id=" +
            vm.product_id +
            "&package_id=" +
            vm.package_id;
          if (res.data.voucherData.voucherData.res_code == -1) {
            if (res.data.voucherData.voucherData.data != -1) {
              alert(res.data.voucherData.voucherData.msg);
            }
          } else {
            // window.location.reload();
            // window.location.href = window.location.href
            // vm.$router.push({
            //   name:"product",
            //   query:{
            //     product_id:vm.product_id,
            //     package_id:vm.package_id
            //   }
            // })
            window.location.href =
              window.location.href.split("/buyProduct")[0] +
              "/product?product_id=" +
              vm.product_id +
              "&package_id=" +
              vm.package_id;
          }
        } else {
          alert("支付失败");
        }
      });
    }
  },
  components: {
    ColumnItem
  },
  mounted() {
    this.product_id = this.$route.query.product_id;
    this.init();
    // if (this.$route.query.urltype == 2) {
    //   this.$router.push({
    //     name:"home"
    //   })
    // }
    // console.log(window.location.href.split('/buyProduct'));
  }
};
</script>

<style lang="less" scoped>
/* pages/buyProduct/buyProduct.wxss */

.page-buy-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

/** header **/

.buy-header {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding-bottom: 0.4rem;
  img{
    width: 100%;
  }
}

.banner {
  width: 100%;
}

.buy-header-content {
  display: flex;
  justify-content: center;
  flex-direction: column;
  padding: 0.3rem 0.15rem;
}

.class-header-title {
  text-align: center;
  font-size: 0.24rem;
  color: #030303;
  letter-spacing: 0.0067rem;
}

.class-header-desc {
  text-align: center;
  margin-top: 0.1rem;
  font-size: 0.14rem;
  color: #8c9095;
  letter-spacing: 0;
}

.buy-header-info-content {
  display: flex;
  justify-content: space-between;
  flex-direction: row;
  padding: 0rem 0.15rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  margin-top: 0.1rem;
}

.detail {
  padding: 0rem 0.15rem;
  overflow: hidden;
  text-align: justify;
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
  line-height: 0.3rem;
}

/** body **/
.buy-body {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.buy-body-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding-left: 0.15rem;
  height: 0.36rem;
  background: #eee;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0.01rem;
}

/** footer **/

.column-footer {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  left: 0;
  bottom: 0;
  background: #fff;
  width: 100%;
  height: 0.5rem;
  border-top: 1px solid #f5f5f5;
}

.column-footer-btn {
  font-size: 0.15rem;
  width: 2.5rem;
  background: #f5a623;
  color: #fff;
  letter-spacing: 0.0054rem;
  height: 0.4rem;
}

.column-footer-btn:active {
  opacity: 0.5;
}

.column-footer2 {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-left: 0.2rem;
  padding-right: 0.1rem;
  box-sizing: border-box;
  position: fixed;
  left: 0;
  bottom: 0;
  background: #fff;
  width: 100%;
  height: 0.5rem;
  border-top: 1px solid #f5f5f5;
}

.column-footer-price-content {
  flex: 1;
  display: flex;
  flex-direction: row;
  align-items: flex-end;
}

.column-footer-price {
  font-size: 0.15rem;
  color: #030303;
  letter-spacing: 0.005rem;
}

.column-footer-price-original {
  margin-left: 0.05rem;
  margin-bottom: 0.02rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  text-decoration: line-through;
}

.column-footer-btn2 {
  font-size: 0.15rem;
  width: 1.6rem;
  background: #f5a623;
  color: #fff;
  letter-spacing: 0.0054rem;
  height: 0.4rem;
  border-radius: 0.05rem;
}

.contact-ios {
  margin-left: -0.11rem;
  width: 0.54rem;
  height: 0.5rem;
  float: left;
  border: rgba(53, 53, 53, 0) !important;
}
.column-footer-price-content-ios {
  display: flex;
  flex-direction: column;
  text-align: center;
  width: 0.275rem;
}
.column-footer-price-content-ios .zixun {
  width: 0.275rem;
  margin-top: 0.03rem;
  height: 0.275rem;
}
.column-footer-price-content-ios .text {
  font-size: 0.115rem;
  line-height: 0.18rem;
}

.column-footer-btn2-ios {
  font-size: 0.12rem;
  width: 2.4rem;
  background: #f7f7f7;
  color: #939297;
  text-align: center;
  letter-spacing: 0.0054rem;
  float: right;
  height: 0.34rem;
  line-height: 0.34rem;
  border-radius: 0.91rem;
  border: 1px solid #f7f7f7;
}
</style>
