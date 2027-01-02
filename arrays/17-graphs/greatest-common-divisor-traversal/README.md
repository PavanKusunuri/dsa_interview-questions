# Greatest Common Divisor Traversal

**Difficulty:** Hard · **Source:** [LeetCode 2709](https://leetcode.com/problems/greatest-common-divisor-traversal/)

## Problem

Is every index reachable from every other through shared factors?

## Example

```text
input:  [2, 3, 6]
output: true
```

## Approach

**Union each number with its prime factors** and check there is a single group.

## Complexity

- Time: O(n sqrt(max))
- Space: O(n + primes)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
