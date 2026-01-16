export const fixed2 = function (num) {
    return parseFloat(num).toFixed(2)
  }
  
  export const getInt = function (num) {
    return parseInt(num);
  }
  
  export const getFloat = function (num) {
    var numstr = parseFloat(num).toFixed(2) - parseInt(num);
    numstr = numstr * 100;
    numstr = Math.round(numstr);
    if (numstr.toString().length == 1) {
      numstr = '0' + numstr;
    }
    return '.' + numstr;
  }
  
  export const fixed = function (num) {
    return num.toFixed(0)
  }
  
//   module.exports = {
//     fixed2: fixed2,
//     fixed: fixed,
//     getFloat: getFloat,
//     getInt: getInt
//   };