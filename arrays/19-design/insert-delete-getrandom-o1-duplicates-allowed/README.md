# Insert Delete GetRandom O(1) - Duplicates allowed

**Difficulty:** Hard · **Source:** [LeetCode 381](https://leetcode.com/problems/insert-delete-getrandom-o1-duplicates-allowed/)

## Problem

A multiset with average `O(1)` insert, remove and uniform random pick.

## Example

```text
operations: ["RandomizedCollection", "insert", "insert", "insert", "remove", "remove", "get_random", "remove", "remove"]
arguments:  [[], [1], [1], [2], [2], [2], [], [1], [1]]
results:    [null, true, false, true, true, false, 1, true, true]
```

## Approach

Keep values in an array, plus the **set of positions of each value**; remove by moving the last element into the hole.

## Complexity

- Time: O(1) average per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
