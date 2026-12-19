class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if(nums.length ==1) return nums[0]
      let t1 = this.helper(nums.slice(0,nums.length-1))
      let t2 = this.helper(nums.slice(1,nums.length))
      return Math.max(t1,t2)
    }
    helper(arr){
        let dp = new Array(arr.length-1).fill(0)
        dp[0]= arr[0]
        dp[1] = Math.max(arr[0],arr[1])
        for(let i = 2; i<arr.length ; i++){
            dp[i] = Math.max(dp[i-1] , (dp[i-2] + arr[i]))
        }
        console.log(dp)
        return dp[arr.length-1]

    }
}
