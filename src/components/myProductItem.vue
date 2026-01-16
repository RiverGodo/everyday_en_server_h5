<template>
    <div class="product_item" @click='tapItem()'>
  <img class="cover" :src="item.cover_img">

  <img class="icon" v-if="item.type == 1?false:true" :src="item.type == 2?'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/video.png':'https://everyday-en.oss-cn-beijing.aliyuncs.com/wxa/images/audio.png'">


  <div class="content">
    <div class="title">
      {{item.name}}
    </div>

    <div v-if="item.package_type" class="detail">
      <div v-if="item.package_id != 0" class="tag_border">
        <p class="tag_text">{{item.package_type}}</p>
      </div>
      <!-- <text class="state">{{datetime_to_date_minute(item.update_time)}}</text>   -->
    </div>
  </div>
</div>
</template>

<script>
    export default {
        data() {
            return {
                
            }
        },
        props: {
    item: {
      type: Object
    },
    
  },
  methods: {
        tapItem(){
            this.$router.push({
                name:"product",
                query:{
                    product_id:this.item.product_id
                }
            })
        }
    },
    }
</script>

<style lang="less" scoped>
    /* components/myProductItem/myProductItem.wxss */
.product_item {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.75rem;
  padding: 0.15rem 0rem;
  border-bottom: 1px solid #F5F5F5;
  margin-left: 0.15rem;
  margin-right: 0.15rem;
  box-sizing: border-box;
}

.product_item:active {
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
  left: 0.35rem;
  top: 0.28rem;
}

.content {
  display: flex;
  flex: 1;
  height: 0.42rem;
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