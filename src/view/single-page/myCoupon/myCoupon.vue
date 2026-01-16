<template>
  <div>
    <!-- pages/myCoupon/myCoupon.wxml -->
    <div class="couponItem" v-for="(item, index) in couponList" :key="index">
      <div class="leftPrice">
        <p class="price">{{ item.value }}</p>
      </div>
      <div class="rightDes">
        <div class="top">
          <div class="num">
            {{ item.code }}
          </div>
          <div class="btn" id="copys" @click="copy()"  :data-clipboard-text="item.code">
            复制
          </div>
        </div>
        <div class="bottom">
          <p class="des">
            有效期至：{{ item.end_time }}（剩余{{ item.left }}天）
          </p>
        </div>
      </div>
    </div>
    <div class="couponTipBoard">
      <img
        class="couponTipPng"
        src="https://sfile.tledu100.com/daily-english/banner_img/b7c280e0217111ea97011dfcc39e53ed.png"
      />
      使用方法，复制券码→打开有赞商城→天利教育官方直营店→点击底部菜单栏【我的订单】→点击优惠券→点击兑换码→输入串码，即可兑换优惠券，消费时，立即抵扣。
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import moment from "moment";
import Clipboard from 'clipboard';
export default {
  name: "myCoupon",
  data() {
    return {
      userInfo: {},
      couponList: []
    };
  },
  methods:{
    copy(){
      alert('复制成功')
    }
  },
  mounted() {
      const clipboard = new Clipboard('#copys');
    api.getUserInfo().then(res => {
      this.userInfo = res.msg;
      api.coupons({ user_id: this.userInfo.user_id }).then(res => {
        res.data.coupon_list.forEach(v => {
          v.end_time = moment(v.end_time).format("YYYY-MM-DD");
          v.begin_time = moment(v.begin_time).format("YYYY-MM-DD");
          v.left =
            (new Date(v.end_time) - new Date(v.begin_time)) /
            (1 * 24 * 60 * 60 * 1000);
        });
        this.couponList = res.data.coupon_list
      });
    });
  }
};
</script>

<style lang="less" scoped>

    /* pages/myCoupon/myCoupon.wxss */
.couponItem{
  display: flex;
  margin: 0.15rem auto;
  width: 3.35rem;
  height: 0.9rem;
  background: #FFFFFF;
  box-shadow: 0 0 0.1rem 0 rgba(0,0,0,0.10);
  border-radius: 0.04rem;
}
.leftPrice{
  width: 0.9rem;
  height: 0.9rem;
  line-height: 0.9rem;
  text-align: center;
  font-size: 0.5rem;
  color: #FFFFFF;
  letter-spacing: 0;
  background-image: linear-gradient(44deg, #F87C5F 0%, #EA4B3F 100%);
  border-radius: 0.04rem 0 0 0.04rem;
}
.leftPrice .price {
  position: relative;
}
.leftPrice .price::after{
  content: "￥";
  position: absolute;
  left: 0.04rem;
  top: 0.02rem;
  font-size: 0.3rem;
}
.rightDes{
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-left: 0.25rem;
}
.rightDes .top,.rightDes .bottom{
  flex-basis: 50%;
}
.rightDes .top{
  display: flex;
  align-items: center;
  font-size: 0.18rem;
  color: #030303;
}
.rightDes .top .btn{
  margin-left: 0.2rem;
  width: 0.28rem;
  height: 0.18rem;
  line-height: 0.18rem;
  background: rgba(245,166,35,0.20);
  border-radius: 0.02rem;
  font-size: 0.1rem;
  color: #F89B00;
  letter-spacing: 0;
  text-align: center;
}
.rightDes .bottom{
  font-size: 0.12rem;
color: #8C9095;
letter-spacing: 0;
text-align: center;
}

.couponTipBoard{
  position: relative;
  margin: 0 auto;
  padding:0.1rem;
  box-sizing: border-box;
  width: 3.55rem;
  height: 1rem;
  background: #EEEEEE;
  border-radius: 0.02rem;
  font-size: 0.13rem;
  color: #8C9095;
  letter-spacing: 0;
  line-height: 0.2rem;
  text-indent: 2em;
}
.couponTipBoard .couponTipPng{
  position: absolute;
  left: 0.1rem;
  width: 0.15rem;
  height: 0.15rem;
}

</style>
