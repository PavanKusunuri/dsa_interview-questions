# Transform Bits by Setting and Clearing Pairs

**Difficulty:** Medium · **Source:** [LeetCode 3980](https://leetcode.com/problems/minimum-operations-to-transform-binary-string/)

## Problem

You may turn a single `0` into `1`, or turn an adjacent `11` into `00`. Find the fewest operations to make `s1` equal `s2`, or -1.

## Example

```text
input:  "11", "00"
output: 1
```

## Approach

If pair operations are used `p` times, the number of single sets is forced, giving a total of `ones(s2) - ones(s1) + 3p`. The only requirement: every position that must go **from 1 to 0** is covered by some pair. Cover them greedily from the left.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
