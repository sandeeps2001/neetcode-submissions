class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {

        let dp = new Array(s.length+1).fill(false)
        let w = new Set(wordDict)
        dp[0] = true 
        for(let i = 1 ; i <=s.length;i++ ){
            for(let j= 0 ; j<i ; j++){
                if(dp[j] && w.has(s.slice(j,i))){
                    dp[i] = true
                    break 
                }
            }
        }
        return dp[s.length]

    }
}
