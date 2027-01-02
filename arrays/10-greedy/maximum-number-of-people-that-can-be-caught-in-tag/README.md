# Maximum Number of People That Can Be Caught in Tag

**Difficulty:** Medium · **Source:** [LeetCode 1989](https://leetcode.com/problems/maximum-number-of-people-that-can-be-caught-in-tag/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Each `1` is a catcher who tags at most one `0` within `dist`. Return the most people caught.

## Example

```text
input:  [0, 1, 0, 1, 0], 3
output: 2
```

## Approach

**Two pointers** over catchers and targets, matching the leftmost reachable pairs.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
