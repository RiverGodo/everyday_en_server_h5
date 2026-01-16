<template>
  <div>
    <div class="exchange_wrap">
      <div class="code_exchange_container">
        <p class="exchange_title">兑换码兑换</p>
        <div class="exchange_border">
          <input
            style="border:none"
            maxlength="10 "
            placeholder="请输入10位兑换码 "
            bindinput="bindCodeInput"
            v-model="code"
          />
        </div>
        <button
          class="exchange_btns"
          type="primary "
          size="mini"
          style="color:#ffffff;margin-top:0.2rem;width:2.8rem;height:0.4rem;line-height:0.39rem;background:#00A874"
          @click="exchange_code"
          v-if="code.length == 10"
        >
          确定
        </button>
        <button v-else style="color:#ffffff;margin-top:0.2rem;width:2.8rem;height:0.4rem;line-height:0.39rem;background:#8C9095" class="exchange_btns"
          type="primary "
          size="mini">确定</button>
      </div>
      <div class="madel" v-if="is_show_need_auth"></div>
      <div class="need-auth-footer" v-if="is_show_need_auth">
        <div class="need-auth-info">请点击进入设置, 允许小程序使用用户信息</div>
        <div>
          <!-- <button bindtap="handleSetting">隐私设置</button> -->
          <button open-type="getUserInfo" bindgetuserinfo="handleGetUserInfo">
            允许授权
          </button>
        </div>
      </div>
      <!-- <div class='go-to-home'>返回首页</div> -->
      <exchange-mode :is_show_success="is_show_success" :is_show_checkbox="is_show_checkbox" :exchange_info="exchange_info" :code="code"></exchange-mode>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import exchangeMode from "../../../components/exchangeMode"
export default {
  name: "exchange",
  data() {
    return {
      phone: "",
      code: "",
      sms: "",
      is_show_success: false,
      exchange_info: {},
      is_show_checkbox: false,
      isLoading: false,
      code: "",
      is_show_need_auth: false
    };
  },
  methods: {
    exchange_code() {
      api
        .getExByCode({
          code: this.code
        })
        .then(res => {
          // console.log(res);

          let data = res;
          let res_data = res.msg;
          // console.log(data);

          if (data.res_code == 1 || data.res_code == 2) {
            if (res_data.type == 0) {
              alert("您已成功兑换过此内容");
              return;
            }
            if (res_data.options) {
              if (res_data.type == 2 && res_data.content_count > 1) {
                this.is_show_checkbox = true;
              }
              if (res_data.content_count == res_data.options.length) {
                res_data.options.forEach(item => {
                  item.checked = true;
                });
              }
              (this.exchange_info = res_data),
                (this.isLoading = false),
                (this.is_show_success = true);
            } else {
              // console.log(res_data.bind_arr.length);
              if (res_data.bind_arr.length == 0) {
                alert("您已兑换过");
                return;
              } else {
                let adps = res_data;
                adps.options = res_data.bind_arr;
                adps.type = 3;
                // console.log(adps);
                (this.exchange_info = adps),
                  (this.isLoading = false),
                  (this.is_show_success = true);
              }
            }
          } else if (data.res_code < -900) {
            console.log(data.res_code < -900);
            (this.isLoading = false), (this.is_show_need_auth = true);
          } else {
            this.isLoading = false;
            console.log(data.msg);
            alert(data.msg);
          }
        });
    }
  },
  mounted() {
    // let add = {"res_code":2,"msg":{"type":2,"content_count":1,"options":[{"type":2,"related_id":107,"related_name":"4.细节理解解析（1）"},{"type":2,"related_id":145,"related_name":"2018临考押题卷卷一（A)"},{"type":1,"related_id":30,"related_name":"高考英语二轮复习完形填空专项特训课"}],"money":0,"point":0}}
    //  let adps = {"bind_arr":[{"type":2,"related_id":42,"related_name":"状语从句精讲精练"},{"type":2,"related_id":48,"related_name":"关于名词的数的注意点"}]};
    //   adps.options = {"bind_arr":[{"type":2,"related_id":42,"related_name":"状语从句精讲精练"},{"type":2,"related_id":48,"related_name":"关于名词的数的注意点"}]}.bind_arr;
    //   adps.type = 2;
    // this.exchange_info = adps
    // this.is_show_success = true
  },
  components:{
    exchangeMode
  }
};
</script>

<style lang="less" scoped>
/* pages/exchange/exchange.wxss */

.exchange_wrap {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  height: 100vh;
  background: #f5f5f5;
}

.phone_exchange_container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  margin-top: 0.2rem;
  background: #fff;
  border: 1px  solid #eee;
  border-radius: 0.01rem;
  padding: 0.3rem 0.35rem;
}

.code_exchange_container {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 0.2rem;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  background: #fff;
  border: 1px  solid #eee;
  border-radius: 0.01rem;
  padding: 0.3rem 0.35rem;
}

.exchange_title {
  font-size: 0.24rem;
  color: #030303;
}

.exchange_border {
  font-size: 0.15rem;
  margin-top: 0.2rem;
  width: 2.8rem;
  height: 0.4rem;
  padding-left: 0.15rem;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  border: 1px  solid #8c9095;
  border-radius: 0.05rem;
  box-sizing: border-box;
}

.exchange_border2 {
  font-size: 0.15rem;
  width: 1.7rem;
  height: 0.4rem;
  padding-left: 0.15rem;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  border: 1px  solid #8c9095;
  border-radius: 0.05rem;
  box-sizing: border-box;
}

.sms_code_container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  margin-top: 0.1rem;
}

.madel {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
}

.need-auth-footer {
  width: 2rem;
  padding: 0.15rem;
  position: absolute;
  top: 1.5rem;
  left: 50%;
  margin-left: -1rem;
  box-sizing: border-box;
  background-color: #fff;
  z-index: 100;
}

.need-auth-info {
  font-size: 0.12rem;
  text-align: center;
  margin-bottom: 0.2rem;
  opacity: 0.5;
}

button {
  font-size: 0.13rem;
  background: #00a874;
  color: #fff;
}

.go-to-home {
  background-color: #fff;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 0.4rem;
  line-height: 0.4rem;
  text-align: center;
  font-size: 0.14rem;
}

.selecteds {
  width: 0.26rem;
  height: 0.26rem;
  border: 0.01rem solid #030303;
  border-radius: 0.05rem;
}
.selecteds image {
  width: 100%;
  height: 100%;
  text-align: center;
  line-height: 0.26rem;
}
.exchange_btn {
}
</style>
