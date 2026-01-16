<template>
    <div>
        <div>
  <div class="wxSortPickerViewList" scroll-y="true" :style="'height:' + scrollHeight + 'px;'" >
    <div v-for="(items, index) in sortData.textData" :key="index" >
      <div v-if="items.textArray.length > 0"  :id="item.tag" class="wxSortPickerViewTag">{{items.tag}}
      </div>
      <div v-for="(child, index) in item.textArray" :key="index" >
        <div class="wxSortPickerViewItem"  bindtap="wxSortPickerViewItemTap">
          <p>{{child.name}}</p>
        </div>
      </div>
    </div>
  </div>
   <div class="filter-tag">
    <div class="filter-tag-wrap">
       <div class="filter-tag-item" v-show="item.textArray.length > 0"  v-for="(item, index) in sortData.textData" :key="index"  bindtap="wxSortPickerViewTemTagTap" >{{item.tag}}</div> 
    </div>
  </div> 
</div>
    </div>
</template>

<script>
    export default {
        data() {
            return {
                
            }
        }
    }
</script>

<style lang="less" scoped>
    
</style>