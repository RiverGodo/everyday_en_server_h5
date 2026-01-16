<template>
  <div class="popwind">
    <div class="popwind_main">
      <img @click="closeWind" src="../../assets/images/home/close.png" alt />
      <div class="popwind_main_p">
        <p v-show="showType == 1">
          您当前
          <span>阅读能力值较低</span>，本阶段无与您能力相匹配的学习方案，
          <span>请点击下方按钮，调整能力值</span>，再为您匹配合适的学习方案！
        </p>
        <p v-show="showType == 2">
          您当前
          <span>阅读能力值较高</span>，本阶段无与您能力相匹配的学习方案，
          <span>请点击下方按钮，调整能力值</span>，再为您匹配合适的学习方案！
        </p>
        <p v-show="showType == 3">
          此阶段与您能力相匹配的
          <span>试题已用尽，请点击下方按钮，调整能力值，</span>再为您匹配合适的学习方案！
        </p>
      </div>
      <div class="popwind_main_end">
        <div
          :style="showType == 1? 'background: #EAEAEB;' : showType == 3 ? 'border: 1px solid #F5A623;' : 'background: #F5A623;'"
          @click="subBlity()"
          class="popwind_main_end_left"
        >
          <p
            :style="showType == 1? 'color: #8C9095;' : showType == 3 ? 'color: #F5A623;' : 'color: #FFFFFF;'"
          >降低能力值</p>
        </div>
        <div
          :style="showType == 2? 'background: #EAEAEB;' : 'background: #F5A623;'"
          @click="addBlity()"
          class="popwind_main_end_right"
        >
          <p :style="showType == 2? 'color: #8C9095;' : 'color: #FFFFFF;'">提高能力值</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { createSchemeQuestion } from "@/api/study.js";
export default {
  props: {
    onlyAdd: {
      type: Boolean
    },
    onlySubtraction: {
      type: Boolean
    },
    suId: {
      type: Number
    }
  },
  data() {
    return {
      showType: 3,
      state: false
    };
  },
  mounted() {
    //   console.log(this.suId);
    if (this.onlyAdd == false && this.onlySubtraction == false) {
      this.showType = 3;
      return;
    }
    if (this.onlyAdd == true && this.onlySubtraction == false) {
      this.showType = 1;
      return;
    }
    if (this.onlyAdd == false && this.onlySubtraction == true) {
      this.showType = 2;
      return;
    }
  },
  methods: {
    addBlity() {
      if (this.state) {
        return;
      }
      this.state = true;
      if (this.showType != 2) {
        createSchemeQuestion({ scheme_user_id: this.suId, action: 1 })
          .then(res => {
            console.log(res);
            this.state = false;
            window.location.reload();
          })
          .catch(e => {
            this.state = false;
          });
      }
    },
    subBlity() {
      if (this.state) {
        return;
      }
      this.state = true;
      if (this.showType != 1) {
        createSchemeQuestion({ scheme_user_id: this.suId, action: 0 }).then(
          res => {
            console.log(res);
             this.state = false;
            window.location.reload();
          }
        ).catch(e => {
            this.state = false;
          });
      }
    },
    closeWind() {
      //   this.$emit('closePop');
      this.$parent.closePop();
    }
  }
};
</script>

<style lang="less" scoped>
.popwind {
  background: rgba(0, 0, 0, 0.5);
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  .popwind_main {
    width: 2.95rem;
    height: 2.08rem;
    background: #ffffff;
    border-radius: 0.02rem;
    border-radius: 0.02rem;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    margin: auto;
    img {
      width: 0.13rem;
      position: absolute;
      top: 0.13rem;
      right: 0.2rem;
    }
    .popwind_main_p {
      width: 2.55rem;
      margin: 0 auto;
      margin-top: 0.38rem;
      p {
        font-family: PingFangSC-Regular;
        font-size: 0.15rem;
        color: #8c9095;
        letter-spacing: 0.005rem;
        text-align: justify;
        span {
          font-family: PingFangSC-Medium;
          font-size: 0.15rem;
          color: #f5a623;
          letter-spacing: 0.005rem;
          text-align: justify;
          background: linear-gradient(
            rgba(255, 255, 255, 0.1),
            rgba(245, 166, 35, 0.2)
          );
        }
      }
    }
    .popwind_main_end {
      position: absolute;
      bottom: 0.2rem;
      display: flex;
      align-items: center;
      justify-content: space-around;
      width: 100%;
      div {
        width: 1.22rem;
        height: 0.36rem;
        border-radius: 0.02rem;
        p {
          text-align: center;
          line-height: 0.36rem;
          font-family: PingFangSC-Medium;
          font-size: 0.15rem;
          letter-spacing: 0;
        }
      }
    }
  }
}
</style>
