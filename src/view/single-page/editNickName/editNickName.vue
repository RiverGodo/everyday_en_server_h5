<template>
  <div>
    <div class="page-editname-wrap">
      <div class="input-form">
        <div style="width: 0.8rem;" class="label">昵称:</div>
        <input
          class="input"
          v-model="nickname"
          bindinput="handleGetInputValue"
          placeholder="请输入昵称"
          auto-focus
        />
      </div>
      <button class="btn" @click="setUserInfo()">保存</button>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
export default {
  name: "editNickName",
  data() {
    return {
        isLoading: false,
        nickname:'',
    };
  },
  mounted() {
      api.getUserInfo().then((userInfo) => {
          this.nickname = userInfo.msg.nickname
    })
  },
  methods:{
      setUserInfo(){
           api.setUserInfo({nickname: this.nickname}).then(res => {
               alert('设置成功')
               this.$router.back()
            })
      }
  }
};
</script>

<style lang="less" scoped>

.page-editname-wrap {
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
  margin-right: 0.1rem;
}

.input {
  flex: 1;
  margin-left: 0.1rem;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
  border:none;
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


</style>
