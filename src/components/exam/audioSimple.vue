<template>
  <div class="practice-content">
    <div class="practice-listening">
      <div class="listening-name">{{title}}</div>

      <div class="audio-area">
        <div class="progress">
          <div class="time">{{currentTime|secondformat}}</div>
          <div class="progress-area">
            <van-progress :percentage="progress" stroke-width="4" :color="`#f5a623`" :show-pivot="false" />
            <img
              class="progress-tag"
              :style="`left:${progressThumbLeftOffset}px`"
              :src="isPlaying ? 'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/pause.png' : 'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/play.png'"
              @click="audioPlay"
            />
          </div>
          <audio ref='myaudio' :src="src" :autoplay='false'></audio>
          <div class="time">{{duration|secondformat}}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props:{
    title: String,
    src: String
  },
  data() {
    return {
      progressThumbLeftOffset: 0,
      isPlaying: false,
      duration: 0,
      currentTime: 0,
      progress: 0
    };
  },
  mounted(){
    let AudioDom = this.$refs.myaudio
    let self = this
    AudioDom.addEventListener('timeupdate',function() {
      var percent  = AudioDom.currentTime / AudioDom.duration
      self.progress = percent*100
    })
  },
  methods:{
    audioPlay(){
      if(!this.isPlaying){
        this.$refs.myaudio.play()
      }else{
        this.$refs.myaudio.pause()
      }
      this.isPlaying = !this.isPlaying
    }
  },
  filters:{
    secondformat(totalSecond) {
      totalSecond = parseInt(totalSecond);
      var minute = parseInt(totalSecond / 60);
      if (minute.toString().length == 1) {
        minute = "0" + minute;
      }
      var second = totalSecond % 60;
      if (second.toString().length == 1) {
        second = "0" + second;
      }
      return minute + ":" + second;
    }
  }
};
</script>

<style lang="less" scoped>
.practice-content {
  padding: 0.1rem 0.15rem 0 0.15rem;
  overflow: auto;
}

.practice-listening {
  background: #fff;
  box-shadow: 0 0 0.04rem 0.02rem rgba(235, 235, 235, 0.50);
  border-radius: 0.05rem;
  margin-bottom:0.1rem;
}

.listening-name {
  margin-left: 0.15rem;
  padding-top: 0.1rem;
  letter-spacing: 0;
  opacity: 0.8;
  font-size: 0.15rem;
  color: #030303;
} 

.audio-area {
  margin: 0.05rem auto 0 auto;
  display: flex;
  justify-content: center;
  flex-direction: column;
}

.audio-area .progress {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.4rem;
}

.audio-area .progress .progress-area {
  flex: 1;
  height: 0.1rem;
  width: 100%;
  position: relative;
}

.audio-area .progress .progresss {
  margin: 0.08rem auto;
}

.audio-area .progress .progress-tag {
  height: 0.25rem;
  width: 0.25rem;
  background: transparent;
  border-radius: 50%;
  position: absolute;
  top: -0.09rem;
  left: 0;
  padding: 0;
}

.audio-area .progress .time {
  opacity: 0.5;
  font-size: 0.1rem;
  color: #030303;
  letter-spacing: 0.009rem;
  text-align: center;
  width: 0.5rem;
}
</style>