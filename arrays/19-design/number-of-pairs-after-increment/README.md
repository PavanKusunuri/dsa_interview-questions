# Number of Pairs After Increment

**Difficulty:** Hard · **Source:** [LeetCode 3943](https://leetcode.com/problems/number-of-pairs-after-increment/)

## Problem

Count pairs with a given sum while ranges of the second array are increased.

## Example

```text
input:  [1, 2], [3, 4], [[2, 5], [1, 0, 0, 2], [2, 5]]
output: [2, 1]
```

## Approach

**Square-root blocks**, each with a value count and a pending addition.

## Complexity

- Time: O(q sqrt(n))
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
