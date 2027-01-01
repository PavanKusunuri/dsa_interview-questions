# Ways to Select Alternating Buildings

**Difficulty:** Medium · **Source:** [LeetCode 2222](https://leetcode.com/problems/number-of-ways-to-select-buildings/)

## Problem

Count subsequences equal to `010` or `101`.

## Example

```text
input:  "001101"
output: 6
```

## Approach

Keep counts of single characters and of the pairs `01` and `10` seen so far.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
