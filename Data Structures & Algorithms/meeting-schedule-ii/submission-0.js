/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals) {
        let start = [];
        let end = [];
        let max = 0;
        let count = 0;
        let s = 0;
        let e = 0;
        for (let i of intervals) {
            start.push(i.start);
            end.push(i.end);
        }
        start.sort((a, b) => a - b);
        end.sort((a, b) => a - b);
        while (s < start.length) {
            if (start[s] < end[e]) {
                count++;
                s++;
            } else {
                e++;
                count--;
            }
            max = Math.max(count, max);
        }
        return max;
    }
}
