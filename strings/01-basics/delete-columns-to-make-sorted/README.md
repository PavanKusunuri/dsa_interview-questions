# Delete Columns to Make Sorted

**Difficulty:** Easy · **Source:** [LeetCode 944](https://leetcode.com/problems/delete-columns-to-make-sorted/)

## Problem

Count the columns that are not in sorted order from top to bottom.

## Example

```text
input:  ["cba", "daf", "ghi"]
output: 1
```

## Approach

Transpose and compare each column with its sorted form.

## Complexity

- Time: O(total characters * log rows)
- Space: O(rows)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
