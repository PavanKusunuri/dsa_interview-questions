# Count Mentions Per User

**Difficulty:** Medium · **Source:** [LeetCode 3433](https://leetcode.com/problems/count-mentions-per-user/)

## Problem

Count how often each user is mentioned, respecting offline periods.

## Example

```text
input:  2, [["MESSAGE", "10", "id1 id0"], ["OFFLINE", "11", "0"], ["MESSAGE", "71", "HERE"]]
output: [2, 2]
```

## Approach

Sort events by time with **offline events first**, tracking when each user returns.

## Complexity

- Time: O(e log e + eu)
- Space: O(u)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
