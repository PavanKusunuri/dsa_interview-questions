# Sum Game

**Difficulty:** Medium · **Source:** [LeetCode 1927](https://leetcode.com/problems/sum-game/)

## Problem

Players alternately fill `?` with digits. Alice wins if the two halves end with different sums. Does Alice win?

## Example

```text
input:  "5023"
output: false
```

## Approach

An odd number of `?` gives Alice the last move. Otherwise Bob wins only if the current difference is exactly offset by 9 for each pair of extra `?`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
