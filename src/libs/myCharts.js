/**
 * 各种画echarts图表的方法都封装在这里
 * 注意：这里echarts没有采用按需引入的方式，只是为了方便学习
 */

import echarts from 'echarts'
const install = function (Vue) {
  Object.defineProperties(Vue.prototype, {
    $chart: {
      get() {
        return {
          //折线图
          line1: function (id, lineData) {
            let data_index = parseInt(lineData.tl/5)
            let max_range = 20
            this.chart = echarts.init(document.getElementById(id));
            this.chart.clear();

            const optionData = {
              color: lineData.color || ["#f38554"],
              animation: true,
              grid: {
                containLabel: true
              },
              tooltip: {
                show: true,
                trigger: 'axis', //触发方式
                axisPointer: {
                  lineStyle: { //线条样式
                    color: lineData.tooltip_axisPointer_lineStyle_color || "#f16b31",
                    width: 1
                  }
                },
                backgroundColor: lineData.tooltip_background_color||'#f16b31', //背景颜色（此时为默认色）
                padding: [5, 5, 3, 5], // [5, 10, 15, 20] 内边距
                formatter: '恭喜你超越了</br>全省'+lineData.rank,//文字
                // formatter: "<div style:'position:relative;z-index:1'>恭喜你超越了 </br> 全省46%</div>", //文字
                position: function (point) {
                  return [`${data_index* 4}%`, '3%']; //位置
                }
              },
              xAxis: {
                type: 'category',
                axisLabel: { //x轴字旋转
                  color: "#b2b3b5",
                  interval: 0,
                  rotate: lineData.xAxis_axisLabel_rotate || 90
                },
                axisPointer: {
                  show: true
                },
                axisLine: {
                  show: false
                },
                axisTick: {
                  show: false,
                },
                boundaryGap: false,
                data: ['0-5','5-10','10-15', '15-20', '20-25', '25-30', '30-35', '35-40', '40-45', '45-50', '50-55', '55-60', '60-65', '65-70', '70-75', '75-80', '80-85', '85-90', '90-95', '95-100'],
                // data: ['0-10', '10-20', '20-30', '30-40','40-50',  '50-60', '60-70', '70-80', '80-90', '9-100'],
              },
              yAxis: {
                x: 'center',
                type: 'value',
                splitNumber: 8,
                splitLine: {
                  lineStyle: {
                    color: "#f7f4f5",
                    type: 'solid'
                  }
                },
                axisLine: {
                  show: false
                },
                axisTick: {
                  show: false,
                },
                axisLabel: {
                  show: false,
                },
              },
              series: [{
                name: 'A',
                type: 'line',
                smooth: true,
                areaStyle: {
                  opacity: 0.9,
                  color: {
                    type: 'linear',
                    x: 0,
                    y: 0,
                    x2: 1,
                    y2: 0,
                    colorStops: [{
                      offset: data_index / max_range - (data_index == max_range ? 0.001 : 0),
                      color: lineData.series_areaStyle_colorStops_before || '#fce8df' // 0% 处的颜色
                    }, {
                      offset: (data_index / max_range) + (data_index == max_range ? 0 : 0.01),
                      color: lineData.series_areaStyle_colorStops_after || '#eeeeef' // 100% 处的颜色
                    }],
                    global: false // 缺省为 false
                  }
                },
                // data: [300,400,500,1523, 4907, 13143, 27189, 42024, 70228, 96006, 119134, 126954, 129795, 118852, 96345, 65038, 42137, 28137, 17245, 8764, 586]
                data: [300,1000,4000,8764, 17245, 28137, 42137, 65038, 96345, 118852, 129795, 136954,130134,  118852, 96345, 65038, 42137, 28137, 17245, 8764, 586]
              }]
            };

            this.chart.setOption(optionData);
            let that = this
            setTimeout(function () {
              that.chart.dispatchAction({
                type: 'showTip',
                seriesIndex: 0, // 显示第几个series
                dataIndex: data_index // 显示第几个数据
              });
            })
          },
          lineNormal:function (id, lineData) {
            let data_index = 10
            let max_range = 17
            this.chart = echarts.init(document.getElementById(id));
            this.chart.clear();

            const optionData = {
              color: ["#f38554"],
              animation: true,
              grid: lineData.grid || {},
              tooltip:lineData.tooltip || {},
              // tooltip: {
              //   show: true,
              //   trigger: 'axis', //触发方式
              //   axisPointer: {
              //     lineStyle: { //线条样式
              //       color: "#f16b31",
              //       width: 1
              //     }
              //   },
              //   backgroundColor: '#f16b31', //背景颜色（此时为默认色）
              //   padding: [5, 5, 3, 5], // [5, 10, 15, 20] 内边距
              //   // formatter: '恭喜你超越了\n全省'+this.data.leadRank,//文字
              //   // formatter: "<div style:'position:relative;z-index:1'>恭喜你超越了 </br> 全省46%</div>", //文字
              //   position: function (point) {
              //     return [point[0] - 45 - (data_index > 7 ? data_index : -data_index - 15), '3%']; //位置
              //   }
              // },
              xAxis: lineData.xAxis,
              yAxis: lineData.yAxis,
              series:lineData.series
              // series: [{
              //   name: 'A',
              //   type: 'line',
              //   smooth: true,
              //   areaStyle: {
              //     opacity: 0.9,
              //     color: {
              //       type: 'linear',
              //       x: 0,
              //       y: 0,
              //       x2: 1,
              //       y2: 0,
              //       colorStops: [{
              //         offset: data_index / max_range - (data_index == max_range ? 0.001 : 0),
              //         color: '#fce8df' // 0% 处的颜色
              //       }, {
              //         offset: (data_index / max_range) + (data_index == max_range ? 0 : 0.01),
              //         color: '#eeeeef' // 100% 处的颜色
              //       }],
              //       global: false // 缺省为 false
              //     }
              //   },
              //   data: [1523, 4907, 13143, 27189, 42024, 70228, 96006, 119134, 126954, 129795, 118852, 96345, 65038, 42137, 28137, 17245, 8764, 586]
              // }]
            };

            this.chart.setOption(optionData);
            // let that = this
            // setTimeout(function () {
            //   that.chart.dispatchAction({
            //     type: 'showTip',
            //     seriesIndex: 0, // 显示第几个series
            //     dataIndex: data_index // 显示第几个数据
            //   });
            // })
          },
          brokenLine: function (id, brokenDate = ['2019-10-15', '2019-15-20'], brokenData = [{
              color: "#62BB00",
              datas: [20, 10, 15, 10]
            },
            {
              color: "#F5A623",
              datas: [0, 10, 5, 10]
            }
          ],config={}) {
            this.chart = echarts.init(document.getElementById(id));
            this.chart.clear();
            let series_data = []
            brokenData.map(item => {
              series_data.push({
                type: 'line',
                color: item.color,
                data: item.datas
              })
            })
            var optionData = {
              color: config.color ?config.color : ["#e7b779"],
              animation: true,
              grip: {
                top: 120
              },
              grid: {
                containLabel: true
              },
              xAxis: {

                type: 'category',
                axisLabel: { //x轴字旋转
                  color: config.xAxis_axisLabel_color ? config.xAxis_axisLabel_color : "#b2b3b5"
                },
                axisPointer: {
                  show: true
                },
                axisLine: {
                  show: false
                },
                axisTick: {
                  show: false,
                },
                boundaryGap: false,
                data: brokenDate,
              },
              yAxis: {
                x: 'center',
                type: 'value',
                axisLabel: {
                  color: config.yAxis_axisLabel_color ? config.yAxis_axisLabel_color : "#b2b3b5"
                },
                splitLine: {
                  lineStyle: {
                    color: config.yAxis_splitLine_lineStyle_color ? config.yAxis_splitLine_lineStyle_color : "#f7f4f5",
                    type: 'solid'
                  }
                },
                axisLine: {
                  show: false
                },
                axisTick: {
                  show: false,
                }
              },
              series: series_data
            };
            this.chart.setOption(optionData);
          },
          //雷达图
          radar: function (id, radarData) {
            let canvas = document.getElementById(id)
            this.chart = echarts.init(canvas);
            this.chart.clear();
            let max_value = Math.max.apply(Math, radarData);
            max_value = max_value > 50 ? 100 : 80
            const optionData = {
              backgroundColor: "#ffffff",
              color: ["#37A2DA", "#FF9F7F"],
              tooltip: {},
              animation: true,
              // animationThreshold:true,
              // animationDuration: function (idx) {
              //   // 越往后的数据延迟越大
              //   return idx * 500;
              // },
              xAxis: {
                show: false
              },
              yAxis: {
                show: false
              },
              radar: {
                center: ['50%', '50%'], //位置
                // shape: 'circle',
                scale: true,
                indicator: [{
                    name: '主旨大意',
                    max: max_value
                  },
                  {
                    name: '细节理解',
                    max: max_value
                  },
                  {
                    name: '推理判断',
                    max: max_value
                  },
                  {
                    name: '词义猜测 ',
                    max: max_value
                  },
                  {
                    name: '七选五',
                    max: max_value
                  }
                ],
                radius: 45,
                splitNumber: 4, //指示器轴的分割段数
                name: {
                  fontStyle: "normal",
                  fontWeight: 500,
                  fontSize: 10,
                  color: '#949597', // 文字颜色  
                },
                splitArea: {
                  areaStyle: {
                    color: ['#ffe5c7',
                      '#fff0d9', '#fef5e4',
                      '#fefdf1'
                    ], //圆环颜色
                    // shadowColor: 'aqua', // 圆颜色
                    // shadowBlur: 8
                  }
                },
                axisLine: {
                  lineStyle: {
                    type: 'dashed',
                    color: '#ecac45' // 分割线
                  }
                },
                splitLine: {
                  lineStyle: {
                    color: '#ecac45' //分隔线颜色
                  }
                }
              },
              series: [{
                name: '预算 vs 开销',
                type: 'radar',
                data: [{
                  value: radarData,
                  name: '预算'
                }, ],
                symbolSize: 6,
                itemStyle: {
                  color: "#f3a829",
                  borderWidth: 2
                },
                lineStyle: {
                  color: "#f3a829"
                },
                areaStyle: {
                  normal: {
                    color: 'rgba(251, 218, 164, 0.8)' // 选择区域颜色
                  }
                }
              }]
            };
            this.chart.setOption(optionData);
          },
          // 
          gunter: function (id, gunterData, sections) {
            let canvas = document.getElementById(id)
            this.chart = echarts.init(canvas);
            this.chart.clear();
            //图标 小程序只支持svg矢量图路径
            let symbol = 'path://M9.95475274,8.90908853 C9.95475274,8.54545202 9.72850868,7.45454837 8.14479632,7.2727223 C6.38009318,7.04544997 5.9728525,6.36363201 5.9728525,6.36363201 L5.9728525,6 C6.42534161,5.68181405 6.74208349,5.1363593 6.92307914,4.54545534 C7.1945726,4.45454632 7.37556824,4.18181884 7.46606509,3.81818331 C7.5113139,3.5 7.42081628,3.1818204 7.23982102,3.04545622 C7.23982102,2.72727477 7.28506984,2.45454739 7.28506984,2.22727506 C7.28506984,1.81818448 7.14932359,1.4090939 6.96832795,1.09090854 C7.1040742,0.954545339 7.28506984,0.772727086 7.37556766,0.5 C7.1040742,0.636362908 6.69683449,0.545454173 6.15384562,0.318181454 C5.74660591,0.0909091264 5.38461462,0 4.97737686,0 C3.71041125,0 2.71493619,1 2.6696829,2.22727409 C2.6696829,2.45454641 2.6696829,2.72727379 2.71493172,3.04545525 C2.53393608,3.18181845 2.44343825,3.45454583 2.48868765,3.81818233 C2.53393656,4.18181884 2.76018111,4.45454524 2.98642518,4.54545437 C3.16742082,5.1363632 3.48416271,5.72727008 3.98190024,6.04545349 L3.98190024,6.36363494 C3.98190024,6.36363494 3.61990896,7.0454529 1.80995642,7.27272523 C0.180993698,7.5 0,8.59090805 0,8.90909146 L0,9.22727291 C0,9.63636349 0.361991285,10 0.814479418,10 L9.18552058,10 C9.63800969,10 10,9.63636349 10,9.22727291 L10,8.90909146 L9.95475109,8.90909146 L9.95475274,8.90908853 Z';
            let y_name = []
            let mark_data = []
            let series_data = []
            let gunter_data = gunterData
            let range = sections
            range.map(item => {
              series_data.push({
                name: item.name,
                type: 'bar',
                stack: '总量',
                itemStyle: {
                  color: item.color,
                },
                data: []
              })
            })
            gunter_data.map((item, index) => {
              y_name.push(item.name)
              mark_data.push({
                name: item.name,
                coord: [item.coord, index]
              })
              item.level.map((l, i) => {
                series_data[i].data.push(l)
              })
            })
            const optionData = {

              animation: true,
              tooltip: {
                trigger: 'axis',
                axisPointer: { // 坐标轴指示器，坐标轴触发有效
                  type: 'shadow' // 默认为直线，可选为：'line' | 'shadow'
                }
              },
              // legend: {
              //   data: range,
              //   bottom:0
              // },
              grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                top: "0",
                containLabel: true
              },
              xAxis: {
                type: 'value',
                axisLine: {
                  show: false,
                },
                axisTick: {
                  show: false,
                },
                axisLabel: {
                  color: "#8C9095"
                },
                splitLine: {
                  lineStyle: {
                    color: "rgba(140,144,149,0.30)",
                    type: "dotted"
                  },
                },
              },
              yAxis: {
                type: 'category',
                axisLine: {
                  show: false,
                },
                axisTick: {
                  show: false,
                },
                axisLabel: {
                  color: "#444444"
                },
                data: y_name
              },
              series: [{
                  name: '图标',
                  type: 'bar',
                  stack: '总量',
                  barWidth: 16,
                  markPoint: {
                    symbol: symbol,
                    // symbolKeepAspect: true,// 如果 symbol 是 path:// 的形式，是否在缩放时保持该图形的长宽比。
                    symbolSize: 12,
                    data: mark_data
                  },
                  itemStyle: {
                    color: "white"
                    //color:"red"
                  },
                  data: [0, 0, 0, 0]
                },
                ...series_data
              ]
            }
            this.chart.setOption(optionData);
          }
        }
      }
    }
  })
}
export default {
  install
}