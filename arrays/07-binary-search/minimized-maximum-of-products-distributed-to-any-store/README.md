# Minimized Maximum of Products Distributed to Any Store

**Difficulty:** Medium · **Source:** [LeetCode 2064](https://leetcode.com/problems/minimized-maximum-of-products-distributed-to-any-store/)

## Problem

Spread products over stores so the largest load is smallest.

## Example

```text
input:  6, [11, 6]
output: 3
```

## Approach

**Binary search the load**: each product needs `ceil(q / x)` stores.

## Complexity

- Time: O(m log max)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
