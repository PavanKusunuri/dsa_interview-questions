# Maximum Score of a Node Sequence

**Difficulty:** Hard · **Source:** [LeetCode 2242](https://leetcode.com/problems/maximum-score-of-a-node-sequence/)

## Problem

Best total score of a path through four distinct nodes.

## Example

```text
input:  [5, 2, 9, 8, 4], [[0, 1], [1, 2], [2, 3], [0, 2], [1, 3], [2, 4]]
output: 24
```

## Approach

Fix the **middle edge**; each end only needs its three best neighbours.

## Complexity

- Time: O(n + e log e)
- Space: O(n + e)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
