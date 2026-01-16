<template>
  <div class="column-item" @click="tapColumn()">
    <img class="icon" :src="item.package_category_icon_url" />
    <div class="content">
      <div class="title">{{ item.name }}</div>
      <div class="info">已更新{{ item.product_count }}期</div>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {};
  },
  props: {
    item: {
      type: Object
    }
  },
  methods:{
      tapColumn(){
          this.$router.push({
              name:"column",
              query:{
                  package_id:this.item.package_id
              }
          })
      }
  }
};
</script>

<style lang="less" scoped>

    /* components/myColumnItem/myColumnItem.wxss */
.column-item {
  display: flex;
  flex-direction: row;
  align-items: center;
  height: 0.75rem;
  padding: 0.1rem 0rem;
  border-bottom: 1px solid #F5F5F5;
  margin-left: 0.15rem;
  margin-right: 0rem;
  box-sizing: border-box;
}

.column-item:active {
  opacity: 0.5;
}

.icon{
  width: 0.4rem;
  height: 0.4rem;
  border-radius: 50%;
  margin-right: 0.1rem;
}

.content{
  display: flex;
  flex-direction: column;
  flex: 1;
}

.info {
  margin-top: 0.06rem;
  font-size: 0.1rem;
  color: #8c9095;
  letter-spacing: 0;
}

.title {
  /* display: -webkit-box; */
  /* word-break: break-all;
  text-overflow: ellipsis;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1; */
  opacity: 0.8;
  font-size: 0.14rem;
  color: #030303;
  letter-spacing: 0;
}

</style>
