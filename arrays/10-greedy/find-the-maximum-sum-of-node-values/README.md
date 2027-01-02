# Find the Maximum Sum of Node Values

**Difficulty:** Hard · **Source:** [LeetCode 3068](https://leetcode.com/problems/find-the-maximum-sum-of-node-values/)

## Problem

Largest node sum when both ends of any edge may be XORed with `k`.

## Example

```text
input:  [1, 2, 1], 3, [[0, 1], [0, 2]]
output: 6
```

## Approach

Any **even-sized set** of nodes can be flipped: take all gains, dropping the weakest if the count is odd.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
