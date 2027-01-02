# Design File System (Path Values)

**Difficulty:** Medium · **Source:** [LeetCode 1166](https://leetcode.com/problems/design-file-system/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

`create_path(path, value)` succeeds only if the parent exists and the path is new. `get(path)` returns the value or -1.

## Example

```text
operations: ["PathSystem", "create_path", "create_path", "create_path", "get", "create_path", "get"]
arguments:  [[], ["/leet", 1], ["/leet/code", 2], ["/leet/code", 3], ["/leet/code"], ["/c/d", 1], ["/c"]]
results:    [null, true, true, false, 2, false, -1]
```

## Approach

A hash map from full path to value is enough. The parent is everything before the last `/`.

## Complexity

- Time: O(L)
- Space: O(total path length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
