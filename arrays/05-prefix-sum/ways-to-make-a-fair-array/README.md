# Ways to Make a Fair Array

**Difficulty:** Medium · **Source:** [LeetCode 1664](https://leetcode.com/problems/ways-to-make-a-fair-array/)

## Problem

Count indices whose removal balances the odd and even position sums.

## Example

```text
input:  [2, 1, 6, 4]
output: 1
```

## Approach

After removing index `i`, everything after it **swaps parity**: track left and right sums per parity.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
