# Process Special Operations II

**Difficulty:** Hard · **Source:** [LeetCode 3614](https://leetcode.com/problems/process-string-with-special-operations-ii/)

## Problem

Return only the `k`-th character of the final string, or `.` if it does not exist. The string can be astronomically long.

## Example

```text
input:  "a#b%*", 1
output: "a"
```

## Approach

Compute the length after each operation, then walk **backwards**, mapping index `k` through each operation until it lands on an appended letter.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
