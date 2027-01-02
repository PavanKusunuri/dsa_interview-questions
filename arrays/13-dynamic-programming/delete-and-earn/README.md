# Delete and Earn

**Difficulty:** Medium · **Source:** [LeetCode 740](https://leetcode.com/problems/delete-and-earn/)

## Problem

Taking a value earns it but removes all values one below and one above. Maximise points.

## Example

```text
input:  [3, 4, 2]
output: 6
```

## Approach

Sum points per value, then it is **House Robber** on the value line.

## Complexity

- Time: O(n + max)
- Space: O(max)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
