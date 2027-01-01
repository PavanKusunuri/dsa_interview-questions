# Unique Email Addresses

**Difficulty:** Easy · **Source:** [LeetCode 929](https://leetcode.com/problems/unique-email-addresses/)

## Problem

In the local part of an address, dots are ignored and everything after `+` is dropped. Count distinct delivery addresses.

## Example

```text
input:  ["test.email+alex@leetcode.com", "test.e.mail+bob.cathy@leetcode.com", "testemail+david@lee.tcode.com"]
output: 2
```

## Approach

Normalise each address (rules apply to the local part only) and add it to a set.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
