/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minOperations = function(nums, k) {
  var count = 0;
  for(item of nums){
    if(item < k){
      count++
    }
  }
  return count
    
};

console.log(minOperations([2,11,10,1,3],10));