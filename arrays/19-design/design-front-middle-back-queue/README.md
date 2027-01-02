# Design Front Middle Back Queue

**Difficulty:** Medium · **Source:** [LeetCode 1670](https://leetcode.com/problems/design-front-middle-back-queue/)

## Problem

A queue with push and pop at the front, middle and back.

## Example

```text
operations: ["FrontMiddleBackQueue", "push_front", "push_back", "push_middle", "push_middle", "pop_front", "pop_middle", "pop_middle", "pop_back", "pop_front"]
arguments:  [[], [1], [2], [3], [4], [], [], [], [], []]
results:    [null, null, null, null, null, 1, 3, 4, 2, -1]
```

## Approach

Keep **two deques of balanced size**, the back one holding the extra element.

## Complexity

- Time: O(1) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
