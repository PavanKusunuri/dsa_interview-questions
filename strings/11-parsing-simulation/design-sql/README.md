# Design a Tiny Table Store

**Difficulty:** Medium · **Source:** [LeetCode 2408](https://leetcode.com/problems/design-sql/)

## Problem

Support several named tables with fixed column counts: insert a row, remove a row by id, read one cell, and export a table as CSV lines. Ids start at 1 per table and are never reused.

## Example

```text
operations: ["SQL", "ins", "sel", "ins", "exp", "rmv", "sel", "exp"]
arguments:  [[["one", "two", "three"], [2, 3, 1]], ["two", ["first", "second", "third"]], ["two", 1, 3], ["two", ["fourth", "fifth", "sixth"]], ["two"], ["two", 1], ["tw...
results:    [null, true, "third", true, ["1,first,second,third", "2,fourth,fifth,sixth"], null, "fifth", ["2,fourth,fifth,sixth"]]
```

## Approach

Keep a **hash map per table** from id to row, plus the next id to hand out. Ids only grow, so insertion order is already id order for the export. Invalid names, ids or columns are checked before reading.

## Complexity

- Time: O(1) per insert, remove and read; O(size of table) per export
- Space: O(total cells stored)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
