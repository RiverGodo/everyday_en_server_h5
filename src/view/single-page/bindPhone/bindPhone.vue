<template>
  <div>
    <div class="page-bindphone-wrap">
      <div class="input-form">
        <div class="label">手机号:</div>
        <input
          class="input"
          v-model="phone"
          bindinput="handleInputPhone"
          placeholder="请输入手机号"
          auto-focus
        />
      </div>

      <div class="input-form">
        <div class="label"><span>验证码:</span></div>
        <input
          class="input"
          bindinput="handleInputSmsCode"
          placeholder="请输入验证码"
          v-model="smsCode"
          auto-focus
          style="width:1rem"
        />
        <button v-if="sendsms" type="default" class="mini_type" size="mini" @click="handleSendMessage">
          发送验证码
        </button>
        <button v-else type="default" class="mini_type_none" size="mini" >
          发送验证码
        </button>
      </div>
      <button class="btn" @click="handleSubmit">保存</button>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
export default {
  name: "bindPhone",
  data() {
    return {
      isLoading: false,
      isLoadingSend: false,
      phone: "",
      smsCode: "",
      sendsms:true
    };
  },
  methods: {
    handleSubmit() {
      if (this.phone.length != 11) {
        alert("请输入11位手机号");
        return;
      }
      if (this.smsCode.split("").every(item => item == " ")) {
        alert("请输入验证码");
        return;
      }
      api
        .bindPhone({
          phone: this.phone,
          sms_code: this.smsCode
        })
        .then(res => {
          this.setUserInfo({ phone: this.phone })
            .then(() => {
                alert("绑定成功");
            })
            .catch(error => {
              console.log(error);
            });
        })
        .catch(error => {
          console.log(error);
        });
    },
    handleSendMessage() {
      if (this.phone.length != 11) {
        alert("请输入11位手机号");
        return;
      }
      api
        .getSMS({
          phone: this.phone
        })
        .then(res => {
          alert("验证码发送成功");
          this.sendsms = false
          setTimeout(() => {
            this.sendsms = true
          }, 60000);
        })
        .catch(error => {
          console.log(error);
        });
    },
    setUserInfo(payload){
           api.setUserInfo(payload).then(res => {
               alert('设置成功')
               this.$router.back()
            })
      }
  },
  mounted() {
    api.getUserInfo().then(userInfo => {
      this.phone = userInfo.msg.phone;
    });
  }
};
</script>

<style lang="less" scoped>
.page-bindphone-wrap {
}

.input-form {
  width: 90%;
  margin: 0.4rem auto;
  display: flex;
  flex-direction: row;
  justify-content: flex-start;
  align-items: center;
  border-bottom: 1px solid #d9d9d9;
  padding-bottom: 0.1rem;
}

.label {
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
  // margin-right: 0.1rem;
  width: 0.6rem;
}

.input {
  flex: 1;
  margin-left: 0.1rem;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
  border: none;
}

.btn {
  width: 90%;
  margin: 0.5rem auto;
  height: 0.4rem;
  font-size: 0.15rem;
  color: #fff;
  letter-spacing: 0.009rem;
  background: #f5a623;
  border-radius: 0.02rem;
  display: block;
}

.small {
  width: 1.25rem;
  margin: 0;
}
.mini_type{
  font-size: 0.13rem;
  width: 1rem;
  height: 0.3rem;
  line-height: 0.25rem;
  background: #f8f8f8;
  color: #000;
  border-radius: 0.05rem;
  border: 0.01rem solid #dfdfdf;
}
.mini_type_none{
  font-size: 0.13rem;
  width: 1rem;
  height: 0.3rem;
  line-height: 0.25rem;
  background: #f8f8f8;
  color: #dddddd;
  border-radius: 0.05rem;
  border: 0.01rem solid #dfdfdf;
}
</style>
