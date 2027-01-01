# Design Browser History

**Difficulty:** Medium · **Source:** [LeetCode 1472](https://leetcode.com/problems/design-browser-history/)

## Problem

Support `visit(url)`, `back(steps)` and `forward(steps)`.

## Example

```text
operations: ["BrowserHistory", "visit", "visit", "back", "back", "forward", "visit", "forward", "back"]
arguments:  [["a.com"], ["b.com"], ["c.com"], [1], [1], [1], ["d.com"], [2], [7]]
results:    [null, null, null, "b.com", "a.com", "b.com", null, "d.com", "a.com"]
```

## Approach

An array plus a current index. Visiting truncates the forward history. Back and forward just clamp the index.

## Complexity

- Time: O(1) amortised
- Space: O(number of pages)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
