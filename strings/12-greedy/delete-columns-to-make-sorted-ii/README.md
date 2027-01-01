# Delete Columns to Make Sorted II

**Difficulty:** Medium · **Source:** [LeetCode 955](https://leetcode.com/problems/delete-columns-to-make-sorted-ii/)

## Problem

Delete the fewest columns so that the rows are in lexicographic order.

## Example

```text
input:  ["ca", "bb", "ac"]
output: 1
```

## Approach

Keep columns greedily from the left. Track which adjacent rows are **already strictly ordered**; a column is rejected only if it breaks a pair that is still tied.

## Complexity

- Time: O(rows * cols)
- Space: O(rows)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
