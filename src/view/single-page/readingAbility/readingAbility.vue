<template>
  <div class="readingAbilityWrapper" :style="{background: reportList.length === 0 ? '#fff':'#ddd'}">
    <template v-if="reportList.length === 0">
      <div class="noTestRecord">
        <img src="http://everyday-en.oss-cn-beijing.aliyuncs.com/bgImg/noneRecord.png" alt />
        <p>当前暂无测评记录</p>
        <button @click="handleToDefaultTest">去测评</button>
      </div>
    </template>

    <div v-show="reportList.length > 0">
      <div class="topWrapper">
        <div class="tl">
          <span class="tlBig">{{reportList[0] ? reportList[0].score : 0 }}TL</span>
          <span class="tlSmall">当前</span>
          <div class="line">
            <div class="lineIn"></div>
          </div>
          <template v-if="reportList.length !== 0">
            <div class="date">测评于 {{reportList[0] | datrfmt('YYYY-MM-DD')}}</div>
          </template>
        </div>
      </div>
      <div class="whiteWrapper echartsLineWrapper">
        <div class="whiteWrapperTitle">
          <p class="leftTitle">阅读能力曲线图</p>
          <p class="rightTitle underLine" @click="handleViewLatestReport">查看最新测评报告</p>
        </div>
        <div id="chartReadingAbility" class="chart_line"></div>
      </div>
      <div class="whiteWrapper testRecordWrapper">
        <div class="whiteWrapperTitle">
          <p class="leftTitle">测评记录</p>
        </div>
        <template v-if="reportList.length !== 0">
          <div class="testRecordItem" v-for="(item,index) in reportList" :key="index">
            <div class="testRecordItemTop">测评图书《{{item.book_name}}》</div>
            <div class="testRecordItemBottom">
              <div class="testRecordItemBottomItemLeft">{{item.create_time | datrfmt('YYYY-MM-DD')}}</div>
              <div class="testRecordItemBottomItemRight">
                个人能力
                <span style="color: #F5A623;">{{item.score}}TL</span>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import * as domapApi from "@/api/domap.js";
import { getDefaultExercise } from "@/api/study.js";
import moment from "moment";
export default {
  name: "",
  data() {
    return {
      defaultExercise: {},
      reportList: []
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    async init() {
      this.handleGetDefaultExercise();
      await this.handleGetReadReportList();
    },
    handleGetDefaultExercise() {
      getDefaultExercise({
        evaluation_type:1
      }).then(res => {
        if (res.res_code === 1) {
          this.defaultExercise = res.msg;
        }
      });
    },
    async handleGetReadReportList() {
      return domapApi.getReportList({
        evaluation_type:1
      }).then(res => {
        if (res.res_code == 1) {
          this.reportList = res.msg.read_report_list;
          this.$chart.lineNormal(
            "chartReadingAbility",
            this.formateEchartsLineData()
          );
        }
      });
    },
    // 没有测评记录默认去测评 2轮 阅读测评
    handleToDefaultTest() {
      if (this.defaultExercise && this.defaultExercise.product_id) {
        this.$router.push({
          name: "product",
          query: {
            product_id: this.defaultExercise.product_id
          }
        });
      }
    },
    handleViewLatestReport() {
      if (this.reportList.length > 0) {
        let latest = this.reportList[0];
        // 1 阅读测评记录 2 阅读学习记录
        if (latest.type === 1) {
          let name = `stageReport`
          if(latest.exercise_type === 6){
            name = `clozeReport`
          }
          this.$router.push({
            name: name,
            query: {
              type: latest.type,
              evaluation_user_id: latest.object_id
            }
          });
        }
        if (latest.type === 2) {
          let name = `stageReport`
          if(latest.exercise_type === 6){
            name = `clozeReport`
          }
          this.$router.push({
            name: name,
            query: {
              type: latest.type,
              scheme_user_id: latest.object_id
            }
          });
        }
      }
    },
    // 格式化echarts需要的数据结构
    formateEchartsLineData() {
      let obj = {};

      let xData = [];
      let yData = [];
      this.reportList.forEach(item => {
        xData.push(moment(item.create_time).format("YYYY-MM-DD"));
        item.value=item.score
        yData.push(item);
      });
      yData = [{create_time:"1900-01-01",value:0,score:0}].concat(yData.reverse())
      xData = ["默认"].concat(xData.reverse()) 
      obj.grid = { right: "10%" };
      obj.xAxis = {
        x: "center",
        type: "category",
        boundaryGap: true,
        axisLabel: {
          //x轴字旋转
          color: "#b2b3b5",
          fontSize: 10,
          align: "center"
          //   interval: 0,
          //   rotate: -30
        },
        axisPointer: {
          show: true
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        boundaryGap: false,
        data: xData
      };
      obj.yAxis = {
        type: "value",
        min: 0,
        max: 100,
        data: yData
      };
      obj.series = [
        {
          type: "line",
          smooth: true,
          itemStyle: {
            color: "#F5A623"
          },
          areaStyle: {
            opacity: 0.9,
            color: {
              type: "linear",
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                {
                  offset: 0,
                  color: "rgba(245,166,35,0.4)" // color at 0% position
                },
                {
                  offset: 1,
                  color: "rgba(245,166,35,0.4)" // color at 100% position
                }
              ],
              global: false
            }
          },
          data: yData
        }
      ];
      obj.tooltip = {
        show: true,
        trigger: "axis",
        position: function(point, params, dom, rect, size) {
          return [`20%`, `10%`];
        },
        backgroundColor: "#458AFF",
        formatter: function(params) {
          var res = ``;
          res +=
           moment(new Date(params[0].data.create_time)).format("YYYY-MM-DD")== "1900-01-01"
              ? "未测评"
              : moment(new Date(params[0].data.create_time)).utcOffset(8).format("YYYY-MM-DD HH:mm:ss");
          res += "<br>当前能力值：" + params[0].data.score;
          res += "TL";
          return res;
        }
      };
      return obj;
    }
  }
};
</script>

<style lang="less" scoped>
.readingAbilityWrapper {
  position: relative;
  width: 100%;
  min-height: 100%;
  background: #dddddd;
  .noTestRecord {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    img {
      width: 175px;
      height: 130px;
    }
    p {
      padding: 10px;
      opacity: 0.8;
      font-family: PingFangSC-Regular;
      font-size: 15px;
      color: #8c9095;
      letter-spacing: 0;
    }
    button {
      margin-top: 40px;
      width: 163px;
      height: 40px;
      line-height: 40px;
      background: #f5a623;
      border-radius: 4px;
      color: #fff;
    }
    button:hover {
      opacity: 0.6;
    }
  }
  .topWrapper {
    width: 100%;
    height: 235px;
    background-image: url("http://everyday-en.oss-cn-beijing.aliyuncs.com/bgImg/reading_ability_top_bg.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;
    .tl {
      padding-top: 65px;
      padding-left: 24px;
      .tlBig {
        font-size: 50px;
        background-image: -webkit-gradient(
          linear,
          0 0,
          0 bottom,
          from(#ffffff),
          to(#ffe1b0)
        );
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
      }
      .tlSmall {
        margin-left: 15px;
        font-family: PingFangSC-Regular;
        font-size: 14px;
        color: #ffffff;
        letter-spacing: 0;
      }
      .line {
        position: relative;
        width: 325px;
        height: 3px;
        background: rgba(255, 255, 255, 0.17);
        border-radius: 8px;
        border-radius: 1.5px;
        .lineIn {
          position: absolute;
          width: 199px;
          height: 3px;
          background-image: linear-gradient(180deg, #ffffff 0%, #ffe1b0 100%);
          border-radius: 8px;
          border-radius: 1.5px;
        }
      }
      .date {
        padding-top: 10px;
        font-family: PingFangSC-Regular;
        font-size: 15px;
        color: #ffffff;
        letter-spacing: 0;
      }
    }
  }
  .whiteWrapper {
    padding: 20px 10px;
    margin: 0 auto;
    margin-bottom: 10px;
    width: 335px;
    background: #ffffff;
    border-radius: 5px;
    border-radius: 5px;
    .whiteWrapperTitle {
      display: flex;
      justify-content: space-between;
      align-items: center;
      .leftTitle {
        padding-bottom: 10px;
        opacity: 0.8;
        font-family: PingFangSC-Regular;
        font-size: 18px;
        color: #030303;
        letter-spacing: 0;
        text-align: justify;
      }
      .rightTitle {
        font-family: PingFangSC-Regular;
        font-size: 12px;
        color: #f5a623;
        letter-spacing: 0;
        text-align: right;
        cursor: pointer;
      }
      .underLine {
        text-decoration: underline;
      }
    }
  }
  .echartsLineWrapper {
    margin-top: -30px;
    #chartReadingAbility {
      position: relative;
      z-index: 1;
      width: 3rem;
      height: 2.5rem;
      margin: 0 auto;
    }
  }
  .testRecordWrapper {
    .testRecordItem {
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      height: 81px;
      border-top: 1px solid #eeeeee;
      .testRecordItemTop {
        opacity: 0.8;
        font-family: PingFangSC-Regular;
        font-size: 16px;
        color: #030303;
        letter-spacing: 0;
      }
      .testRecordItemBottom {
        display: flex;
        justify-content: space-between;
        .testRecordItemBottomItemLeft {
          text-align: left;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #8c9095;
          letter-spacing: 0;
        }
        .testRecordItemBottomItemRight {
          text-align: right;
          font-family: PingFangSC-Regular;
          font-size: 14px;
          color: #8c9095;
          letter-spacing: 0;
        }
      }
    }
  }
}
</style>