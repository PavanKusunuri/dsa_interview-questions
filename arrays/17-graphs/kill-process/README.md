# Kill Process

**Difficulty:** Medium · **Source:** [LeetCode 582](https://leetcode.com/problems/kill-process/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Given each process id with its parent id, return all ids killed when process `kill` is killed (it takes its descendants with it).

## Example

```text
input:  [1, 3, 10, 5], [3, 0, 5, 3], 5
output: [5, 10]
```

## Approach

Build the **child lists** and traverse from `kill`.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
