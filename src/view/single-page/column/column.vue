<template>
  <div>
    <!-- <button @click="test">测试埋点</button> -->
    <div
      class="page-column-wrap"
      :style="msg.is_buy == 0 ? 'padding-bottom:1rem' : 'padding-bottom:0rem'"
    >
      <div class="column-header">
        <img class="banner" :src="msg.cover_img" mode="aspectFill" />
        <div class="column-header-content">
          <div class="class-header-title">{{ msg.name }}</div>
          <div class="class-header-desc">{{ msg.short_desc }}</div>
          <div
            class="class-header-info"
            v-if="!msg.is_show_pre"
          >已更新{{ msg.product_count }}期 | {{ msg.buy_count }}人订阅</div>
          <div
            class="class-header-info"
            v-if="msg.is_show_pre"
          >已更新{{ msg.product_count }}期 | {{ msg.sub_count }}人预约</div>
        </div>
      </div>

      <div class="column-body">
        <div class="column-body-header">简介</div>

        <div class="column-body-detail">
          <div class="detail" :style="msg.isShowExpandBtn ? 'max-height:2.8rem ' : ''">
            <!-- <rich-text class="ql-editor" nodes="{{detail}}"></rich-text> -->
            <div v-html="msg.detail"></div>
          </div>
          <div class="mask" :style="msg.isShowExpandBtn ? 'display:flex' : 'display:none'"></div>
          <div class="expandBtn" @click="hanldeExpand">
            <p>{{ msg.isShowExpandBtn ? "显示全部" : "收起" }}</p>
          </div>
        </div>

        <div class="column-body-header">目录</div>
        <div class="column-body-content">
          <div class="column-list">
            <product-item
              v-for="(item, index) in msg.products"
              :key="index"
              :item="item"
              :isShowTag="false"
              :canClick="msg.is_buy != 0"
              bindtryview="ontryview"
              bindtrybuy="ontrybuy"
              :newcssType="1"
            />
          </div>
        </div>
      </div>

      <div class="column-footer" v-if="msg.is_buy == 0 && msg.price == 0">
        <button class="column-footer-btn" @click="buy">免费获取</button>
      </div>

      <div class="column-footer2" v-if="msg.is_buy == 0 && msg.price != 0 && msg.is_android">
        <div class="column-footer-price-content">
          <p class="column-footer-price">价格：￥{{ fixed2(msg.price) }}</p>
          <p
            class="column-footer-price-original"
            v-if="msg.price < msg.original_price"
          >{{ fixed2(msg.original_price) }}</p>
        </div>
        <button
          :class="
            msg.btnContent == '已预约' || msg.btnContent == '已结营'
              ? 'column-footer-btn2-subscribe column-footer-btn2'
              : 'column-footer-btn2'
          "
          @click="buy"
        >{{ msg.btnContent }}</button>
      </div>
      <div
        class="column-footer2"
        v-if="msg.is_buy == 0 && msg.price != 0 && msg.is_android == false"
      >
        <div style="flex:1">
          <button open-type="contact" plain="true" class="contact-ios">
            <div class="column-footer-price-content-ios">
              <img class="zixun" src="https://sfile.tledu100.com/yytfk/wxa/images/zixun.png" />
              <p class="p">咨询</p>
            </div>
          </button>
        </div>
        <div class="column-footer-btn2-ios">根据相关规定，ios不支持课程购买</div>
      </div>
      <div class="modal" v-if="msg.showModal">
        <div class="modal_container">
          <div style="position: absolute;right: -0.3rem;top: -0.3rem;" @click="close_modal">
            <img
              class="close_image"
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/gray_btn_close.png"
            />
          </div>
          <p class="modal_big_text">可试看内容</p>
          <p class="modal_text">{{ msg.is_android ? "更多内容请购买专栏后观看" : "ios不支持课程购买" }}</p>
          <div class="modal_button_container" :style="msg.is_android ? '' : 'width:100%'">
            <button
              type="primary"
              size="mini"
              class="try_view"
              :style="
                msg.is_android
                  ? 'width:2.4rem;margin-right:0.6rem'
                  : 'width:100%;margin-right:0'
              "
              @click="gotryview"
            >我要试看</button>
            <button
              type="primary"
              size="mini"
              :class="
                msg.btnContent == '已预约' || msg.btnContent == '已结营'
                  ? 'column-footer-btn2-subscribe buyBtn'
                  : 'buyBtn'
              "
              @click="buy"
              v-if="msg.is_android"
            >{{ msg.btnContent }}</button>
          </div>
        </div>
      </div>

      <div class="modal" v-if="msg.showModal2">
        <div class="modal_container" :style="msg.is_android ? 'height:3.6rem' : 'height:3rem'">
          <div style="position: absolute;right: -0.3rem;top: -0.3rem;" @click="close_modal">
            <img
              class="close_image"
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/gray_btn_close.png"
            />
          </div>
          <div class="lock_container">
            <img
              class="lock_image"
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/locked.png"
            />
            <div class="lock_text_container" v-if="msg.is_android">
              <p class="modal_big_text">付费内容</p>
              <p class="modal_text">请购买专栏后观看</p>
            </div>
            <div class="lock_text_container" v-else>
              <p class="modal_big_text">根据相关规定</p>
              <p class="modal_text">ios不支持课程购买</p>
            </div>
          </div>
          <div class="modal_button_container" v-if="msg.is_android">
            <button
              type="primary"
              size="mini"
              style="margin-right:0.6rem;width:2.4rem;background: #ffffff;color: #F5A623;border: 0.01rem solid #F5A623;"
              @click="close_modal"
            >下次再看</button>
            <button
              type="primary"
              size="mini"
              :class="
                msg.btnContent == '已预约' || msg.btnContent == '已结营'
                  ? 'column-footer-btn2-subscribe buyBtn'
                  : 'buyBtn'
              "
              @click="buy"
            >{{ msg.btnContent }}</button>
          </div>
        </div>
      </div>
      <div class="modal" v-if="msg.is_show_subscribe_modal">
        <div class="modal_container">
          <div style="position: absolute;right: -0.3rem;top: -0.3rem;" @click="close_modal">
            <img
              class="close_image"
              src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/gray_btn_close.png"
            />
          </div>
          <p class="modal_big_text_des">已预约</p>
          <p class="modal_text_des">
            开售时间为：{{
            msg.on_sale_time
            }}，到开售时间时，将向您的微信发送提示消息
          </p>
          <div class="modal_button_container">
            <button
              type="primary"
              size="mini"
              class="buyBtn"
              bind:tap="handleCloseSubscribeModal"
            >确定</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import ProductItem from "../../../components/ProductItem";
import * as api from "../../../api/data.js";
import moment from "moment";
export default {
  name: "column",
  data() {
    return {
      msg: {
        isShowExpandBtn: true,
        package_id: 1,
        name: "",
        short_desc: "",
        icon_url: "",
        cover_img: "",
        detail: "",
        price: 0,
        original_price: 0,
        product_count: 0,
        buy_count: 0,
        products: [],
        is_android: true,
        showModal: false,
        showModal2: false,
        tryviewItem: {},
        btnContent: "",
        is_subscribe: 0,
        is_show_pre: false, // 展示预约还是订阅
        is_show_subscribe_modal: false,
        canBuy: true,
        is_buy: 0
      }
    };
  },
  methods: {
    fixed2(num) {
      return parseFloat(num).toFixed(2);
    },
    handleTalkingdata(package_id, label) {
      let id = label;
      switch (package_id) {
        case 81:
          id = label ? label : "进入2020高考英语特训营页面";
          TDAPP.onEvent(id, id);
          break;
        case 86:
          id = label ? label : "进入2020高考数学特训营页面";
          TDAPP.onEvent(id, id);
          break;
        default:
          break;
      }
    },
    hanldeExpand() {
      this.msg.isShowExpandBtn = !this.msg.isShowExpandBtn;
    },
    close_modal() {
      this.msg.showModal = false;
      this.msg.showModal2 = false;
      this.msg.is_show_subscribe_modal = false;
    },
    gotryview() {
      this.$router.push({
        name: "product",
        query: {
          product_id: this.msg.tryviewItem.product_id,
          package_id: this.msg.tryviewItem.package_id
        }
      });
      this.close_modal();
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
          window.location.href = window.location.href;
          if (res.data.voucherData.voucherData.res_code == -1) {
            if (res.data.voucherData.voucherData.data != -1) {
              alert(res.data.voucherData.voucherData.msg);
            }
          } else {
            // window.location.reload();
            vm.handleTalkingdata(
              +this.$route.query.package_id,
              `成功交易${vm.msg.name}`
            );
            window.location.href = window.location.href;
            // vm.is_buy = 1,
            // vm.canBuy = true
          }
        } else {
          alert("支付失败");
        }
      });
    },
    buy(e) {
      // console.log(e.toElement.innerText);
      this.close_modal();
      let dataset = e.toElement.innerText;
      if (dataset === "已预约" || dataset === "已结营") {
        return;
      }
      if (dataset === "预约专栏") {
        api
          .subscribeCamp({ package_id: this.msg.package_id, subscribe_type: 1 })
          .then(res => {
            if (res.res_code == 1) {
              // 预约成功，修改按钮文字
              // 显示弹框
              (this.msg.btnContent = "已预约"),
                (this.msg.is_show_subscribe_modal = true);
            } else {
              alert("预约失败");
            }
          });

        return;
      }
      if (this.msg.price != 0) {
        if (!this.msg.canBuy) {
          return;
        }
        this.handleTalkingdata(
          +this.$route.query.package_id,
          `点击购买专栏${this.msg.package_id}`
        );
        this.msg.canBuy = false;

        api
          .getWebSign({
            related_id: this.msg.package_id,
            type: 1
          })
          .then(res => {
            // console.log(res);
            if (res.res_code == 1) {
              this.payWX(res.msg);
            } else {
              alert(res.msg);
            }
          });
      } else {
        TDAPP.onEvent(`点击免费获取专栏${this.msg.package_id}`);
        api.buyFree({ related_id: this.msg.package_id, type: 1 }).then(res => {
          alert("获取成功");
          this.msg.is_buy = 1;
        });
      }
    },
    async init() {
      await api
        .getChannelDetail({
          package_id: this.msg.package_id
        })
        .then(res => {
          // console.log(res);
          if (res.msg.detail) {
            res.msg.detail = res.msg.detail.replace(/<img/g, '<img style="width: 100%"')
          }
          let currentTimeStamp = new Date().getTime();
          let campCloseTimeStamp = new Date(res.msg.camp_close_time).getTime();
          let campOpenTimeStamp = new Date(res.msg.camp_open_time).getTime();
          let onSaleTimeStamp = new Date(res.msg.on_sale_time).getTime();
          // if (res.msg.on_sale_time) {
          //   res.msg.on_sale_time = this.dateFormat(res.msg.on_sale_time, "YYYY-MM-DD");
          // }
          let btnContent = "";
          // console.log(currentTimeStamp,campCloseTimeStamp,campOpenTimeStamp,onSaleTimeStamp);

          if (currentTimeStamp < onSaleTimeStamp) {
            // console.log("预约")
            // console.log(typeof this.data.is_subscribe)
            // 判断是否已经被订阅

            (this.msg.is_subscribe = res.msg.is_pre + ""),
              (this.msg.is_show_pre = true);
            // 未预约
            if (this.msg.is_subscribe === "0") {
              btnContent = "预约专栏";
            }
            if (this.msg.is_subscribe === "1") {
              btnContent = "已预约";
            }
          } else if (
            currentTimeStamp > campOpenTimeStamp &&
            currentTimeStamp < campCloseTimeStamp
          ) {
            btnContent = "购买专栏";
            // console.log("已开营");
          } else if (currentTimeStamp >= campCloseTimeStamp) {
            btnContent = "已结营";
            // console.log("已结营");
          } else {
            btnContent = "购买专栏";
          }
          // this.package_id = res.msg.package_id;
          // this.name = res.msg.name;
          // this.short_desc = res.msg.short_desc;
          // this.icon_url = res.msg.icon_url;
          // this.cover_img = res.msg.cover_img;
          // this.detail = res.msg.detail;
          // this.price = res.msg.price;
          // this.original_price = res.msg.original_price;
          // this.product_count = res.msg.product_count;
          // this.buy_count = res.msg.buy_count;
          // this.products = res.msg.products;
          this.msg = { ...this.msg, ...res.msg };
          this.msg.btnContent = btnContent;
        });
      this.handleTalkingdata(+this.$route.query.package_id);
      TDAPP.onEvent(`进入专栏${this.msg.package_id}`);
    },
    dateFormat(date, fmt) {
      var o = {
        "M+": date.getMonth() + 1, //月份
        "d+": date.getDate(), //日
        "h+": date.getHours(), //小时
        "m+": date.getMinutes(), //分
        "s+": date.getSeconds(), //秒
        "q+": Math.floor((date.getMonth() + 3) / 3), //季度
        S: date.getMilliseconds() //毫秒
      };
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(
          RegExp.$1,
          (date.getFullYear() + "").substr(4 - RegExp.$1.length)
        );
      }
      for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
          fmt = fmt.replace(
            RegExp.$1,
            RegExp.$1.length == 1
              ? o[k]
              : ("00" + o[k]).substr(("" + o[k]).length)
          );
        }
      }
      return fmt;
    }
  },
  mounted() {
    this.msg.package_id = this.$route.query.package_id;
    this.init();
  },
  components: {
    ProductItem
  }
};
</script>

<style lang="less" scoped>
.page-column-wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

/** header **/

.column-header {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.banner {
  width: 100%;
  height: 2.25rem;
}

.column-header-content {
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

.class-header-info {
  text-align: center;
  margin-top: 0.15rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

/** body **/

.column-body {
  display: flex;
  flex-direction: column;
  align-items: stretch;
}

.column-body-header {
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

.column-body-detail {
  padding: 0.25rem 0.15rem;
  padding-bottom: 0.55rem;
  position: relative;
  /deep/ .image {
    width: 3.45rem;
  }
}

.detail {
  overflow: hidden;
  text-align: justify;
  font-size: 0.15rem;
  color: #030303;
  opacity: 0.8;
  line-height: 0.3rem;
}

.mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0.55rem;
  background-image: -webkit-linear-gradient(
    top,
    rgba(255, 255, 255, 0.3) 0%,
    rgba(255, 255, 255, 1) 100%
  );
}

.expandBtn {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: flex-start;
  width: 100%;
  height: 0.55rem;
  position: absolute;
  left: 0;
  bottom: 0;
  font-size: 0.12rem;
  color: #f5a623;
  padding-top: 0.1rem;
  box-sizing: border-box;
}

.expandBtn:active {
  opacity: 0.5;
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
  border-radius: 0.05rem;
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
.buyBtn {
  width: 1.2rem;
  /* height:0.36rem; */
  /* line-height:0.36rem; */
  background: #f5a623;
}
.column-footer-btn2-subscribe {
  background: #eee;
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
.modal {
  position: fixed;
  left: 0;
  bottom: 0;
  top: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.modal_container {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-bottom: 0.2rem;
  padding-top: 0.35rem;
  padding-left: 0.3rem;
  padding-right: 0.3rem;
  width: 3.2rem;
  /* height: 1.8rem; */
  background: #fff;
  border-radius: 0.04rem;
  box-sizing: border-box;
}

.close_image {
  width: 0.3rem;
  height: 0.3rem;
}

.modal_big_text {
  font-size: 0.12rem;
  color: #030303;
}

.modal_text {
  font-size: 0.09rem;
  color: #030303;
}
.modal_big_text_des {
  font-size: 0.12rem;
  color: #030303;
}
.modal_text_des {
  font-size: 0.09rem;
  color: #030303;
}
.modal_button_container {
  display: flex;
  margin-top: 0.2rem;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
.modal_button_container .try_view {
  margin-right: 0.3rem;
  width: 1.2rem;
  height: 0.36rem;
  line-height: 0.35rem;
  background: #62bb00;
}
.lock_container {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.lock_text_container {
  display: flex;
  flex-direction: column;
}

.lock_image {
  margin-right: 0.1rem;
  width: 0.68rem;
  height: 0.75rem;
}
</style>
