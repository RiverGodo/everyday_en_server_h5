<template>
  <div class="report_wrapper">
    <div class="bg">
      <img class="img" src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/bg.png" />
      <span class="mem"></span>
      <span class="lines"></span>
    </div>
    <!--个人阅读能力-->
    <div class="chart info">
      <div class="user_scores">
        {{userInfo.nickname}}的阅读能力:
        <span class="scores" :style="setStyleColor">{{average_scores}}TL</span>
      </div>
      <div class="user_tap">
        <div class="tab_detail tab_detail_left">
          <img
            class="tab_img"
            src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/crown.png"
          />
          <span>阅读水平：</span>
          <span class="tab_color">{{avg_grade}}</span>
        </div>
        <div class="tab_detail tab_detail_right">
          <img
            class="tab_img"
            src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/time.png"
          />
          <span>阅读时间：</span>
          <span
            class="tab_color"
          >{{avg_word_time > 999 ? `>999` :avg_word_time }}词/分</span>
        </div>
        <div class="tab_detail" style="width:100%">
          <img
            class="tab_img"
            src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/grade.png"
          />
          <span>全省排名：</span>
          <span class="tab_color">恭喜你超越了全省{{rank}}的学生</span>
        </div>
      </div>
      <img
        class="link link_l"
        src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/link.png"
      />
      <img
        class="link link_r"
        src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/link.png"
      />
    </div>
    <!--天利指数对应表-->
    <div class="region chart" v-if="average_scores>0">
      <div class="chart_title">
        <span class="tilte">天利指数对应表</span>
        <img
          class="region_intro"
          @click="modelIntro(true)"
          src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/intro.png"
        />
      </div>
      <div class="re_img">
        <img
          class="re_image"
          :src="`http://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/adaptiveTl-${level}.png`"
        />
      </div>
      <div class="re_des">
        您的阅读能力为
        <span class="num">{{average_scores}}TL</span>，对应能力等级为
        <span class="num">{{level}}级</span>
        <img
          class="re_image"
          @click="modelDes"
          src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/intro.png"
        />
      </div>
      <div class="re_content">
        <div class="re_icon">
          <img
            class="re_icon_image"
            src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/yes.png"
          />
        </div>
        <div class="re_title">
          根据
          <span class="re_color" @click="modelIntro(true)">天利指数</span>
          计算结果{{avg_grade | tlExponent}}
        </div>
      </div>
    </div>
    <div class="line chart" v-show="average_scores > 0">
      <div class="chart_title">
        <span class="tilte">排名情况</span>
        <span class="tilte_small">* 红色竖线即是您所在的分数区间</span>
      </div>
      <div id="chart1" class="chart_line"></div>
    </div>
    <div class="radar chart" v-show="rader_data.length > 0">
      <div class="chart_title">
        <span class="tilte">知识点掌握情况</span>
      </div>
      <div id="radar1" class="chart_radar"></div>
      <div id="gunter1" class="chart_radar"></div>
      <!-- <chart-radar raderData="{{rader_data}}" class="chart_radar" /> -->
      <!-- <chart-gunter gunterData="{{gunter_data}}" sections="{{gunter_section}}" class="chart_radar" /> -->
      <div class="gunter_legend">
        <div class="gunter_block" v-for="(item, index) in gunter_section" :key="index">
          <div>
            <div class="gunter_color" :style="{'background':item.color}"></div>
            {{item.name}}
          </div>
        </div>
        <div>
          <div class="gunter_color">
            <img
              class="gunter_svg"
              src="https://sfile.tledu100.com/yytfk/wxa/images/evaluatingChart/person.png"
            />
          </div>个人能力
        </div>
      </div>
      <div class="dashed"></div>
      <div class="result">
        <div class="re_tilte">此图详细的反映了您的知识点掌握情况</div>
        <div class="result_block" v-for="(pies,pies_idx) in pie_data" :key="pies_idx">
          <span class="label"></span>
          <div class="result_detail">您的{{knowledgePoint[pies_idx]}}水平属于【{{pies[1]}}】,{{pies[3]}}</div>
        </div>
      </div>
      <div class="answer_record" v-if="page_type == 1 && type == 1">
        <!-- <button class="find_study_footer" @click="handleStudy(1)">查看学习方案</button> -->
        <!-- <button class="answer_btn" @click="getHistoryEvaluating">查看答题记录</button> -->
      </div>
    </div>
    <!--折线图-->
    <div class="broken chart" v-show="type == 2 && broken_date.length > 0">
      <div class="chart_title">
        <span class="tilte">分数变化趋势</span>
      </div>
      <div class="broken_block">
        <div class="broken_flex">
          <div class="broken_flex_left">{{cur_time}}</div>
          <div class="broken_flex_right">
            <span
              v-for="(item,index) in gunter_data"
              :key="index"
              :class="['label',`label${index+1}`]"
            >{{item.name}}：{{item.coord}}</span>
            <span class="label"></span>
          </div>
        </div>
        <div class="chart-broken" v-show="broken_data.length>0">
          <div id="chartBroken1"></div>
        </div>
        <div class="broken_flex_right broken_bom">
          <div class="label" v-for="(item,index) in gunter_data" :key="index">
            <span :class="['tip' ,`label${index+1}`]">一</span>
            {{item.name}}
          </div>
        </div>
        <div class="chart-broken" v-show="broken_score_date.length>0">
          <div id="chartBroken2"></div>
        </div>
        <div class="result_block" v-for="(item,index) in brokenTitle" :key="index">
          <span class="label"></span>
          <div class="result_detail">{{item}}</div>
        </div>
        <!-- <button class="broken_footer" v-if="page_type == 1" @click="handleStudy(1)">继续下阶段学习</button> -->
      </div>
    </div>
    <div class="chart">
      <div class="chart_title">
        <span class="tilte">推荐学习方案</span>
      </div>
      <div class="recommend">
        据最近发展区理论，推荐进入
        <span v-if="level>=1 && level<=4" class="recommendCom">基础营&nbsp;</span>
        <span v-if="level>=5 && level<=8" class="recommendCom">进阶营&nbsp;</span>
        <span v-if="level>=9" class="recommendCom">冲刺营&nbsp;</span>学习，在自己能力水平较舒适的区域，增加一定难度的内容，让自身即不会因太难而学不懂，也有一些可挑战的成就感，适宜自己的学习方案，让自己得到最有效的提升！
      </div>
      <div class="recommendNum">
        <span v-if="code">课程兑换码：</span>
        <span class="num" v-if="code">{{code}}</span>
        <div class="copy" id="copys" v-if="code" :data-clipboard-text="code" @click="copy">复制</div>
        <span v-else>课程兑换码：本批次兑换码已发放完毕，请联系微信号【TLJY000】获取最新兑换码</span>
      </div>
      <button class="recommendBtn" @click="toExchange">去兑换训练营</button>
    </div>
    <div class="answerBtn" @click="getHistoryEvaluating">答题记录</div>
    <!-- 等级说明 -->
    <div class="exchange-mode" v-if="show_des">
      <div class="exchange-subject" v-if="hidden_intro" style="width:620rpx">
        <div class="m_top_title">说明</div>
        <div class="m_solid"></div>
        <div class="m_detail">
          <div v-for="(item,index) in des" :key="index">
            <div class="m_content">
              <div class="m_text" v-if="item">{{item}}</div>
            </div>
          </div>
        </div>
        <div class="model_btn" @click="modelDes(false)">我知道了</div>
        <div class="exchange-close" @click="modelDes(false)">+</div>
      </div>
    </div>
    <!--说明弹框-->
    <div class="exchange-mode" v-if="show_intro">
      <div class="exchange-subject" v-if="hidden_intro" style="width:620rpx">
        <div class="m_top_title">说明</div>
        <div class="m_solid"></div>
        <div class="m_detail">
          <div v-for="(item,index) in intro" :key="index">
            <div class="m_title">{{item.title}}</div>
            <div class="m_content">
              <div class="m_text" v-if="item.content">{{item.content}}</div>
              <img v-else class="m_img" :src="item.img" />
            </div>
          </div>
        </div>
        <div class="model_btn" @click="modelIntro(false)">我知道了</div>
        <div class="exchange-close" @click="modelIntro(false)">+</div>
      </div>
    </div>
    <!-- 回首页面 -->
    <!-- <div class="back-home" @click="$router.push({name:'home'})">
      <img src="@/assets/images/home/home.png" alt="">
    </div>-->
  </div>
</template>

<script>
import Clipboard from "clipboard";
import * as userApi from "@/api/data.js";
import { getAdaptEvaluationReport } from "@/api/adaptive.js";
import { dateFormat } from "@/libs/timeFormate.js";
export default {
  name: "adaptiveReport",
  data() {
    return {
      userInfo: {},
      avg_grade: "", //登记
      grade_level: "", //优秀水平
      knowledgePoint: [
        "主旨大意",
        "细节理解",
        "推理判断",
        "词义猜测",
        "七选五"
      ],
      result_intro: [
        "还有很大潜力可以挖掘，建议往后在重点学习相关内容，相信会有显著的提升。",
        "基础题型还不是太牢靠，建议在往后的学习过程中要注意基础，答卷时候一定要仔细审题，切忌马虎大意。",
        "已经很不错了呢，可以在接下来的学习中注重一下稍有些难度的题型，可以给自己设立稍微高一些目标哦",
        "非常好！相信在平时的学习中该部分你也一定属于拔尖水平，还请戒骄戒躁继续保持。"
      ],
      rank: "0", //全省排名百分比
      lead_rank: "0", //领先百分比
      answer_time: 0, //答题时间
      avg_word_time: 0,
      gunter_data: [],
      gunter_section: [],
      pie_data: [], //饼图数据
      rader_data: [], //雷达图数据
      broken_data: [], //多折线图数据
      broken_date: [], //多折线图日期
      broken_score_date: [], //单折线图阅读能力数据
      average_scores: "0", //平均阅读水平
      type: 1, //类型（1:测评，2:方案题）
      page_type: 1, //page_type 1正常进入  2历史进入
      evaluation_user_id: 0, //用户做题记录id（测评时为evaluation_user_id，方案时为scheme_user_id）
      scheme_user_id: 0, //用户方案id
      scheme_id: 0, //用户方案id
      show_intro: false, //说明弹框
      show_des: false, // 等级说明
      hidden_intro: true, //提高流畅度
      cur_time: "",
      scrollTop: 0,
      level: 1,
      code: ""
    };
  },
  created() {
    // 从路由拿到参数
    let routeParams = this.$route.query;
    this.page_type = +routeParams.page_type;
    // this.type = +routeParams.type;
    this.scheme_user_id = +routeParams.scheme_user_id;
    this.scheme_id = +routeParams.scheme_id;
    this.evaluation_user_id = +routeParams.evaluation_user_id;
    this.init();
  },
  mounted() {
    const clipboard = new Clipboard("#copys");
    userApi.getUserInfo().then(userInfo => {
      this.userInfo = userInfo.msg;
    });
    // 监听浏览器回退
    if (window.history && window.history.pushState) {
      history.pushState(null, null, document.URL);
      window.addEventListener("popstate", this.listenBack, false);
    }
  },
  methods: {
    init() {
      this.handleGetEvaluationReports();
    },
    handleGetEvaluationReports() {
      let object_id = this.evaluation_user_id;
      getAdaptEvaluationReport({ type: this.type, object_id: object_id }).then(
        res => {
          let broken_date = [];
          let broken_data = [
            {
              color: "#62BB00",
              datas: []
            },
            {
              color: "#F5A623",
              datas: []
            },
            {
              color: "#F16B31",
              datas: []
            },
            {
              color: "#3F8BE7",
              datas: []
            },
            {
              color: "#C626EE",
              datas: []
            }
          ];
          let broken_score = [];
          let data = res.data;
          this.avg_word_time = res.msg[0].avg_word_time;
          if (data) {
            data.map(item => {
              broken_date.push(dateFormat(new Date(item.create_time), "MM-dd"));
              let sum_score = 0;
              item.image.score.map((s, index) => {
                broken_data[index].datas.push(s);
                sum_score += s;
              });
              broken_score.push(sum_score / 5);
            });
          }
          let cur_data = res.msg[0];
          let image = cur_data.image;
          let cur_time = dateFormat(
            new Date(cur_data.create_time),
            "yyyy-MM-dd"
          );
          if (image.grade) {
            image.grade.map(item => {
              item.length = 4;
              item[0] = Number((item[0] * 100).toFixed(0));
              switch (item[1]) {
                case "较差":
                  item[2] = "#8C9095";
                  item[3] = this.result_intro[0];
                  break;
                case "中等":
                  item[2] = "#F16B31";
                  item[3] = this.result_intro[1];
                  break;
                case "良好":
                  item[2] = "#62BB00";
                  item[3] = this.result_intro[2];
                  break;
                case "优秀":
                  item[2] = "#F5A623";
                  item[3] = this.result_intro[3];
                  break;
              }
            });
          }
          //甘特图数据
          let section_list_area = []; //甘特图区间
          if (image.section_list) {
            image.section_list.map(item => {
              let area_sec = [];
              item.unshift(0);
              item.sort();
              item.push(100);
              item.map((t, i) => {
                if (i > 0) {
                  area_sec.push(item[i] - item[i - 1]);
                }
              });
              section_list_area.push(area_sec);
            });
          }
          let gunter_section = [
            {
              name: "较差区间",
              color: "#c9cce0"
            },
            {
              name: "中等区间",
              color: "#f6a500"
            },
            {
              name: "及格区间",
              color: "#ec8345"
            },
            {
              name: "优秀区间",
              color: "#be4f22"
            }
          ];
          let gunter_data = [];
          if (image.score) {
            image.score.map((sitem, sindex) => {
              gunter_data.push({
                name: this.knowledgePoint[sindex],
                coord: sitem,
                level: section_list_area[sindex]
              });
            });
          }
          let broken_score_date = [
            {
              color: "#f16b31",
              datas: broken_score
            }
          ];
          let minute = Math.floor(cur_data.answer_time / 60);
          let second = cur_data.answer_time % 60;
          let answer_time =
            minute != 0
              ? minute + "分"
              : "" + second != 0
              ? second + "秒"
              : 0 + "秒";

          this.cur_time = cur_time;
          this.answer_time = answer_time;
          this.broken_data = broken_data;
          this.broken_date = broken_date;
          this.gunter_data = gunter_data;
          this.gunter_section = gunter_section;
          this.broken_score_date = broken_score_date;
          this.avg_grade = image.level_describe;
          this.grade_level = image.grade_rank;
          this.rader_data = image.score;
          this.pie_data = image.grade;
          this.rank = (image.rank[1] * 100).toFixed(0) + "%";
          this.lead_rank = ((1 - image.rank[1]) * 100).toFixed(0) + "%";

          this.level = image.level;
          this.code = image.code;

          this.average_scores = (
            image.score.reduce(function(prev, cur, index, array) {
              return prev + cur;
            }) / 5
          ).toFixed(0);
          this.$chart.line1("chart1", { rank: this.rank ,tl:this.average_scores});
          this.$chart.radar("radar1", this.rader_data);
          this.$chart.gunter("gunter1", this.gunter_data, this.gunter_section);
          this.$chart.brokenLine(
            "chartBroken1",
            this.broken_date,
            this.broken_data
          );
          this.$chart.brokenLine(
            "chartBroken2",
            this.broken_date,
            this.broken_score_date
          );
        }
      );
    },
    modelIntro(currrentStatus) {
      let status = currrentStatus;
      this.show_intro = status;
      if (status) {
        this.$toast("加载中...");
        this.show_intro = true;
        let self = this;
        setTimeout(() => {
          self.$toast.clear();
        }, 300);
      } else {
        this.hidden_intro = true;
        this.show_intro = false;
      }
    },
    modelDes(currrentStatus) {
      let status = currrentStatus;
      this.show_des = status;
      if (status) {
        this.$toast("加载中...");
        this.show_des = true;
        let self = this;
        setTimeout(() => {
          self.$toast.clear();
        }, 300);
      } else {
        this.hidden_intro = true;
        this.show_des = false;
      }
    },
    handleStudy(status) {
      this.$router.push({
        name: "study"
      });
    },
    // 复制
    copy() {
      this.$toast("复制成功");
    },
    toExchange() {
      this.$router.push({
        name: "exchange"
      });
    },
    // 答题记录
    getHistoryEvaluating() {
      this.$router.push({
        name: "examResult",
        query: {
          status: 1,
          type: 1,
          object_id: this.evaluation_user_id
        }
      });
    },
    // 监听回退
    listenBack() {
      this.$router.push({
        name: "home"
      });
    }
  },
  computed: {
    setStyleColor: function() {
      let item = this.average_scores;
      var arr = [
        "#FF7875",
        "#FF9C6E",
        "#FFC069",
        "#FFD666",
        "#95DE64",
        "#5CDBD3",
        "#69C0FF",
        "#85A5FF",
        "#B37FEB"
      ];
      var num = parseInt(item / 10) - 1;
      if (num >= 8) {
        num = 8;
      }
      if (num <= 0) {
        num = 0;
      }
      return "color:" + arr[num];
    },
    des: function() {
      let des_arrr = [
        "天利指数是基于适性教育的思想，依托历年天利联考的沉淀数据，经过数据清洗、试题参数估计、学生能力估计和垂直等值之后，修订出来的衡量阅读文本可读性，也即阅读文章的难度的计量标尺。为了符合用户理解习惯，我们将天利指数的区间范围变换至0至100。",
        "天利阅读等级水平是结合天利指数和学生实际水平而修订出来的评价性指标。在修订等级的过程中，我们邀请多位教研、教学专家和一线教师，从阅读能力的角度，对学生群体进行画像，确立了三个主要等级。在此基础上，我们采用bookmark方法对每种等级所应该流畅阅读的文本进行了筛选、划分，形成了等级化的基础题库。",
        "由于在修订天利指数的过程中，我们预先考虑了学生能力的因素，因此，天利指数在衡量文本难度与学生能力之间具备等价性，可以直接进行计算。等价性的特征使得我们可以直接计算学生对每一篇文章的“读懂”的概率，我们将学生对每一个等级内全部文章读懂的概率进行平均处理，作为学生对当前能力等级的掌握概率，若高于80%则视为掌握，反之则视为未掌握。"
      ];
      return des_arrr;
    },
    brokenTitle: function() {
      var title_arr = [
        "折线图直观的反映着你一段时间内的学习成果，从图中来看，这段时间内，你的英语阅读能力正在稳步提升，戒骄戒躁，继续保持呦，来进行下一阶段的学习吧！",
        "折线图直观的反映着你一段时间内的学习成果，从图中来看，这段时间内，学习效果不大好呢，不要灰心，集中精力，提起斗志，为了让折线图上升继续下一阶段的战斗吧！",
        "折线图直观的反映着你一段时间内的学习成果，从图中来看，这段时间内，阅读能力有升有降，似乎不大稳定，也许是知识点掌握不好，也许是某次做题时粗心大意，不管怎样，总结经验，记住教训，为了让折线图一路上升而努力吧！"
      ];
      return title_arr;
    },
    intro: function() {
      var tl_arr = [
        {
          title: "天利指数是什么？",
          content:
            "天利教育集团利用项目反应理论中的逻辑三参数模型及TL难度指数计算公式，通过对阅读文本的测量和对学生能力的测量，分别得出阅读文本的难度和学生的能力水平等数据即为天利指数。"
        },
        {
          title: "天利指数有什么用？",
          content:
            "通过测试，能得出学生阅读能力的天利指数，并在此基础上为其进行推荐合适的书籍及学习做题方案，从而有针对性的帮助学生在循序渐进（从易到难）的过程中，提高英语阅读能力。"
        },
        {
          title: "天利指数对应表",
          img:
            "http://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/state4.png"
        }
      ];
      return tl_arr;
    }
  },
  filters: {
    tlExponent: function(i) {
      var tl_arr = [
        "您的英语阅读能力稍显不足，您的基础较差，词汇量尤显不足，解题能力极其有限，建议您从背单词着手，丰富词汇量才能更好地理解文意，如此夯实基础才能更好地理解语篇进而实现准确解题！",
        "您的英语阅读能力中等，您的基础比较扎实，理解语意基本没有问题，但部分知识点掌握不太牢固，导致解题的时候仍然会有丢分项，建议您丰富词汇量并加强知识点掌握。继续努力，您距离优秀只差一步了！",
        // "您的英语阅读能力及格，您基础比较扎实，理解文章大意基本没有问题，但部分知识点掌握不太牢固，句子中出现的生词，词义猜测不准确，导致答题的时候仍然会有丢分项，建议您丰富词汇量，并加强知识点掌握能力。继续努力，距离优秀只差一步了！",
        "您的英语阅读能力优秀，您的基础非常扎实，词汇量也很丰富，语法掌握熟练度高，但切记不要骄傲，须戒急戒躁，继续努力，满分试卷等着你哟。来深入学习解题技巧，打破瓶颈，冲击更高分吧！"
      ];
      switch (i) {
        case "较差":
          return tl_arr[0];
          break;
        case "中等":
          return tl_arr[1];
          break;
        case "及格":
          return tl_arr[2];
          break;
        case "优秀":
          return tl_arr[3];
          break;
      }
    }
  },
  destroyed() {
    window.removeEventListener("popstate", this.listenBack, false);
  }
};
</script>

<style lang="less" scoped>
.report_wrapper {
  display: flow-root;
  background: #f5f5f5;
  padding: 0.1rem;
  position: relative;
  .back-home {
    position: fixed;
    bottom: 10%;
    right: 5%;
    width: 0.2rem;
    height: 0.2rem;
    line-height: 0.2rem;
    text-align: center;
    border-radius: 100%;
    background: #eee;
    border: 1px solid #ddd;
    img {
      width: 90%;
    }
  }
  /* 全局 */
  .highlight {
    color: #f5a623;
  }
  .dashed {
    border-bottom: 0.01rem dashed #e2e3e4;
    height: 0.01rem;
    margin: 0.2rem 0;
  }

  .result_block {
    position: relative;
  }
  .result_detail {
    margin: 0.075rem 0;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #8c9095;
    text-align: justify;
    line-height: 0.18rem;
    padding-left: 0.1rem;
  }
  .result_block .label {
    width: 0.05rem;
    height: 0.05rem;
    background: #f5a623;
    display: block;
    position: absolute;
    top: 0.05rem;
    border-radius: 0.025rem;
  }
  /* bg */
  .bg {
    width: 100%;
    position: absolute;
    top: -0.4rem;
    left: 0;
  }
  .bg .img {
    width: 100%;
    position: absolute;
    top: 0;
    left: 0;
  }
  .bg .mem {
    position: absolute;
    top: 0.75rem;
    left: 0.15rem;
    font-family: PingFangSC-Medium;
    font-size: 0.2rem;
    color: #ffffff;
  }
  .bg .lines {
    position: absolute;
    top: 1.18rem;
    left: 0.15rem;
    width: 0.25rem;
    height: 0.03rem;
    display: block;
    background: white;
    opacity: 0.8;
  }
  /* chart */
  .chart {
    padding: 0.125rem;
    margin-top: 0.1rem;
    background: white;
    border-radius: 0.05rem;
  }
  .chart .chart_title {
    width: 100%;
    position: relative;
    z-index: 600;
  }

  .chart .chart_title .tilte {
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #030303;
  }
  .chart_line {
    height: 3rem;
    width: 100%;
    display: block;
  }
  #chart1 {
    position: relative;
    z-index: 1;
    width: 3rem;
    margin: 0 auto;
  }

  /* info */

  .info {
    /* height: 1.3rem; */
    z-index: 20;
    position: relative;
  }
  .info .link {
    width: 0.07rem;
    height: 0.28rem;
    position: absolute;
    bottom: -0.195rem;
  }
  .info .link_l {
    left: 0.31rem;
  }
  .info .link_r {
    right: 0.31rem;
  }
  .user_scores {
    font-family: PingFangSC-Regular;
    font-size: 0.16rem;
    color: #353535;
    letter-spacing: 0;
    text-align: left;
  }
  .user_scores .scores {
    font-family: PingFangSC-Medium;
    font-size: 0.2rem;
    letter-spacing: 0;
    text-align: center;
    vertical-align: -4%;
  }
  .user_tap {
    margin-top: 0.25rem;
    display: flex;
    flex-wrap: wrap;
  }
  .tab_detail {
    margin-bottom: 0.17rem;
    width: 50%;
    font-family: PingFangSC-Regular;
    font-size: 0.13rem;
    color: #8c9095;
  }
  .tab_detail_left{
    flex: 0 0 45%;
  }
  .tab_detail_right{
    flex: 0 0 55%;
  }
  .tab_detail .tab_img {
    width: 0.2rem;
    height: 0.2rem;
    position: relative;
    top: 0.05rem;
    margin-right: 0.07rem;
  }
  .tab_detail .tab_color {
    color: #ffbf4e;
  }
  /* region */
  .region {
    position: relative;
  }
  .region_intro {
    width: 0.12rem;
    height: 0.12rem;
    margin-left: 0.05rem;
  }
  .re_img {
    padding: 0.1rem 0 0 0;
    height: 2.05rem;
  }
  .re_img .re_image {
    width: 100%;
  }
  .re_des {
    display: flex;
    align-items: center;
    margin-top: 0.15rem;
    padding-left: 0.25rem;
    padding-bottom: 0.2rem;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #030303;
    text-align: center;
    border-bottom: 0.01rem dashed #e2e3e4;
  }
  .re_des .num {
    color: #ffbf4e;
  }
  .re_des .re_image {
    display: inline-block;
    width: 0.12rem;
    height: 0.12rem;
    margin-left: 0.1rem;
  }
  .re_content {
    display: flex;
    margin: 0.29rem 0 0.1rem 0;
  }
  .re_content .re_icon {
    width: 0.28rem;
    height: 0.15rem;
    text-align: center;
    padding: 0rem 0.05rem;
  }
  .re_content .re_icon .re_icon_image {
    width: 0.15rem;
    height: 0.15rem;
    margin-top: -0.205rem;
    position: relative;
    top: -0.02rem;
  }
  .re_content .re_title {
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #444444;
    text-align: justify;
    opacity: 0.8;
  }

  .re_content .re_title .re_color {
    color: #ffc069;
    text-decoration: underline;
  }
  /* line */
  .line {
    height: 3.175rem;
    position: relative;
  }
  .line .tilte_small {
    font-family: PingFangSC-Regular;
    font-size: 0.1rem;
    color: #8c9095;
    float: right;
    line-height: 0.28rem;
  }
  /* radar */
  .radar {
    /* height: 2.57rem; */
  }
  .radar .chart_title {
    /* position: absolute;
  z-index: 600; */
  }
  .chart_radar {
    height: 2rem;
    display: block;
    /* margin-top: -0.085rem; */
  }
  #radar1 {
    width: 2rem;
    height: 2rem;
    margin: 0 auto;
  }
  #gunter1 {
    width: 3rem;
    height: 2rem;
    margin: 0 auto;
  }
  .gunter_legend {
    font-family: MicrosoftYaHei;
    font-size: 0.08rem;
    color: #444444;
    letter-spacing: 0;
    display: flex;
    justify-content: space-around;
    padding: 0 0rem;
    flex-wrap: nowrap;
  }
  .gunter_legend .gunter_color {
    width: 0.1rem;
    display: inline-block;
    height: 0.1rem;
    position: relative;
    top: 0.025rem;
    margin-right: 0.025rem;
  }
  .gunter_legend .gunter_svg {
    color: black;
    width: 0.1rem;
    height: 0.1rem;
  }
  /* pie */
  .pie-flex {
    /* height: 4.25rem; */
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    padding: 0.085rem 0.125rem 0.25rem 0.125rem;
  }
  .pie .title {
    text-align: center;
    position: relative;
    /* top: -0.265rem; */
  }

  .pie-flex .pie {
    position: relative;
    z-index: 2000;

    /* margin-top: -0.325rem; */
    width: 50%;
    height: 1.75rem;
    /* padding: 0.1rem; */
  }
  .pie .pie_chart {
    height: 1.25rem;
  }
  .title {
    opacity: 0.8;
    font-family: PingFangSC-Medium;
    font-size: 0.14rem;
    color: #000000;
    position: relative;
    z-index: 5000;
  }
  .title .top {
  }
  .title .grade {
    font-size: 0.12rem;
    color: #f5a623;
  }
  /* result */
  .result {
    /* height: 2.5rem; */
  }
  .result .re_tilte {
    font-family: PingFangSC-Medium;
    font-size: 0.14rem;
    color: #353535;
    letter-spacing: 0;
    text-align: center;
    line-height: 0.18rem;
    margin-bottom: 0.2rem;
  }

  /* broken */
  .broken {
    /* height: 6.86rem; */
  }
  #chartBroken1,
  #chartBroken2 {
    height: 2rem;
    width: 3rem;
    margin: 0 auto;
  }

  .broken_block {
    margin-top: 0.2rem;
  }
  .chart-broken {
    height: 2rem;
  }
  .broken_flex {
    line-height: 0.18rem;
    display: flex;
    background: rgba(238, 238, 238, 0.3);
  }
  .broken_flex_left {
    padding: 0 0.08rem;
    width: 1.175rem;
    font-family: MicrosoftYaHei;
    font-size: 0.1rem;
    color: #8c9095;
    letter-spacing: 0.006rem;
  }
  .broken_flex_right {
    flex-grow: 1;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }
  .broken_bom {
    width: 2.24rem;
    margin: 0 auto;
  }
  .broken_flex_right .label {
    display: block;
    width: 0.7rem;
    font-family: MicrosoftYaHei;
    font-size: 0.1rem;
    color: #8c9095;
    letter-spacing: 0.006rem;
  }
  .broken_flex_right .label1 {
    color: #62bb00;
  }
  .broken_flex_right .label2 {
    color: #f5a623;
  }
  .broken_flex_right .label3 {
    color: #f16b31;
  }
  .broken_flex_right .label4 {
    color: #3f8be7;
  }
  .broken_flex_right .label5 {
    color: #c626ee;
  }
  .broken_footer {
    background: #f5a623;
    border-radius: 0.02rem;
    width: 1.5rem;
    height: 0.4rem;
    font-family: PingFangSC-Medium;
    font-size: 0.15rem;
    color: #ffffff;
    letter-spacing: 0.005rem;
    text-align: center;
    margin: 0.3rem auto;
    /* line-height: 0.09rem; */
  }
  /* find_study */
  .find_study {
    height: 1.93rem;
  }
  .find_study_title {
    opacity: 0.8;
    font-family: PingFangSC-Regular;
    font-size: 0.14rem;
    color: #000000;
    text-align: center;
    padding: 0.35rem 0.3rem;
  }

  /* answer_record */
  .answer_record {
    text-align: center;
    margin-top: 0.2rem;
    display: flex;
    justify-content: space-around;
  }
  .answer_record .find_study_footer {
    font-size: 0.15rem;
    width: 1.26rem;
    background: #f5a623;
    color: #fff;
    letter-spacing: 0.0054rem;
  }
  .answer_record .answer_btn {
    width: 1.26rem;
    /* height: 0.32rem; */
    /* line-height: 0.32rem; */
    background: white;

    border: 0.01rem solid #8c9095;
    /* border-radius: 0.165rem; */
    /* background: #8c9095; */
    color: #8c9095;
    text-align: center;
    font-size: 0.15rem;
  }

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
    position: relative;
    /* overflow: hidden; */

    /* position: absolute;
  left: 0.5rem;
  top: 0.845rem; */
    /* border-radius: 0.1rem; */
    /* z-index: 999; */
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
}
.child-view {
  width: auto;
}

/* 推荐板块 */
.recommend {
  margin-top: 0.2rem;
  font-family: PingFangSC-Regular;
  font-size: 0.14rem;
  color: #444444;
  letter-spacing: 0;
  text-align: justify;
  line-height: 0.2rem;
}
.recommend .recommendCom {
  color: #ffbf4e;
}
.recommendNum {
  display: flex;
  justify-content: center;
  margin-top: 0.25rem;
  font-family: PingFangSC-Regular;
  font-size: 0.14rem;
  color: #676767;
  letter-spacing: 0;
}
.recommendNum .num {
  color: #ffbf4e;
}
.recommendNum .copy {
  display: inline-block;
  margin-left: 0.1rem;
  width: 0.32rem;
  height: 0.21rem;
  line-height: 0.21rem;
  font-family: PingFangSC-Regular;
  font-size: 0.12rem;
  background: #f2f2f2;
  border-radius: 0.02rem;
  color: #676767;
  text-align: center;
}
.recommendBtn {
  display: block;
  margin: 0 auto;
  margin-top: 0.2rem;
  margin-bottom: 0.1rem;
  width: 1.62rem;
  height: 0.4rem;
  line-height: 0.4rem;
  background: #ffbf4e;
  font-size: 0.15rem;
  color: #fff;
  border-radius: 0.05rem;
}
.recommendBtn:active {
  opacity: 0.8;
}
.answerBtn {
  margin: 0.25rem auto;
  width: 0.92rem;
  height: 0.32rem;
  line-height: 0.32rem;
  border: 1px solid #8c9095;
  border-radius: 0.16rem;
  font-size: 0.14rem;
  color: #8c9095;
  text-align: center;
}
</style>