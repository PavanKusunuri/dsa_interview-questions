# Destination City

**Difficulty:** Easy · **Source:** [LeetCode 1436](https://leetcode.com/problems/destination-city/)

## Problem

Given one-way paths forming a line, find the city with no outgoing path.

## Example

```text
input:  [["London", "New York"], ["New York", "Lima"], ["Lima", "Sao Paulo"]]
output: "Sao Paulo"
```

## Approach

Collect the sources; the destination that is not among them is the answer.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
