# Maximum Earnings From Taxi

**Difficulty:** Medium · **Source:** [LeetCode 2008](https://leetcode.com/problems/maximum-earnings-from-taxi/)

## Problem

Most money from non-overlapping taxi rides.

## Example

```text
input:  5, [[2, 5, 4], [1, 5, 1]]
output: 7
```

## Approach

DP over road points: at each point, **drive on or finish a ride** ending there.

## Complexity

- Time: O(n + r)
- Space: O(n + r)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
