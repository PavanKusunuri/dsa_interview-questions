# Form Largest Integer With Digits That Add up to Target

**Difficulty:** Hard · **Source:** [LeetCode 1449](https://leetcode.com/problems/form-largest-integer-with-digits-that-add-up-to-target/)

## Problem

Largest number whose digit costs add up to exactly `target`.

## Example

```text
input:  [4, 3, 2, 5, 6, 7, 2, 5, 5], 9
output: "7772"
```

## Approach

First maximise the **number of digits** for each budget, then rebuild greedily from digit 9 down.

## Complexity

- Time: O(9 * target)
- Space: O(target)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
