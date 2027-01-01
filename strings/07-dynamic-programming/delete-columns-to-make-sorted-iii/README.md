# Delete Columns to Make Sorted III

**Difficulty:** Hard · **Source:** [LeetCode 960](https://leetcode.com/problems/delete-columns-to-make-sorted-iii/)

## Problem

Delete the fewest columns so that **each row** is non-decreasing.

## Example

```text
input:  ["babca", "bbazb"]
output: 3
```

## Approach

Longest increasing subsequence over columns: column `j` may follow column `i` only if that holds in every row.

## Complexity

- Time: O(cols^2 * rows)
- Space: O(cols)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
