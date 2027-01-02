# Count Zero Request Servers

**Difficulty:** Medium · **Source:** [LeetCode 2747](https://leetcode.com/problems/count-zero-request-servers/)

## Problem

For each query, the number of servers idle during the preceding window.

## Example

```text
input:  3, [[1, 3], [2, 6], [1, 5]], 5, [10, 11]
output: [1, 2]
```

## Approach

Sort logs and queries by time and **slide a window** counting busy servers.

## Complexity

- Time: O((n + q) log(n + q))
- Space: O(n + q)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
