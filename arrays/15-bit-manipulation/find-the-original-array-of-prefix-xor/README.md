# Find The Original Array of Prefix Xor

**Difficulty:** Medium · **Source:** [LeetCode 2433](https://leetcode.com/problems/find-the-original-array-of-prefix-xor/)

## Problem

Recover an array from its prefix XORs.

## Example

```text
input:  [5, 2, 0, 3, 1]
output: [5, 7, 2, 3, 2]
```

## Approach

Each element is the **XOR of two neighbouring prefixes**.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
