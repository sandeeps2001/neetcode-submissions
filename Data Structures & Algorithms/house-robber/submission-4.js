class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length === 1) return nums[0];
        let dp = new Array(nums.length).fill(0)
            dp[0] = nums[0]
        dp[1] = Math.max(nums[1],nums[0])
        for(let i = 2 ; i<=nums.length-1 ; i++){
        if(dp[i-1] > dp[i-2] + nums[i]){
            dp[i] = dp[i-1]
        }
        else{
            dp[i] = dp[i-2] + nums[i]
        }
        }
        return dp[nums.length-1]
      
        }
}
