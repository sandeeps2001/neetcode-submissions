class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        let total = nums.reduce((a,b) => a+b,0)
        if(total%2 != 0)return false
        let target = (total)/2
        let dp = new Array(target+1).fill(false)
        dp[0] = true
            for(let n of nums){
                 for(let i =target ; i>=n ; i--) {
                    dp[i] = dp[i] || dp[i- n ]

            }
        }
        return dp[target]
   


    }
}