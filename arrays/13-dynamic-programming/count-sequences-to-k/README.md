# Count Sequences to K

**Difficulty:** Hard · **Source:** [LeetCode 3850](https://leetcode.com/problems/count-sequences-to-k/)

## Problem

Count multiply/divide/skip choices that end exactly at `k`.

## Example

```text
input:  [2, 3, 2], 6
output: 2
```

## Approach

The factors are only 2, 3 and 5: DP over the **exponent vector** of the value.

## Complexity

- Time: O(n * states)
- Space: O(states)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
