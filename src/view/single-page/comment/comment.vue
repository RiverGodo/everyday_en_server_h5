<template>
  <div>
    <div class="page-comment-wrap">
      <div class="comment-title">
        {{ name }}
      </div>

      <div class="comment-input">
        <textarea
          :maxlength="maxNum"
          class="comment-textarea"
          bindinput="handleGetText"
          v-model="content"
          auto-focus
          placeholder="请输入评论内容"
          placeholder-class="comment-placeholder"
        />
        <div class="word-limit">{{ textNum }}/{{ maxNum }}</div>
      </div>

      <button class="comment-btn" @click="handleSubmit">提交</button>
    </div>
  </div>
</template>

<script>
import * as api from '../../../api/data.js';
export default {
  name: "comment",
  data() {
    return {
      content: "",
      textNum: 0,
      maxNum: 200,
      product_id: "",
      name: "",
      isLoading: false
    };
  },
  watch:{
      content(){
          this.textNum = this.content.length
      }
  },
  mounted() {
    (this.product_id = this.$route.query.product_id),
      (this.name = this.$route.query.name);
  },
  methods: {
    // 评论
    handleSubmit() {
      this.isLoading = true;
      // console.log(this.data.content.split('').every(item => item == ' '))
      if (this.content.split("").every(item => item == " ")) {
        alert("评论不能为空！");
        this.isLoading = false;
        return;
      }

      api
        .addComment({
          product_id: this.product_id,
          comment: this.content
        })
        .then(
          res => {
            this.$router.back();
            // alert("评论成功!");
            // setTimeout(() => {
            //   // wx.navigateBack()
              
            // }, 1000);
            this.isLoading = false;
          },
          error => {
            console.log(error);

            this.isLoading = false;
          }
        );
    }
  }
};
</script>

<style lang="less" scoped>

.page-comment-wrap {
  background: #f6f6f8;
  overflow: hidden;
  height: 100vh;
}

.comment-title {
  margin: 0.3rem 0.15rem;
  opacity: 0.8;
  font-size: 0.18rem;
  color: #030303;
  letter-spacing: 0.0108rem;
  line-height: 0.28rem;
}

.comment-input {
  padding-left: 0.15rem;
  padding-right: 0.15rem;
  width: 100%;
  min-height: 1.3rem;
  background: #fff;
  display: flex;
  justify-content: flex-start;
  flex-direction: column;
   border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
  box-sizing: border-box;
}

.comment-textarea {
  margin-top: 0.15rem;
  font-size: 0.14rem;
  height: 0.85rem;
  width: 100%;
  margin-bottom: 0.05rem;
}

.comment-placeholder {
  font-size: 0.14rem;
  letter-spacing: 0.0084rem;
  color: #bdbfc2;
}

.word-limit {
  font-size: 0.12rem;
  color: #8c9095;
  opacity: 0.5;
}

.comment-btn {
     margin: 0 auto;
  margin-top: 0.3rem;
  background: #f5a623;
  border-radius: 0.01rem;
  width: 3.45rem;
  height: 0.4rem;
  font-size: 0.15rem;
  color: #fff;
  letter-spacing: 0.009rem;
  line-height:2.6;
  display: block;
 
}



</style>
