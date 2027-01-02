# Check if There is a Valid Partition For The Array

**Difficulty:** Medium · **Source:** [LeetCode 2369](https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/)

## Problem

Can the array be cut into valid blocks of two or three?

## Example

```text
input:  [4, 4, 4, 5, 6]
output: true
```

## Approach

DP over prefix length: a valid block of **2 or 3 ends a valid prefix**.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
