# Triples with Bitwise AND Equal To Zero

**Difficulty:** Hard · **Source:** [LeetCode 982](https://leetcode.com/problems/triples-with-bitwise-and-equal-to-zero/)

## Problem

Count index triples whose bitwise AND is zero.

## Example

```text
input:  [2, 1, 3]
output: 12
```

## Approach

Count the **ANDs of all pairs** once, then match each third number against those counts.

## Complexity

- Time: O(n^2 + n * 2^16)
- Space: O(2^16)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
