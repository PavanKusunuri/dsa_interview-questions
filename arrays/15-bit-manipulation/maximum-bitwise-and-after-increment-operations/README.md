# Maximum Bitwise AND After Increment Operations

**Difficulty:** Hard · **Source:** [LeetCode 3806](https://leetcode.com/problems/maximum-bitwise-and-after-increment-operations/)

## Problem

Largest AND of `m` elements after at most `k` increments.

## Example

```text
input:  [3, 1, 2], 8, 2
output: 6
```

## Approach

Fix bits from the top: for each candidate take the **`m` cheapest raises**.

## Complexity

- Time: O(31 n log n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
