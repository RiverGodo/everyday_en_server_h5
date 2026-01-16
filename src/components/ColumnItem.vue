<template>
    <div :class="newcssType == 0 ? '' : 'new-column-item'">
    <div :class="cssType==0?'column-item':'column-item-home'" @click="tapChannel">
  <img class="icon" :src="item.icon_url">

  <div class="content">
    <!-- <div class="title">{{item.name}}</div> -->
     <div class="content-top">
      <div v-if="item.camp_open_time && item.camp_close_time  && item.package_type === 1 && show_illegal_video">
        <img v-if="comparetime(item.on_sale_time,item.camp_open_time,item.camp_close_time) == 1" src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype1.png">
        <img v-if="comparetime(item.on_sale_time,item.camp_open_time,item.camp_close_time) == 2" src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype2.png">
        <img v-if="comparetime(item.on_sale_time,item.camp_open_time,item.camp_close_time) == 3" src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype3.png">
        <img v-if="comparetime(item.on_sale_time,item.camp_open_time,item.camp_close_time) == 4" src="https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/indextype4.png">
      </div>
      <div class="title">{{item.name}}</div>
    </div>
    <!-- <div class="info">已更新{{item.product_count}}期 | {{item.buy_count}}人订阅 | {{item.price}}元</div> -->
    <div class="detail">
      <div v-if="item.is_buy == 0 && item.is_pre == 1" class='detail-price-hasbuy'>已预约</div>
      
      <div v-else-if="item.price != 0 && item.is_buy == 0 && isAndroid" class='detail-price-content'>
        <p class='detail-price-int' >￥{{getInt(item.price)}}</p>
        <p class='detail-price-float' >{{getFloat(item.price)}}</p>
        <p class='detail-original-price' v-if="item.price < item.original_price">￥{{fixed2(item.original_price)}}</p>
      </div>
      
      <div v-else-if="item.price == 0 && item.is_buy == 0" class='detail-price-free'>免费</div>
      <div v-else-if="item.is_buy == 1" class='detail-price-hasbuy'>已订阅</div>
      <div v-else class='detail-price-hasbuy'  style="color:#8c9095">未订阅</div>
      <p class='detail-text'>已更新{{item.product_count}}期</p>
    </div>
  </div>

  <!-- <div class="button-container">
    <div v-if="{{item.is_buy == 0}}" class="subscribe-button" catchtap="handleSubscribe">
      <p class="subscribe-p">＋ 订阅</p>
    </div>
    <div v-else class="subscribe-button subscribe-button-subscribed">
      <p class="subscribe-p subscribe-p-subscribed">已订阅</p>
    </div>
  </div> -->
</div>
</div>

</template>

<script>
    export default {
        data() {
            return {
                show_illegal_video: true
            }
        },
         props: {
    item: {
      type: Object
    },
    isShowTag: {
      type: Boolean
    },
    canClick: {
      type: Boolean
    },
    redirectTo: {
      type: Number,
      default: 0
    },
    isAndroid: {
      type: Boolean,
      default: true
    },
    cssType: {
      type: Number,
      default: 0
    },
    newcssType:{
      type: Number,
      default: 0
    },
    
  },
  methods:{
      comparetime(startime, secondtime, endtime) {
      // startime 开售时间
      // secondtime 开营时间
      // endtime 结营时间
      var dates = new Date();
      if (dates < new Date(startime)) {
        return 1;
      } else if (new Date(startime) < dates && dates < new Date(secondtime)) {
        return 2;
      } else if (new Date(secondtime) < dates && dates < new Date(endtime)) {
        return 3;
      } else {
        return 4;
      }
    },
    getInt(num) {
      return parseInt(num);
    },

    getFloat(num) {
      var numstr = parseFloat(num).toFixed(2) - parseInt(num);
      numstr = numstr * 100;
      numstr = Math.round(numstr);
      if (numstr.toString().length == 1) {
        numstr = "0" + numstr;
      }
      return "." + numstr;
    },

    fixed(num) {
      return num.toFixed(0);
    },
    fixed2(num) {
      return parseFloat(num).toFixed(2);
    },
    tapChannel(){
        if (this.redirectTo == 1) {
          this.$router.push({
          name:"column",
          query:{
            package_id:this.item.package_id
          }
        })
        } else {
          this.$router.push({
          name:"column",
          query:{
            package_id:this.item.package_id
          }
        })
        }
    }
  }
    }
</script>

<style lang="less" scoped>
    /* components/columnItem/columnItem.wxss */

.column-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.9rem;
  padding: 0.2rem 0.1rem;
   border-top: 1px solid #f5f5f5;
  margin-left: 0.1rem;
  margin-right: 0.1rem;
  box-sizing: border-box;
  box-shadow: 0 0 0.05rem 0 rgba(235,235,235,0.60);

}

.column-item-home {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.9rem;
  padding: 0.2rem 0.15rem 0.2rem 0rem;
  border-bottom: 1px solid #f5f5f5;
  margin-left: 0.15rem;
  margin-right: 0rem;
  box-sizing: border-box;
}

.column-item:active {
  opacity: 0.5;
}

.icon {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  margin-right: 0.1rem;
}

.content {
  display: flex;
  flex: 1;
  height: 100%;
  flex-direction: column;
  justify-content: space-between;
}

.title {
  display: -webkit-box;
  word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  opacity: 0.8;
  font-size: 0.16rem;
  color: #030303;
  letter-spacing: 0;
}

.info {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.button-container {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
  width: 0.65rem;
}

.subscribe-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 0.5rem;
  height: 0.18rem;
  border-radius: 0.1rem;
  border: 1px  solid #f5a623;
}

.subscribe-button-subscribed {
  border: 1px  solid #bdbfc2;
}

.subscribe-text {
  font-size: 0.1rem;
  color: #f5a623;
  letter-spacing: 0;
}

.subscribe-text-subscribed {
  color: #8c9095;
}

.detail {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-end;
}

.detail-text {
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.detail-price-content {
  display: flex;
  flex-direction: row;
  align-items: flex-end;
}

.detail-price-free {
  font-size: 0.15rem;
  color: #62bb00;
  letter-spacing: 0;
}

.detail-price-hasbuy {
  font-size: 0.15rem;
  color: #62bb00;
  letter-spacing: 0;
}

.detail-price-int {
  font-size: 0.16rem;
  color: #f16b31;
  letter-spacing: 0.005rem;
}

.detail-price-float {
  font-size: 0.1rem;
  color: #f16b31;
  letter-spacing: 0.005rem;
  margin-bottom: 0.02rem;
}

.detail-original-price {
  margin-left: 0.05rem;
  margin-bottom: 0.02rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
  text-decoration: line-through;
}

.new-column-item  .column-item{
  width: 3.45rem;
  background: #FFFFFF;
  box-shadow: 0 0 0.05rem 0 rgba(235,235,235,0.60);
  border-radius: 0.05rem;
  margin: 0 auto;
  margin-top: 0.1rem;
  padding: 0.2rem 0.15rem;
}

.content-top img{
  width: 0.34rem;
  height: 0.15rem;
  margin-right: 0.05rem;
}

.content-top{
  display: flex;
  align-items: center;
}
</style>