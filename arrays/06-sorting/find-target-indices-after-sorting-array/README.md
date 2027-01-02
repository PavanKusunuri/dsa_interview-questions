# Find Target Indices After Sorting Array

**Difficulty:** Easy · **Source:** [LeetCode 2089](https://leetcode.com/problems/find-target-indices-after-sorting-array/)

## Problem

Positions the target occupies once the array is sorted.

## Example

```text
input:  [1, 2, 5, 2, 3], 2
output: [1, 2]
```

## Approach

No need to sort: **count the smaller and the equal** values.

## Complexity

- Time: O(n)
- Space: O(1) besides the output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
