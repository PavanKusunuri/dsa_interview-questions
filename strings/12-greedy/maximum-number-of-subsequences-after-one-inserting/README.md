# Most LCT Subsequences after One Insertion

**Difficulty:** Medium · **Source:** [LeetCode 3628](https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/)

## Problem

Insert at most one upper-case letter to maximise the number of `LCT` subsequences.

## Example

```text
input:  "LMCT"
output: 2
```

## Approach

Only three choices make sense: `L` at the front, `T` at the end, or `C` at the position with the largest `(Ls before) * (Ts after)`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
