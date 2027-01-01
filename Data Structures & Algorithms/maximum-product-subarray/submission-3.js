class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        if(nums.length==1)return nums[0]
        let max = new Array(nums.length+1).fill(0)
        let min = new Array(nums.length+1).fill(0)
        max[0] = nums[0]
        min[0] = nums[0]
        for(let i=1 ; i <nums.length ; i++ ){

            let a = nums[i]
            let b = max[i-1] * nums[i]
            let c  = min[i-1] * nums[i]
            max[i] = Math.max(a,b,c)
            min[i] = Math.min(a,b,c)
            
        }
        return Math.max(...max)
    }
}
