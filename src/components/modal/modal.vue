<template>
  <div class="exchange-mode" v-if="isShow">
    <div
      class="exchange-subject"
      v-if="isShow"
      catchtouchmove="true"
      :style="[`width:${btnCount==2?'620px':'560px'}`]"
    >
      <img v-if="imgSrc" :src="imgSrc" class="exchange-tbg" />
      <slot></slot>
      <div class="exchange-close" v-if="isShowClose" @click="closeModel">+</div>
    </div>
  </div>
</template>

<script>
export default {
  props: ["imgSrc", "topIcon", "isShow", "btnCount", "isShowClose"],
  methods: {
    closeModel() {
      this.$emit("closeModel");
    }
  }
};
</script>

<style lang="less" scoped>
.exchange-mode {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 999;
}
.exchange-subject {
  width: 3.1rem;
  background-color: #fff;
  padding-bottom: 0.3rem;
  margin: 1.03rem auto;
  position: relative;
  overflow: hidden;

  /* position: absolute;
  left: 0.5rem;
  top: 0.845rem; */
  /* border-radius: 0.1rem; */
  /* z-index: 999; */
}
.exchange-close {
  font-size: 0.4rem;
  position: absolute;
  top: -0.09rem;
  right: 0.06rem;
  transform: rotate(45deg);
  color: #a3a6aa;
  font-weight: 100;
  font-family: PingFangSC-Regular;
}

.exchange-tbg {
  width: 0.89rem;
  height: 0.89rem;
  border-radius: 0.89rem;
  margin: 0 auto;
  display: block;
  margin-top: 0.25rem;
}
</style>