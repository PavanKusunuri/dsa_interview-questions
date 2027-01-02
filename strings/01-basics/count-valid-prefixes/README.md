# Prefixes that Can Be Made Alternating

**Difficulty:** Easy · **Source:** [LeetCode 4006](https://leetcode.com/problems/count-valid-prefixes/)

## Problem

Count prefixes of a binary string that can be rearranged so no two neighbours are equal.

## Example

```text
input:  "00101"
output: 3
```

## Approach

That works exactly when the counts of `0` and `1` differ by **at most one**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
