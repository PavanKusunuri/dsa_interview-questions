# Maximum Gap

**Difficulty:** Medium · **Source:** [LeetCode 164](https://leetcode.com/problems/maximum-gap/)

## Problem

Largest gap between neighbours in sorted order, in linear time.

## Example

```text
input:  [3, 6, 9, 1]
output: 3
```

## Approach

**Bucket by value** with width at most the average gap; the answer then spans two buckets, so only each bucket's min and max matter.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
