<template>
    <div>
        <my-product-item v-for="(item, index) in myProductList" :key="index"  :item="item" />
        <p class="tip" v-if="myProductList.length==0">暂无相关内容</p>
    </div>
</template>

<script>
import * as api from "../../../api/data.js";
import myProductItem from "../../../components/myProductItem"
    export default {
        name: 'myArticle',
        data() {
            return {
                myProductList:[]
            }
        },
        mounted() {
            this.getMyProductList()
        },
        methods:{
            getMyProductList() {
                api.getMyProductList({}).then((res) => {
                    // console.log(res);
                    
                this.myProductList = res.msg
                })
            },
        },
        components:{
            myProductItem
        }
    }
</script>

<style lang="less" scoped>
    /* pages/myArticle/myArticle.wxss */
.tip{
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%,-50%);
  font-size: 0.15rem;
}
</style>