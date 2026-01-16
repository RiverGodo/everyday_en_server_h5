<template>
  <div>
    <div class="study-record">
      <div class="study-record-header">
        <div class="study-record-item">
          <div>{{ exercise_total_count }}</div>
          <div>练习次数</div>
        </div>
        <div class="study-record-item">
          <div>{{ secondtominute(total_use_time) }}</div>
          <div>练习时长</div>
        </div>
      </div>

      <div class="study-record-body">
        <sectionList :dataSource="exercisesGroup" headerName="recordHeader" itemName="recordItem"></sectionList>
      </div>
    </div>
  </div>
</template>

<script>
import * as api from "../../../api/data.js";
import sectionList from "../../../components/sectionList"
export default {
  name: "studyRecord",
  data() {
    return {
      exercise_total_count: 10,
      total_use_time: "12:16",
      exercisesGroup: []
    };
  },
  methods: {
    secondtominute(totalSecond) {
      var hour = parseInt(totalSecond / 3600);
      if (hour.toString().length == 1) {
        hour = "0" + hour;
      }
      var minute = parseInt((totalSecond % 3600) / 60);
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      return hour + ":" + minute;
    },

    exercisesConvert(exercises) {
      let exercisesGroup = [];
      for (let exercise of exercises) {
        let key = this.dateFormat(new Date(exercise.create_time), "yyyy年MM月");
        exercise.stateName = exercise.state == 0 ? "未完成" : "已完成";
        exercise.createTime = this.dateFormat(
          new Date(exercise.create_time),
          "yyyy-MM-dd hh:mm"
        );
        let groupExist = false;
        for (let group of exercisesGroup) {
          if (group.key == key) {
            groupExist = true;
            group.children.push(exercise);
          }
        }
        if (!groupExist) {
          exercisesGroup.push({
            isExpand: true,
            key,
            children: [exercise]
          });
        }
      }
      this.exercisesGroup = exercisesGroup;
      console.log(this.exercisesGroup);
      
    },
    dateFormat(date, fmt) {
      var o = {
        "M+": date.getMonth() + 1, //月份
        "d+": date.getDate(), //日
        "h+": date.getHours(), //小时
        "m+": date.getMinutes(), //分
        "s+": date.getSeconds(), //秒
        "q+": Math.floor((date.getMonth() + 3) / 3), //季度
        S: date.getMilliseconds() //毫秒
      };
      if (/(y+)/.test(fmt)) {
        fmt = fmt.replace(
          RegExp.$1,
          (date.getFullYear() + "").substr(4 - RegExp.$1.length)
        );
      }
      for (var k in o) {
        if (new RegExp("(" + k + ")").test(fmt)) {
          fmt = fmt.replace(
            RegExp.$1,
            RegExp.$1.length == 1
              ? o[k]
              : ("00" + o[k]).substr(("" + o[k]).length)
          );
        }
      }
      return fmt;
    }
  },
  mounted() {
    api.getExerciseDetailList().then(res => {
      (this.exercise_total_count = res.msg.exercise_total_count),
        (this.total_use_time = res.msg.total_use_time);
      this.exercisesConvert(res.msg.exercise);
    });
  },
  components:{
      sectionList
  }
};
</script>

<style lang="less" scoped>

.study-record-header {
  display: flex;
  justify-content: center;
  align-items: center;
  padding-top: 0.35rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid #EEEEEE;
}

.study-record-item {
  text-align: center;
  flex: 0 0 40%;
  border-right: 0.01rem solid #eee;
}

.study-record-item:last-child {
  border-right: 0;
}

.study-record-item div:first-child {
  opacity: 0.8;
  font-size: 0.2rem;
  color: #030303;
  letter-spacing: 0;
}

.study-record-item div:last-child {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  margin-top: 0.1rem;
}


</style>
