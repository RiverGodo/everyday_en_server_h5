<template>
    <div>
        <!--pages/myPackage/myPackage.wxml-->
        <my-column-item v-for="(item, index) in myPackageList" :key="index" :item="item" />
        <p class="tip" v-if="myPackageList.length==0">暂无相关内容</p>
    </div>
</template>

<script>
import * as api from "../../../api/data.js";
import myColumnItem from "../../../components/myColumnItem"
    export default {
        name: 'myPackage',
        data() {
            return {
                myPackageList:[]
            }
        },
        mounted() {
            this.getMyPackageList()
        },
        methods:{
            getMyPackageList() {
                api.getMyPackageList({}).then((res) => {
                this.myPackageList = res.msg
                })
            },
        },
        components:{
            myColumnItem
        }
    }
</script>

<style lang="less" scoped>
    /* pages/myPackage/myPackage.wxss */
    .tip{
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%,-50%);
    font-size: 0.15rem;
    }
</style>