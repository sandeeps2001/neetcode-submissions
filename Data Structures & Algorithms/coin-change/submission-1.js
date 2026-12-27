class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
     let dp = new Array(amount+1).fill(Infinity)
     dp[0] = 0
     for(let a = 1 ; a<=amount ; a++){
        for(let coin of coins){
            if(coin <= a){
                dp[a] = Math.min(dp[a] , dp[a - coin]+1)
            }
        }
     }
     console.log(dp)
     return dp[amount] === Infinity?-1:dp[amount]
    }
}
