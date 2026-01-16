<template>
  <div id="app">
    <transition :name="transitionName" >
            <keep-alive include="home">
      <router-view class="child-view" v-wechat-title="$route.meta.title"/>
            </keep-alive>
    </transition>
  </div>
</template>

<script>
// new this.$vconsole();
export default {
  name: 'App',
  data () {
      return{
          transitionName: ''
      }
  },
  watch: {
      $route(to, from) {
        // var array = sessionStorage.getItem("hrefArray").split(",");
        // console.log(array.indexOf(to.name),array.indexOf(from.name));
        //   if (to.meta.index != undefined && from.meta.index != undefined) {
        //     if (array.indexOf(to.name) == -1) {
        //         this.transitionName = "slide-left";
        //     }else{
        //       if (array.indexOf(to.name) > array.indexOf(from.name)) {
        //           this.transitionName = "slide-left";
        //       } else {
        //           this.transitionName = "slide-right";
        //       }
        //     }
            
        //   }
          if (to.meta.index != undefined && from.meta.index != undefined) {
            if (from.name == "product" && to.name == "buyProduct") {
              this.transitionName = "slide-left";
            }else{
              if (to.meta.index > from.meta.index) {
                  this.transitionName = "slide-left";
              } else {
                  this.transitionName = "slide-right";
              }
            }
          }
          if (to.name == "product" && from.name == "buyProduct") {
            this.$router.push({
              name:"home",
            })
          }
          // console.log(to.name,from.name);
      }
  },
  mounted(){
    if (process.env.NODE_ENV != "production") {
        new this.$vconsole();
    }
  }
}

</script>

<style lang="less">
.size{
  width: 100%;
  height: 100%;
}
html,body{
  .size;
  // overflow: hidden;
}
#app {
  .size;
}

.child-view {
    position: absolute;
    width:100%;
    transition: all .4s ;
}
.slide-left-enter, .slide-right-leave-active {
    opacity: 0;
    -webkit-transform: translate(100%, 0);
    transform: translate(100%, 0);
}
.slide-left-leave-active, .slide-right-enter {
    opacity: 0;
    -webkit-transform: translate(-100%, 0);
    transform: translate(-100%, 0);
}
</style>
