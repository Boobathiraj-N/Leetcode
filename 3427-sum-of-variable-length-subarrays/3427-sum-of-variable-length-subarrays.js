/**
 * @param {number[]} nums
 * @return {number}
 */
var subarraySum = function(nums) {
    var sum =0;
    for(i=0;i<nums.length;i++){
      if(i-nums[i]<0){
        var start = 0
      }
      else{
        var start = i-nums[i]
      }
      var subarr = nums.slice(start, i+1)
      console.log(`i=${i} subarr = ${subarr}`)
      if(subarr.length == 1){
        sum+=subarr[0]
      }
      else if(subarr.length == 2){
        sum += subarr[0] + subarr[1]
      }
      else if(subarr.length == 3){
        sum += subarr[0] + subarr[1] + subarr[2]
      }
      else if(subarr.length > 3){
        for(item of subarr){
          sum += item
        }
      }
    }
    return sum
};

console.log(subarraySum([3,1,1,2]));