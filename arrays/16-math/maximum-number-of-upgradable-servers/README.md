# Maximum Number of Upgradable Servers

**Difficulty:** Medium · **Source:** [LeetCode 3155](https://leetcode.com/problems/maximum-number-of-upgradable-servers/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

In each data centre you may sell servers to fund upgrading others. Return the most upgrades per centre.

## Example

```text
input:  [4, 3], [3, 5], [4, 2], [8, 9]
output: [3, 2]
```

## Approach

With `x` upgrades you can sell at most `count - x`: **solve the inequality** for `x`.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
