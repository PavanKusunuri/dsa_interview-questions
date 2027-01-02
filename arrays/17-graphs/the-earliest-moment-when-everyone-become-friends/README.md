# The Earliest Moment When Everyone Become Friends

**Difficulty:** Medium · **Source:** [LeetCode 1101](https://leetcode.com/problems/the-earliest-moment-when-everyone-become-friends/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each log `[time, a, b]` makes two people friends. Return the earliest time everyone is connected, or `-1`.

## Example

```text
input:  [[20190101, 0, 1], [20190104, 3, 4], [20190107, 2, 3], [20190211, 1, 5], [20190224, 2, 4], [20190301, 0, 3], [20190312, 1, 2], [20190322, 4, 5]], 6
output: 20190301
```

## Approach

**Union-find** over the logs in time order until one group remains.

## Complexity

- Time: O(m log m)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
