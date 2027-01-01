# Most Popular Video Creator

**Difficulty:** Medium · **Source:** [LeetCode 2456](https://leetcode.com/problems/most-popular-video-creator/)

## Problem

For the creators with the largest total views, return each with the id of their most viewed video (smallest id on ties).

## Example

```text
input:  ["alice", "bob", "alice", "chris"], ["one", "two", "three", "four"], [5, 10, 5, 4]
output: [["alice", "one"], ["bob", "two"]]
```

## Approach

One pass keeps each creator's total and best video.

## Complexity

- Time: O(n * L)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
