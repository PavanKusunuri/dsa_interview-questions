# Masking Personal Information

**Difficulty:** Medium · **Source:** [LeetCode 831](https://leetcode.com/problems/masking-personal-information/)

## Problem

Mask an email address or a phone number according to the given formats.

## Example

```text
input:  "LeetCode@LeetCode.com"
output: "l*****e@leetcode.com"
```

## Approach

- **Email:** lower-case; keep the first and last letters of the name with `*****` between.
- **Phone:** keep only digits; show the last 4 and mask the country code if there is one.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
