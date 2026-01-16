<template>
  <div>
    <div
      style=" background-image: url(https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/presenback.png);"
      class="pre_top"
    >
      <span class="pre_top_title">测评报告</span>
      <div
        style=" background-image: url(https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/topcenter.png);"
        class="pre_top_center"
      >
        <div class="pre_top_center_title">测评得分</div>
        <div class="pre_top_left">
          <div class="pre_top_left_end">
            <span class="number1">{{integer}}</span>
            <span class="number2" v-if="decimal">.{{decimal}}</span>
            <span class="fraction">分</span>
          </div>
        </div>
        <div class="pre_top_right">
          <span>时间：{{time}}</span>
          <span style="margin:0">正确率：{{percent}}%</span>
        </div>
      </div>
    </div>
    <div
      style=" background-image: url(https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/precenback.png);"
      class="pre_chart"
    >
      <div class="pre_chart_title">
        <span class="level_title">您的能力等级：</span>
        <span class="level">L{{predata_info.level}}</span>
      </div>
      <div class="pre_chart_main">
        <div :class="`${predata_info.level > 0 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:0.25rem" class="block"></div>
          <span>L1</span>
        </div>
        <div :class="`${predata_info.level > 1 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:0.36rem" class="block"></div>
          <span>L2</span>
        </div>
        <div :class="`${predata_info.level > 2 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:0.54rem" class="block"></div>
          <span>L3</span>
        </div>
        <div :class="`${predata_info.level > 3 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:0.66rem" class="block"></div>
          <span>L4</span>
        </div>
        <div :class="`${predata_info.level > 4 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:0.81rem" class="block"></div>
          <span>L5</span>
        </div>
        <div :class="`${predata_info.level > 5 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:0.97rem" class="block"></div>
          <span>L6</span>
        </div>
        <div :class="`${predata_info.level > 6 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:1.13rem" class="block"></div>
          <span>L7</span>
        </div>
        <div :class="`${predata_info.level > 7 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:1.28rem" class="block"></div>
          <span>L8</span>
        </div>
        <div :class="`${predata_info.level > 8 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:1.52rem" class="block"></div>
          <span>L9</span>
        </div>
        <div :class="`${predata_info.level > 9 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:1.74rem" class="block"></div>
          <span>L10</span>
        </div>
        <div :class="`${predata_info.level > 10 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:1.93rem" class="block"></div>
          <span>L11</span>
        </div>
        <div :class="`${predata_info.level > 11 ? 'pre_chart_main_single':'pre_chart_main_single2'}`">
          <div style="height:2.11rem" class="block"></div>
          <span>L12</span>
        </div>
      </div>
    </div>
    <div class="pre_desc">
      <div v-if="predata_info.level < 5" class="pre_desc_single">
        <span>您的英语能力水平处于L{{predata_info.level}}级别，处于高考英语能力较低阶段水平，建议注重基础知识学习，提高词汇量，掌握基本语法句型，夯实基础，更进一步。</span>
      </div>
      <div v-else-if="4< predata_info.level  && predata_info.level <9" class="pre_desc_single">
        <span>您的英语能力水平处于L{{predata_info.level}}级别，处于高考英语能力中等阶段水平，建议在基础知识上，进行稍有一定难度的知识学习，进阶学习，层层递增。</span>
      </div>
      <div v-else class="pre_desc_single">
        <span>您的英语能力水平处于L{{predata_info.level}}级别，处于高考英语能力较高阶段水平，建议可挑战一些有难度的内容，不断挑战，不断超越。</span>
      </div>
      <!-- <div v-else class="pre_desc_single">
        <span>您的英语能力水平处于L{{predata_info.level}}级别，处于高考英语能力极高阶段水平，稳扎稳打应该已经不是你的目标，朝着更有挑战，更加有难度的学习内容前进，期待你冲刺时的表现。</span>
      </div> -->
    </div>
    <div class="pre_chart">
      <div style="width:0.875rem" class="pre_chart_title">题型准确率</div>
      <div class="pre_chart_main2">
        <div class="cycle"></div>
        <div class="charts">
          <div class="charts_center">
            <div class="single">
              <span>{{predata_info.question_percent.read_percent * 100}}</span>
              <div
                :style="`height:${predata_info.question_percent.read_percent * 470/200}rem`"
                class="block"
              ></div>
            </div>
            <div class="single">
              <span>{{predata_info.question_percent.cloze_percent * 100}}</span>
              <div
                :style="`height:${predata_info.question_percent.cloze_percent * 470/200}rem`"
                class="block"
              ></div>
            </div>
            <div class="single">
              <span>{{predata_info.question_percent.grammar_percent * 100}}</span>
              <div
                :style="`height:${predata_info.question_percent.grammar_percent * 470/200}rem`"
                class="block"
              ></div>
            </div>
            <div class="single">
              <span>{{predata_info.question_percent.seven_five_percent * 100}}</span>
              <div
                :style="`height:${predata_info.question_percent.seven_five_percent * 470/200}rem`"
                class="block"
              ></div>
            </div>
          </div>
        </div>
        <div class="charts_desc">
          <span>阅读理解</span>
          <span>完形填空</span>
          <span>语法填空</span>
          <span>七选五</span>
        </div>
      </div>
    </div>
    <div class="pre_desc2">
      <div class="pre_desc_single">
        <div class="pre_desc_single_title">
          <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/pre1.png" />
          <span>阅读理解</span>
        </div>
        <span
          v-if="predata_info.question_percent.read_percent * 100 < 25"
          class="pre_desc_single_desc"
        >您该题型掌握较差，建议着重基础知识的学习，打好根基是提升的前提。</span>
        <span
          v-else-if=" 24 < predata_info.question_percent.read_percent * 100 && predata_info.question_percent.read_percent * 100 < 60"
          class="pre_desc_single_desc"
        >您该题型掌握处于中等水平，建议注重基础知识的巩固，在此基础对稍有难度的题型进行学习，阶梯提升。</span>
        <span
          v-else-if=" 59 < predata_info.question_percent.read_percent * 100 && predata_info.question_percent.read_percent * 100 < 90"
          class="pre_desc_single_desc"
        >您该题型掌握较好，稍有难度的基础上，可向难度较大的题目进行学习，让自己拿到更多高难度试题的分数。</span>
        <span
          v-else
          class="pre_desc_single_desc"
        >您该题型掌握非常好，在基本知识满足不了你的学习需求的情况下，可在学习过程中多角度多方位进行延展学习。明日之星，指日可待！</span>
      </div>
      <div class="pre_desc_single">
        <div class="pre_desc_single_title">
          <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/pre2.png" />
          <span>完形填空</span>
        </div>
        <span
          v-if="predata_info.question_percent.cloze_percent * 100 < 25"
          class="pre_desc_single_desc"
        >您该题型掌握较差，建议着重基础知识的学习，打好根基是提升的前提。</span>
        <span
          v-else-if=" 24 < predata_info.question_percent.cloze_percent * 100 && predata_info.question_percent.cloze_percent * 100 < 60"
          class="pre_desc_single_desc"
        >您该题型掌握处于中等水平，建议注重基础知识的巩固，在此基础对稍有难度的题型进行学习，阶梯提升。</span>
        <span
          v-else-if=" 59 < predata_info.question_percent.cloze_percent * 100 && predata_info.question_percent.cloze_percent * 100 < 90"
          class="pre_desc_single_desc"
        >您该题型掌握较好，稍有难度的基础上，可向难度较大的题目进行学习，让自己拿到更多高难度试题的分数。</span>
        <span
          v-else
          class="pre_desc_single_desc"
        >您该题型掌握非常好，在基本知识满足不了你的学习需求的情况下，可在学习过程中多角度多方位进行延展学习。明日之星，指日可待！</span>
      </div>
      <div class="pre_desc_single">
        <div class="pre_desc_single_title">
          <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/pre3.png" />
          <span>语法填空</span>
        </div>
        <span
          v-if="predata_info.question_percent.grammar_percent * 100 < 25"
          class="pre_desc_single_desc"
        >您该题型掌握较差，建议着重基础知识的学习，打好根基是提升的前提。</span>
        <span
          v-else-if=" 24 < predata_info.question_percent.grammar_percent * 100 && predata_info.question_percent.grammar_percent * 100 < 60"
          class="pre_desc_single_desc"
        >您该题型掌握处于中等水平，建议注重基础知识的巩固，在此基础对稍有难度的题型进行学习，阶梯提升。</span>
        <span
          v-else-if=" 59 < predata_info.question_percent.grammar_percent * 100 && predata_info.question_percent.grammar_percent * 100 < 90"
          class="pre_desc_single_desc"
        >您该题型掌握较好，稍有难度的基础上，可向难度较大的题目进行学习，让自己拿到更多高难度试题的分数。</span>
        <span
          v-else
          class="pre_desc_single_desc"
        >您该题型掌握非常好，在基本知识满足不了你的学习需求的情况下，可在学习过程中多角度多方位进行延展学习。明日之星，指日可待！</span>
      </div>
      <div style="border:none" class="pre_desc_single">
        <div class="pre_desc_single_title">
          <img src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/pre4.png" />
          <span>七选五</span>
        </div>
        <span
          v-if="predata_info.question_percent.seven_five_percent * 100 < 25"
          class="pre_desc_single_desc"
        >您该题型掌握较差，建议着重基础知识的学习，打好根基是提升的前提。</span>
        <span
          v-else-if=" 24 < predata_info.question_percent.seven_five_percent * 100 && predata_info.question_percent.seven_five_percent * 100 < 60"
          class="pre_desc_single_desc"
        >您该题型掌握处于中等水平，建议注重基础知识的巩固，在此基础对稍有难度的题型进行学习，阶梯提升。</span>
        <span
          v-else-if=" 59 < predata_info.question_percent.seven_five_percent * 100 && predata_info.question_percent.seven_five_percent * 100 < 90"
          class="pre_desc_single_desc"
        >您该题型掌握较好，稍有难度的基础上，可向难度较大的题目进行学习，让自己拿到更多高难度试题的分数。</span>
        <span
          v-else
          class="pre_desc_single_desc"
        >您该题型掌握非常好，在基本知识满足不了你的学习需求的情况下，可在学习过程中多角度多方位进行延展学习。明日之星，指日可待！</span>
      </div>
    </div>
    <div class="pre_share">
      <span class="pre_share_title">推荐学习方案</span>
      <div class="pre_share_main">
        <span class="pre_share_main_desc">
          据最近发展区理论，推荐进入
          <span v-if="predata_info.level < 5" class="type">基础营</span>
          <span v-else-if="4< predata_info.level && predata_info.level< 9" class="type">进阶营</span>
          <span v-else class="type">冲刺营</span>
          学习，在自己能力水平较舒适的区域，增加一定难度的内容，让自身即不会因太难而学不懂，也有一些可挑战的成就感，适宜自己的学习方案，让自己得到最有效的提升！
          <!-- <span v-else class="type">冲刺营</span> 学习，在自己能力水平较舒适的区域，增加一定难度的内容，让自身即不会因太难而学不懂，也有一些可挑战的成就感，适宜自己的学习方案，让自己得到最有效的提升！ -->
        </span>
      </div>
    </div>
    <div class="pre_end">
      <div class="pre_end_middle">
        <span class="desc">课程兑换码：</span>
        <span class="code">{{predata_info.code}}</span>
        <button @click="copyText" id="copys" :data-clipboard-text="predata_info.code">复制</button>
      </div>
      <div class="pre_end_end">
        <button @click="handleReduce">去兑换训练营</button>
      </div>
      <div @click="handleLog" class="answer">答题记录</div>
    </div>
  </div>
</template>

<script>
import Clipboard from 'clipboard';
import * as examApi from "@/api/exam.js";
export default {
  name: "",
  data() {
    return {
      predata_info: {
        question_percent:{
          predata_info:0
        }
      },
      time: "",
      percent: "",
      loginid: "",
      exercisid: "",
      integer: 0,
      decimal: 0
    };
  },
  created() {
    let options = this.$route.query;
    this.loginid = options.log_id;
    this.exercisid = options.exercise_id;
     this.init();
  },
  mounted() {
   const clipboard = new Clipboard('#copys');
  },
  methods: {
    copyText(){},
    handleReduce: function() {
      this.$router.push({
        name: "exchange"
      });
    },

    handleLog: function() {
      this.$router.push({
        name: "examResult",
        query: {
          log_id: this.loginid
        }
      });
    },

    init() {
      examApi
        .getAssessResult({
          exercise_id: this.exercisid
        })
        .then(res => {
          if (res.res_code == 1) {
            let percents = res.msg.right_percent.toFixed(2) * 100;
            let times = "";
            if (res.msg.total_second < 60) {
              times = res.msg.total_second + "秒";
            } else {
              times =
                Math.floor(res.msg.total_second / 60) +
                "分钟" +
                Math.floor(res.msg.total_second % 60) +
                "秒";
            }
            let decimals = parseInt(res.msg.score.toString().split(".")[1]);
            this.predata_info = res.msg;
            this.percent = percents;
            this.time = times;
            this.loginid = res.msg.log_id
            this.integer = parseInt(res.msg.score);
            this.decimal = decimals;
          } else {
          }
        })
        .catch(error => {
          console.log(error);
        });
    }
  }
};
</script>

<style lang="less" scoped>
/* pages/presentation/presentation.wxss */

.pre_top{
    
    background-repeat: no-repeat;
    background-size: 100%;
    height: 2.5rem;
}
.pre_top_center{
    display: flex;
    align-items:flex-start;
    justify-content: space-around;
    width: 3.3rem;
    height: 1.125rem;
    margin: 0 auto;
    background-repeat: no-repeat;
    background-size: 100%;
    position: relative;
}
.pre_top_center_title{
    font-family: PingFangSC-Medium;
    font-size: 0.12rem;
    color: #FFFFFF;
    letter-spacing: 0;
    text-align: center;
    position: absolute;
    right: 0.22rem;
    top: 0;
    width: 0.15rem;
}
.pre_top_title{
    font-family: PingFangSC-Semibold;
    font-size: 0.25rem;
    display: block;
    margin: 0 auto;
    color: #FF8F43;
    letter-spacing: 0;
    text-align: center;
    padding-top: 0.25rem;
    margin-bottom: 0.34rem;
}

.pre_top .pre_top_left{
    text-align: center;
    margin: 0 auto;
    display: flex;
    align-items: flex-end;
    position: absolute;
    left: 0.38rem;
    top: 0.25rem;
}

.pre_top_left_top{
    font-family: LiGothicMed;
    font-size: 0.125rem;
    color: #FF8F43;
    letter-spacing: 0;
    text-align: center;
    margin-bottom: 0.06rem;
}

.pre_top_left_end{

    font-family: LiGothicMed;
    font-size: 0.4rem;
    color: #FF8F43;
    letter-spacing: 0;
    text-align: center;
}

.number1{
    font-family: LiGothicMed;
    font-size: 0.4rem;
    color: #FF8F43;
    letter-spacing: 0;
    text-align: center;
}

.pre_top_left_end .number2{

    font-family: LiGothicMed;
    font-size: 0.2rem;
    color: #FF8F43;
    letter-spacing: 0;
    text-align: center;
    margin-bottom: 0.05rem;
}

.pre_top .pre_top_right{
    display: flex;
    flex-wrap: wrap;
    width: 1rem;
    position: absolute;
    right: 0.9rem;
    top: 0.35rem;
}

.pre_top_right span{
    margin-bottom: 0.1rem;
    font-family: PingFangSC-Medium;
    font-size: 0.12rem;
    color: #9B2801;
    letter-spacing: 0;
    text-align: center;
}

.pre_desc{
    margin-top: 0.27rem;
}

.pre_desc .pre_desc_title{

    color: rgba(16, 16, 16, 1);
    font-size: 0.2rem;
    text-align: left;
    font-family: SourceHanSansSC-regular;
    margin-left: 0.21rem;
}

.pre_desc_single{
    margin-left: 0.21rem;
    margin-right: 0.19rem;
    margin-top: 0.26rem;
    /* margin-bottom: 0.31rem; */
   
}

.pre_desc_single text{

}

.pre_chart{
    padding-top: 0.36rem;
    background-repeat: no-repeat;
    background-size: 100%;
}

.pre_chart_title{
       margin-left: 0.2rem; 
       font-family: PingFangSC-Semibold;
       font-size: 0.175rem;
       color: #333333;
       letter-spacing: 0;
       position: relative;
       width: 100%;
}

.pre_chart_title::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 30%;
    background: rgba(255, 187, 68, 0.2);
  }

  .pre_share .pre_share_title::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 30%;
    background: rgba(255, 187, 68, 0.2);
  }

.pre_chart_title .level{
    font-family: PingFangSC-Semibold;
    font-size: 0.175rem;
    color: #FF8F43;
    letter-spacing: 0;
}

.pre_desc_single text{
    font-family: PingFangSC-Regular;
    font-size: 0.125rem;
    color: #2C2C2C;
    letter-spacing: 0;
    text-align: justify;
}

.pre_share{
    margin-top: 0.3rem;
}

.pre_share .pre_share_title{
margin-left:0.2rem;
margin-top: 0.3rem;
margin-bottom: 0.25rem;
font-family: PingFangSC-Semibold;
font-size: 0.175rem;
color: #2C2C2C;
letter-spacing: 0;
position: relative;
}

.pre_share_main {
    margin-left: 0.21rem;
    margin-right: 0.17rem;
color: rgba(16, 16, 16, 1);
font-size: 0.07rem;
text-align: left;
font-family: PingFangSC-regular;
background: #F4F5F7;
border-radius: 0.025rem;
font-family: PingFangSC-Regular;
font-size: 0.125rem;
color: #2C2C2C;
letter-spacing: 0;
text-align: justify;
line-height: 0.2rem;
margin-top: 0.15rem;
}

.pre_share_main .type{
    color: #FF8F43;
}

.pre_share_main .pre_share_main_desc{
    padding-left: 0.1rem;
    padding-right: 0.1rem;
    /* padding-top: 0.1rem; */
    padding-bottom: 0.1rem;
    display: block;
}

.pre_end_middle{
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 0.3rem;
    margin-bottom: 0.3rem;
}

.pre_end_middle .desc{
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #676767;
    letter-spacing: 0;
margin-right: 0.04rem;
}
.pre_end_middle .code{
    font-family: PingFangSC-Medium;
font-size: 0.14rem;
color: #FF8F43;
letter-spacing: 0.01rem;
}


.pre_end_middle button{
    width: 0.3rem;
    height: 0.18rem;
    margin: 0;
    line-height: 0.18rem;
border-radius: 0.025rem;
background: #F2F2F2;
font-family: PingFangSC-Regular;
font-size: 0.11rem;
color: #676767;
letter-spacing: 0;
margin-left: 0.15rem;
padding: 0;
border: none;
}

.pre_end_end button{
  display: block;
  margin: 0 auto;
width: 2.5rem;
height: 0.38rem;
line-height: 0.38rem;
/* border: 1px  solid rgba(187, 187, 187, 1); */
background-image: linear-gradient(180deg, #FFC15A 3%, #F5A623 100%);
border-radius: 0.05rem;
/* border-radius: 0.05rem; */
font-family: PingFangSC-Medium;
font-size: 0.16rem;
color: #FFFFFF;
letter-spacing: 0;
}

.answer{
    color: rgba(16, 16, 16, 1);
    font-size: 0.13rem;
    text-align: center;
    font-family: PingFangSC-regular;

    display: block;
    margin: 0 auto;

    margin-top: 0.15rem;
    margin-bottom: 0.76rem;
    font-family: PingFangSC-Regular;
    font-size: 0.125rem;
    color: #676767;
    letter-spacing: 0;
    text-decoration: underline;
}

.pre_chart_main_single .block{
    width: 0.2rem;
font-family: Arial;
/* border: 1px  solid rgba(187, 187, 187, 1); */
/* background: #F4F5F7; */
background-image: linear-gradient(180deg, #FF8F43 0%, #FFDDA2 100%);
}

.pre_chart_main_single text{
font-size: 0.1rem;
display: block;
margin: 0 auto;
font-family: PingFangSC-Regular;
/* color: #676767; */
color: #FF8F43;
letter-spacing: 0;
text-align: center;
margin-top: 0.06rem;
}

.pre_chart_main_single2 .block{
    width: 0.2rem;
    font-family: Arial;
    /* border: 1px  solid rgba(187, 187, 187, 1); */
    background: #F4F5F7;
}

.pre_chart_main_single2 text{
    font-size: 0.1rem;
    display: block;
    margin: 0 auto;
    font-family: PingFangSC-Regular;
    color: #676767;
    letter-spacing: 0;
    text-align: center;
    margin-top: 0.06rem;
    }

.pre_chart_main{
    display: flex;
    align-items: flex-end;
    justify-content: space-around;
    margin-left: 0.17rem;
    margin-right: 0.19rem;
}

.pre_chart_main2 .charts{
    width: 3.35rem;
    height: 2.35rem;
    background: #FDF4E6;
    border-radius: 0.05rem;
    display: block;
    margin: 0 auto;
    border-bottom: 0.01rem solid #D8D8D8;
    /* margin-top: 0.15rem; */
    position: relative;
}
.pre_chart_main2{
    margin-bottom: 0.25rem;
}

.cycle{
    width:0;
    height:0;
    border-width:0.14rem;
    border-style:solid;
    border-color:transparent transparent #FDF4E6;/*透明 透明  灰*/
    /* position: absolute; */
    margin-left: 0.5rem;
}

.charts_desc{
    width: 2.53rem;
    display: flex;
    margin: 0 auto;
    align-items:center;
    justify-content: space-around;
    margin-top: 0.05rem;
}

.charts_center{
    width: 2.53rem;
    display: flex;
    margin: 0 auto;
    align-items:flex-end;
    justify-content: space-around;
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    margin: auto;
}

.charts_center .single .block{
    width: 0.275rem;
    /* height: 1.465rem; */
    background-image: linear-gradient(180deg, #FF8F43 0%, #FFDDA2 100%);
}

.charts_center .single{
    margin-left: 0.1rem;
}

.charts_center .single text{
    display: block;
    margin: 0 auto;
    font-family: PingFangSC-Medium;
    font-size: 0.11rem;
    color: #FF8F43;
    letter-spacing: 0;
    text-align: center;
}

.charts_desc text{
    font-family: PingFangSC-Regular;
    font-size: 0.11rem;
    color: #676767;
    letter-spacing: 0;
}

.pre_desc2{
    margin-left: 0.2rem;
    margin-right: 0.2rem;
}

.pre_desc2 .pre_desc_single{
    margin: 0;
    padding-bottom: 0.1225rem;
    border-bottom: 1px dotted  #FF8F43;
    margin-top: 0.1225rem;
}

.pre_desc_single_title{
    display: flex;
    align-items: center;
    /* margin-top: 0.1225rem; */
    margin-bottom: 0.06rem;
}

.fraction{
    font-size: 0.1rem;
}

.pre_desc_single_title img{
    width: 0.165rem;
    height: 0.165rem;
    margin-right: 0.1rem;
}

.pre_desc_single_title text{
    font-family: PingFangSC-Medium;
font-size: 0.14rem;
color: #FF8F43;
letter-spacing: 0;
/* line-height: 0.2rem; */
}

.pre_desc_single_desc{
    margin-left: 0.28rem;
    font-family: PingFangSC-Regular;
font-size: 0.125rem;
color: #2C2C2C;
display: block;
/* margin-top: 0.06rem; */
/* margin-bottom: 0.1225rem; */
/* letter-spacing: 0;
text-align: justify; */
/* line-height: 0.2rem; */
}

.title_back{
    background: #FFDDA2;
    width: 1.45rem;
    height: 0.1rem;
    position: absolute;
    bottom: 0;
}
</style>