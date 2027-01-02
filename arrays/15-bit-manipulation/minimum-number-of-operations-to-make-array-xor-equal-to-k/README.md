# Minimum Number of Operations to Make Array XOR Equal to K

**Difficulty:** Medium · **Source:** [LeetCode 2997](https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/)

## Problem

Fewest bit flips to make the XOR of the array equal `k`.

## Example

```text
input:  [2, 1, 3, 4], 1
output: 2
```

## Approach

Each flip changes one bit of the XOR: count the **differing bits**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
