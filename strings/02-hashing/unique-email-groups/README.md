# Count Equivalent Email Addresses

**Difficulty:** Medium · **Source:** [LeetCode 3860](https://leetcode.com/problems/unique-email-groups/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Ignoring case, dots in the local part, and anything there after `+`, how many different addresses are there?

## Example

```text
input:  ["test.email+alex@leetcode.com", "test.e.mail+bob.cathy@leetcode.com", "testemail+david@lee.tcode.com"]
output: 2
```

## Approach

Normalise each address and put it in a set.

## Complexity

- Time: O(total length)
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
