class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length == 1)return nums[0]
    let t1 = this.helper(nums.slice(0,-1))
    let t2 = this.helper(nums.slice(1))
    return Math.max(t1,t2)
    }
   helper(n){
    let dp = new Array(n.length+1).fill(0)
    dp[0] = n[0]
    dp[1] = Math.max(n[0] , n[1])
    for(let i =2  ; i <n.length ; i++){
        dp[i] = Math.max(dp[i-2] + n[i] , dp[i-1])
    }
    return dp[n.length-1]
   }    
}
