# Create Components With Same Value

**Difficulty:** Hard · **Source:** [LeetCode 2440](https://leetcode.com/problems/create-components-with-same-value/)

## Problem

Most edges to delete so all components have the same sum.

## Example

```text
input:  [6, 2, 2, 2, 6], [[0, 1], [1, 2], [1, 3], [3, 4]]
output: 2
```

## Approach

Try each **number of parts dividing the total**, largest first, and verify with a bottom-up pass.

## Complexity

- Time: O(n * divisors)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
