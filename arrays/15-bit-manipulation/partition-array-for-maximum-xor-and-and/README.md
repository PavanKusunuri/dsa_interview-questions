# Partition Array for Maximum XOR and AND

**Difficulty:** Hard · **Source:** [LeetCode 3630](https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/)

## Problem

Best `XOR(A) + AND(B) + XOR(C)` over a three-way partition.

## Example

```text
input:  [2, 3]
output: 5
```

## Approach

Try every `B`; the rest split best by maximising the bits outside their XOR with a **linear basis**.

## Complexity

- Time: O(2^n n b)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
