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
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
        let max = -Infinity;
        intervals.sort((a, b) => a.start - b.start);
        console.log(intervals)
        for (let j = 0; j < intervals.length - 1; j++) {
            max = Math.max(intervals[j].end, max);
            if (intervals[j + 1].start < max ) {
                return false;
            }
        }
        return true;
    }
}
