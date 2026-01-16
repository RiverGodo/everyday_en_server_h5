<template>
    <div>
        test
    </div>
</template>

<script>
    export default {
        name: 'test',
        data() {
            return {
                
            }
        },
        methods:{
            isover (datetime) {
     
     
    // var date = getDate(datetime);
    var date = new Date(datetime)
    
    if (new Date() - date > 0) {
        console.log(1);
      return true;
    } else {
        console.log(2);
      return false
    }
  },
        },
        mounted() {
            this.isover("2010-09-11")
        },
    }
</script>

<style lang="less" scoped>
    
</style>