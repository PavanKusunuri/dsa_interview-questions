# Maximum Number of Accepted Invitations

**Difficulty:** Medium · **Source:** [LeetCode 1820](https://leetcode.com/problems/maximum-number-of-accepted-invitations/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

`grid[i][j] = 1` means boy `i` may invite girl `j`; each person takes part once. Return the most invitations.

## Example

```text
input:  [[1, 1, 1], [1, 0, 1], [0, 0, 1]]
output: 3
```

## Approach

**Maximum bipartite matching** with augmenting paths.

## Complexity

- Time: O(m^2 n)
- Space: O(m + n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
