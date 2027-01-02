# Maximum XOR for Each Query

**Difficulty:** Medium · **Source:** [LeetCode 1829](https://leetcode.com/problems/maximum-xor-for-each-query/)

## Problem

For each shrinking prefix, the `k` that maximises the XOR with it.

## Example

```text
input:  [0, 1, 1, 3], 2
output: [0, 3, 2, 3]
```

## Approach

The best `k` is the **complement of the prefix XOR** within `maximumBit` bits.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
