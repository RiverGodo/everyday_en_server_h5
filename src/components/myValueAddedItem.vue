<template>
  <div>
    <div class="product_itemss" @click="tapItem(item.id)">
      <img class="cover" :src="item.img_url" />
      <!-- <img class="icon" wx-if="{{item.type == 1?false:true}}" src="{{item.type == 2?'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/imgs/video.png':'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/imgs/audio.png'}}"> -->
      <div class="content">
        <div class="title">{{ item.title }}</div>
        <div v-if="item.package_type" class="detail">
          <div v-if="item.package_id != 0" class="tag_border">
            <p class="tag_text">{{ item.package_type }}</p>
          </div>
          <p class="state">{{
            datetime_to_date_minute(item.publishing_time)
          }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment"
export default {
  data() {
    return {};
  },
  props:{
      item: {
      type: Object
    },
  },
  methods: {
      tapItem(id){
          this.$router.push({
              name:"bookValueAddedDetail",
              query:{
                  book_id:id
              }
          })
      },
      datetime_to_date_minute (datetime) {
        // console.log(datetime);
        return "1-1 00:00"
    // var date = new Date(datetime)
    // var hour = date.getHours().toString();
    // if (hour.toString().length == 1) {
    //   hour = '0' + hour;
    // }
    // var minute = date.getMinutes().toString();
    // if (minute.toString().length == 1) {
    //   minute = '0' + minute;
    // }
    // if (Math.abs(getDate() - date) < 3600 * 1000) {
    //   return '刚刚'
    // } else if (Math.abs(getDate() - date) < 24 * 3600 * 1000) {
    //   return parseInt(Math.abs(getDate() - date) / (3600 * 1000)).toString() + '小时前';
    // } else if (Math.abs(getDate() - date) < 72 * 3600 * 1000) {
    //   return parseInt(Math.abs(getDate() - date) / (24 * 3600 * 1000)).toString() + '天前';
    // } else {
    //   return (date.getMonth() + 1) + '-' + date.getDate() + ' ' + hour + ':' + minute;
    // }
  },
  },
};
</script>

<style lang="less" scoped>

    /* components/myValueAddedItem/myValueAddedItem.wxss *//* components/myProductItem/myProductItem.wxss */
.product_itemss {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  // height: 0.75rem;
  padding: 0.15rem 0rem;
  border-bottom: 1px solid #F5F5F5;
  // margin-left: 0.15rem;
  // margin-right: 0.15rem;
  box-sizing: border-box;
  width: 3.45rem !important;
  margin: 0 auto;
}

.product_itemss:active {
  opacity: 0.5;
}

.cover {
  width: 0.7rem;
  height: 0.42rem;
  margin-right: 0.1rem;
  margin-left: 0.1rem;
}

.icon {
  position: absolute;
  width: 0.2rem;
  height: 0.2rem;
  left: 0.25rem;
  top: 0.2rem;
}

.content {
  display: flex;
  flex: 1;
  /* height: 0.42rem; */
  flex-direction: column;
  justify-content: space-between;
}

.title {
   display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2; 
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0;
  margin-bottom: 0.07rem;
}

.detail {
  display: flex;
  flex-direction: row;
  align-items: center;
}

.state {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.tag_border {
  display: flex;
  background: rgba(245, 166, 35, 0.10);
  border-radius: 0.02rem;
  padding: 0rem 0.05rem;
  overflow: hidden;
  margin-right: 0.05rem;
}

.tag_text {
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
}

</style>
