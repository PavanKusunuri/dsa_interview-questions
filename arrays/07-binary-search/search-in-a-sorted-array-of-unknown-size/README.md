# Search in a Sorted Array of Unknown Size

**Difficulty:** Medium · **Source:** [LeetCode 702](https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Search a sorted array of unknown size through `reader.get(i)`, which returns `2147483647` past the end. Return the index of `target` or `-1`.

## Example

```text
input:  [-1, 0, 3, 5, 9, 12], 9
output: 4
```

## Approach

**Double the bound** until it passes the target, then binary search.

## Complexity

- Time: O(log n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
