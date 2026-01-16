<template>
    <div class="exchange-mode" >
      <div class="exchange-subject" style="width:620rpx">
        <div class="m_top_title">推荐基准值</div>
        <div class="m_solid"></div>
        <div class="m_detail">
            <p>推荐基准值一般为学生上一阶段测评所得的个人能力值。当个人能力之过高或过低，导致题库内无匹配的试题时可推送时，通过手动【提高能力值】或【降低能力值】，会生成新的合适的推荐基准值。</p>
        </div>
        <div class="model_btn" @click="modelDes(false)">我知道了</div>
        <div class="exchange-close" @click="modelDes(false)">+</div>
      </div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                
            }
        },
        methods: {
            modelDes(){
                this.$parent.closeWind()
            }
        },
    }
</script>

<style lang="less" scoped>
      /* model */
  .exchange-mode {
    position: fixed;
    top: 0px;
    /* bottom: 0; */
    width: 100%;
    height: 100%;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999999;
    overflow: scroll;
  }
  .exchange-subject {
    width: 3.1rem;
    background-color: #fff;
    padding-bottom: 0.3rem;
    margin: 0.53rem auto;
    position: absolute;
    overflow: hidden;
    border-radius: 0.1rem;
    z-index: 999;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2.1rem;
    margin: auto;
  }
  .exchange-close {
    font-size: 0.4rem;
    position: absolute;
    top: -0.045rem;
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

  .m_top_title {
    font-family: PingFangSC-Regular;
    font-size: 0.17rem;
    color: #353535;
    text-align: center;
    letter-spacing: 0.005rem;

    height: 0.445rem;
    line-height: 0.445rem;
  }
  .m_solid {
    border: 0.01rem solid #eeeeee;
  }
  .m_detail {
    padding: 0.15rem;
    p{
        font-family: PingFangSC-Regular;
        font-size: 0.13rem;
        color: #8C9095;
        letter-spacing: 0.43px;
        text-align: justify;
    }
  }
  .m_title {
    font-family: PingFangSC-Regular;
    font-size: 0.15rem;
    color: #353535;
    letter-spacing: 0.005rem;
    margin: 0.1rem 0;
  }
  .m_content {
  }
  .m_content .m_text {
    font-family: PingFangSC-Regular;
    font-size: 0.13rem;
    color: #8c9095;
    white-space: normal !important;
    line-height: 1.6 !important;

    /* letter-spacing: 0.004rem; */
    text-align: justify;
  }
  .m_content .m_img {
    width: 100%;
  }
  .model_btn {
    /* float: left; */
    width: 1.63rem;
    height: 0.36rem;
    text-align: center;
    line-height: 0.36rem;
    border: 0.01rem solid #f5a623;
    border-radius: 0.04rem;
    background: #f5a623;
    color: white;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
    margin: 0.1rem auto;
  }
.child-view {
  width: auto;
}
</style>