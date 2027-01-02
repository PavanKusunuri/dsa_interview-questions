# Count Pairs With XOR in a Range

**Difficulty:** Hard · **Source:** [LeetCode 1803](https://leetcode.com/problems/count-pairs-with-xor-in-a-range/)

## Problem

Count pairs whose XOR lies in a range.

## Example

```text
input:  [1, 4, 2, 7], 2, 6
output: 6
```

## Approach

Count pairs with XOR below a limit **bit by bit**: at each set bit of the limit, match prefixes, halving all values as you go.

## Complexity

- Time: O(n log max)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
