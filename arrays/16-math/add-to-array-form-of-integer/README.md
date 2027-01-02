# Add to Array-Form of Integer

**Difficulty:** Easy · **Source:** [LeetCode 989](https://leetcode.com/problems/add-to-array-form-of-integer/)

## Problem

Add `k` to a number given as an array of digits.

## Example

```text
input:  [1, 2, 0, 0], 34
output: [1, 2, 3, 4]
```

## Approach

Add from the **least significant digit**, carrying the rest of `k` along.

## Complexity

- Time: O(n + log k)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
