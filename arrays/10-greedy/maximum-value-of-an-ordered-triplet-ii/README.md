# Maximum Value of an Ordered Triplet II

**Difficulty:** Medium · **Source:** [LeetCode 2874](https://leetcode.com/problems/maximum-value-of-an-ordered-triplet-ii/)

## Problem

Largest `(a[i] - a[j]) * a[k]` over `i < j < k`, in linear time.

## Example

```text
input:  [12, 6, 1, 2, 7]
output: 77
```

## Approach

Carry the **largest earlier value** and the **largest earlier difference**.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
