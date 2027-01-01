# Type a Word with Two Fingers

**Difficulty:** Hard · **Source:** [LeetCode 1320](https://leetcode.com/problems/minimum-distance-to-type-a-word-using-two-fingers/)

## Problem

Letters sit six per row. With two fingers that start anywhere for free, return the smallest total Manhattan travel.

## Example

```text
input:  "CAKE"
output: 3
```

## Approach

Compute the one-finger cost, then maximise the **saving** from the second finger. `saved[k]` is the best saving when the idle finger rests on letter `k`.

## Complexity

- Time: O(26 * n)
- Space: O(26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
