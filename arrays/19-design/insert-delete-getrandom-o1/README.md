# Insert Delete GetRandom O(1)

**Difficulty:** Medium · **Source:** [LeetCode 380](https://leetcode.com/problems/insert-delete-getrandom-o1/)

## Problem

A set with insert, remove and a uniformly random pick, all in average constant time.

## Example

```text
operations: ["RandomizedSet", "insert", "remove", "insert", "remove", "insert", "get_random"]
arguments:  [[], [1], [2], [2], [1], [2], []]
results:    [null, true, false, true, true, false, 2]
```

## Approach

Keep values in a list and each value's position in a map. To delete, **move the last value into the hole**.

## Complexity

- Time: O(1) average per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
