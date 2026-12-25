class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
      let dp = new Array(s.length+1).fill(0)
      dp[0] = 1
      dp[1] = s[0] === '0'? 0 : 1
      for(let i = 2 ; i<=s.length ; i++ ){
        let one = s[i-1] 
        let two = Number(s.slice(i-2 , i))
        if(one > 0){
           dp[i] = dp[i-1]
        } 
        if(two > 9 && two <=26 ){
            dp[i] = dp[i] + dp[i-2]
        }
        
      }
      console.log(dp)
      return dp[s.length]

    }
}
