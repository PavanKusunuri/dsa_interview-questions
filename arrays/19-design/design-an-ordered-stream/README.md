# Design an Ordered Stream

**Difficulty:** Easy · **Source:** [LeetCode 1656](https://leetcode.com/problems/design-an-ordered-stream/)

## Problem

Accept numbered values in any order and release them in sequence.

## Example

```text
operations: ["OrderedStream", "insert", "insert", "insert", "insert", "insert"]
arguments:  [[5], [3, "ccccc"], [1, "aaaaa"], [2, "bbbbb"], [5, "eeeee"], [4, "ddddd"]]
results:    [null, [], ["aaaaa"], ["bbbbb", "ccccc"], [], ["ddddd", "eeeee"]]
```

## Approach

Store by id and **advance a pointer** while the next value is present.

## Complexity

- Time: O(1) amortised
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
