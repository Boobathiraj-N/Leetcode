/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} multiplier
 * @return {number[]}
 */
var getFinalState = function(nums, k, multiplier) {
    for(i=0;i<k;i++){
      var min = Math.min(...nums)
      nums.splice(nums.indexOf(min),1,min*multiplier)
    }
    return nums
};

console.log(getFinalState([2,1,3,5,6],5,2))