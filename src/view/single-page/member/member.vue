<template>
  <div>
    <div class="memberWrapper">
      <div class="memberCard">
        <div class="head">
          <img class="headpng" :src="userInfo.avatar_url" />
          <img
            class="vippng"
            src="https://sfile.tledu100.com/daily-english/banner_img/aa8433c0215c11ea87e7f94897775c99.png"
          />
        </div>
        <div class="des">
          <div class="top">
            <div class="name">{{ userInfo.nickname }}</div>
            <div class="memberTag">天利会员</div>
          </div>
          <div class="bottom">
            <div class="date">{{ memberInfo.end_time }} 会员到期</div>
          </div>
        </div>
        <p class="num">No.120912</p>
      </div>
      <div class="couponWrapper">
        <div class="title">
          <div class="line"></div>
          <div class="txt">会员专享</div>
          <div class="line"></div>
        </div>
        <!-- <scroll-div class="couponScroll" scroll-y="{{true}}"> -->
        <div class="couponScroll">
          <div style="width:100%;height:0.01rem"></div>
          <div
            class="couponItem"
            v-for="(item, index) in couponList"
            :key="index"
          >
            <img
              class="couponTipPng"
              src="https://sfile.tledu100.com/daily-english/banner_img/4f341f00216911ea87e7f94897775c99.png"
            />
            <div class="couponDes">
              <div class="price">
                <p class="p">{{ item.value }}</p>
              </div>
              <div class="couponTitle">
                <div class="line" style="margin-right:0.3rem"></div>
                <div class="txt">会员优惠券</div>
                <div class="line" style="margin-left:0.3rem"></div>
              </div>
            </div>
            <div class="btnWrapper">
              <div
                class="btn"
                v-if="item.state === 0"
                @click="handleGetCoupon(item,index)"
              >
                立即领取
              </div>
              <div class="getOready" v-if="item.state === 1">
                <img
                  class="img"
                  src="https://sfile.tledu100.com/daily-english/banner_img/fb2d3680218611ea97011dfcc39e53ed.png"
                />
              </div>
            </div>
          </div>
          <div class="couponTipBoard">
            <img
              class="couponTipPng"
              src="https://sfile.tledu100.com/daily-english/banner_img/b7c280e0217111ea97011dfcc39e53ed.png"
            />
            天利会员专享服务，每月可领取10张5元优惠券，优惠券以串码形式发放，在有赞商城-天利教育官方直营店内，输入串码，即可兑换优惠券，消费时，立即抵扣。
          </div>
          <div style="width:100%;height:0.68rem"></div>
        </div>

        <!-- </scroll-div> -->
      </div>
    </div>
    <div class="couponModal" v-if="!showModal">
      <div class="board">
        <div class="png">
          <img
            class="okpng"
            src="https://sfile.tledu100.com/daily-english/banner_img/65bf1a40217311ea87e7f94897775c99.png"
          />
        </div>
        <p class="title">领取成功</p>
        <p class="des">优惠券领取成功，请进入“我的>我的优惠券”查看。</p>
        <div class="btnWrapper">
          <div class="btn cancel" bind:tap="handleClose">取消</div>
          <div class="btn ok" bind:tap="handleGoto">查看优惠券</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import moment from "moment";
export default {
  name: "member",
  data() {
    return {
      userInfo: {},
      showModal: true,
      couponList: [],
      memberInfo: {}
    };
  },
  mounted() {
    api.getUserInfo().then(res => {
      this.userInfo = res.msg;
      api.getMemberInfo({ user_id: this.userInfo.user_id }).then(res => {
        res.data.member_info.end_time = moment(
          res.data.member_info.end_time
        ).format("YYYY-MM-DD");
        this.memberInfo = res.data.member_info;
        api
          .getMCoupons({
            member_type_id: this.memberInfo.member_type_id,
            user_id: this.userInfo.user_id
          })
          .then(res => {
            // console.log(res);
            this.couponList = res.data.coupon_list;
          });
      });
    });
  },
  methods: {
      handleGetCoupon(e,index){
        let id = e.id
        let type = e.type
        // console.log(index);
            
        api.getMCoupon({user_id:this.userInfo.user_id,member_type_id:this.memberInfo.member_type_id,id:id,type:type}).then(res=>{
          if(res.res_code == 1){
            this.couponList[index].state = 1
          }else{
            alert('领取失败')
          }
        })
  }
  }
};
</script>

<style lang="less" scoped>
/* pages/member/member.wxss */
.memberWrapper {
  background: #000;
  display: flow-root;
  padding-top: 0.2rem;
}
.memberCard {
  position: relative;
  margin: 0.2rem auto;
  margin-top: 0;
  width: 3.45rem;
  height: 1.2rem;
  background: url(https://sfile.tledu100.com/daily-english/banner_img/04694190222611ea87e7f94897775c99.png);
  background-size: 100%;
  display: flex;
  box-shadow: 0.05rem 0.05rem 0 #000;
}
.head {
  padding: 0.1rem;
  position: relative;
  height: 0.5rem;
}
.head .headpng {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 100%;
  border: 0.02rem solid rgba(255, 255, 255, 0.5);
}
.head .vippng {
  position: absolute;
  right: 0.075rem;
  bottom: 0.075rem;
  width: 0.15rem;
  height: 0.15rem;
}
.des {
  display: flex;
  flex-direction: column;
  height: 100%;
}
.des .top .name,
.des .top .memberTag {
  float: left;
}
.des .top .name {
  padding: 0.2rem 0.1rem 0rem 0;
  font-size: 0.15rem;
  color: #65350f;
  letter-spacing: 0.0075rem;
}
.top .memberTag {
  margin-top: 0.2rem;
  width: 0.6rem;
  height: 0.2rem;
  font-size: 0.12rem;
  text-align: center;
  color: #65350f;
  letter-spacing: 0;
  line-height: 0.2rem;
  background-image: linear-gradient(48deg, #f5b24b 0%, #f1d18d 100%);
  box-shadow: 0 0 0.08rem 0 rgba(184, 116, 0, 0.6);
  border-radius: 0.13rem;
}
.bottom .date {
  padding: 0.05rem 0.1rem 0rem 0;
  font-size: 0.1rem;
  color: #65350f;
  letter-spacing: 0.005rem;
}
.num {
  position: absolute;
  right: 0.15rem;
  bottom: 0.05rem;
  font-size: 0.12rem;
  color: #65350f;
  letter-spacing: 0.006rem;
}
.couponWrapper {
//   height: calc(100vh - 1.6rem);
  background: #fff;
  border-radius: 0.2rem 0.2rem 0 0;
}
.couponWrapper .title {
  padding-top: 0.2rem;
  width: 3.2rem;
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
}
.couponWrapper .title .line,
.couponWrapper .title .txt {
  flex: 1;
}
.couponWrapper .title .line {
  height: 0.01rem;
  background: #eeeeee;
}
.couponWrapper .title .txt {
  text-align: center;
  font-size: 0.18rem;
  color: #030303;
  letter-spacing: 0.01rem;
}
.couponScroll {
//   height: calc(100vh - 2.25rem);
height: 4.5rem;
overflow: scroll;
}
.couponItem {
  position: relative;
  margin: 0.15rem auto;
  width: 3.2rem;
  height: 0.76rem;
  background-image: linear-gradient(44deg, #f87c5f 0%, #ea4b3f 100%);
  box-shadow: 0 0 0.1rem 0 rgba(0, 0, 0, 0.1);
  border-radius: 0.04rem;
}
.couponItem:not(:first-child) {
  margin-top: 0.15rem;
}
.couponItem .couponTipPng {
  position: absolute;
  left: -0.05rem;
  top: 0.05rem;
  width: 0.54rem;
  // height: 0.18rem;
}
.couponItem .couponDes {
  margin-left: 0.49rem;
//   width: 1.5rem;
  float: left;
}
.couponItem .couponDes .price {
  font-size: 0.38rem;
  color: #ffffff;
  letter-spacing: 0;
  text-align: center;
}
.couponItem .couponDes .price .p {
  position: relative;
}
.couponItem .couponDes .price .p::after {
  content: "￥";
  position: absolute;
  left: 0.5rem;
  bottom: 0.05rem;
  font-size: 0.2rem;
}
.couponItem .couponDes .couponTitle {
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0.8;
}
.couponItem .couponDes .couponTitle .line {
  height: 0.01rem;
  width: 0.2rem;
  background: #eeeeee;
}
.couponItem .couponDes .couponTitle .txt {
  text-align: center;
  font-size: 0.13rem;
  color: #ffffff;
  letter-spacing: 0;
}
.btnWrapper {
  float: right;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 1rem;
  height: 100%;
}
.btnWrapper .btn {
  width: 0.8rem;
  height: 0.24rem;
  line-height: 0.24rem;
  text-align: center;
  font-size: 0.12rem;
  color: #e02020;
  letter-spacing: 0.01rem;
  background: #ffffff;
  border-radius: 0.12rem;
}
.btnWrapper .getOready .img {
  margin-top: 0.075rem;
  width: 0.676rem;
  // height: 0.676rem;
}
.couponTipBoard {
  position: relative;
  margin: 0 auto;
  padding: 0.1rem;
  box-sizing: border-box;
  width: 3.55rem;
  height: 0.8rem;
  background: #eeeeee;
  border-radius: 0.02rem;
  font-size: 0.13rem;
  color: #8c9095;
  letter-spacing: 0;
  line-height: 0.2rem;
  text-indent: 2em;
}
.couponTipBoard .couponTipPng {
  position: absolute;
  left: 0.1rem;
  width: 0.15rem;
  // height: 0.15rem;
}
.couponModal {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100vh;
  background: rgba(0, 0, 0, 0.7);
}
.couponModal .board {
  display: flex;
  justify-content: center;
  align-self: center;
  flex-direction: column;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding-top: 0.25rem;
  width: 2.46rem;
  /* height: 2.43rem; */
  background: #fff;
  border-radius: 0.08rem;
  text-align: center;
}
.couponModal .board .png {
  height: 0.5rem;
}
.couponModal .board .png .okpng {
  margin: 0rem auto;
  width: 0.5rem;
  height: 0.5rem;
}
.couponModal .board .title {
  margin-top: 0.2rem;
  font-size: 0.22rem;
  color: #030303;
  letter-spacing: 0.01rem;
}
.couponModal .board .des {
  padding: 0.25rem 0.15rem;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0;
  line-height: 0.25rem;
}
.couponModal .board .btnWrapper {
  /* position: absolute;
  bottom: 0; */
  width: 100%;
  display: flex;
}
.couponModal .board .btnWrapper .btn {
  flex: 1;
  height: 0.38rem;
  line-height: 0.38rem;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0.01rem;
}
.couponModal .board .btnWrapper .cancel {
  background: #eeeeee;
  border-radius: 0 0 0 0.08rem;
}
.couponModal .board .btnWrapper .ok {
  background: #f5a623;
  border-radius: 0 0 0.08rem 0;
}
</style>
