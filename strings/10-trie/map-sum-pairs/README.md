# Map Sum Pairs

**Difficulty:** Medium · **Source:** [LeetCode 677](https://leetcode.com/problems/map-sum-pairs/)

## Problem

`insert(key, value)` (overwrites) and `sum(prefix)` of all values whose key starts with the prefix.

## Example

```text
operations: ["MapSum", "insert", "sum", "insert", "sum", "insert", "sum"]
arguments:  [[], ["apple", 3], ["ap"], ["app", 2], ["ap"], ["apple", 1], ["ap"]]
results:    [null, null, 3, null, 5, null, 3]
```

## Approach

Store the running total on every prefix. On insert, add the **difference** from the old value along the key's prefixes.

## Complexity

- Time: O(L) per operation (with a trie)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
