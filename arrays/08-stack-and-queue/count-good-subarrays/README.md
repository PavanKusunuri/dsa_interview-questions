# Count Good Subarrays

**Difficulty:** Hard · **Source:** [LeetCode 3878](https://leetcode.com/problems/count-good-subarrays/)

## Problem

Count subarrays whose OR equals one of their elements.

## Example

```text
input:  [4, 2, 3]
output: 4
```

## Approach

That element is the maximum and contains all others' bits: count the span where **each element covers every bit**.

## Complexity

- Time: O(30n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
