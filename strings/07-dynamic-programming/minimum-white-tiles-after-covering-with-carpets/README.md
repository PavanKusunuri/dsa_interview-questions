# White Tiles Left After Carpeting

**Difficulty:** Hard · **Source:** [LeetCode 2209](https://leetcode.com/problems/minimum-white-tiles-after-covering-with-carpets/)

## Problem

Lay `num_carpets` carpets of length `carpet_len` to leave as few white tiles (`1`) visible as possible.

## Example

```text
input:  "10110101", 2, 2
output: 2
```

## Approach

`dp[i]` with one more carpet: either leave tile `i` as it is, or end a carpet here.

## Complexity

- Time: O(n * num_carpets)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
