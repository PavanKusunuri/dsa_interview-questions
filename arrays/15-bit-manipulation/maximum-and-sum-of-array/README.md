# Maximum AND Sum of Array

**Difficulty:** Hard · **Source:** [LeetCode 2172](https://leetcode.com/problems/maximum-and-sum-of-array/)

## Problem

Place numbers into slots of capacity two, maximising the sum of `number AND slot`.

## Example

```text
input:  [1, 2, 3, 4, 5, 6], 3
output: 9
```

## Approach

Memoise on the **remaining capacity of every slot**, written in base 3.

## Complexity

- Time: O(3^s * s)
- Space: O(3^s)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
