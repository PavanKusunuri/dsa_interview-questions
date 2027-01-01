# Crawler Log Folder

**Difficulty:** Easy · **Source:** [LeetCode 1598](https://leetcode.com/problems/crawler-log-folder/)

## Problem

After the operations `../`, `./` and `x/`, how many steps are needed to return to the main folder?

## Example

```text
input:  ["d1/", "d2/", "../", "d21/", "./"]
output: 2
```

## Approach

Only the **depth** matters, so a counter replaces the stack.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
