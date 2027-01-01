# Replace the Substring for Balanced String

**Difficulty:** Medium · **Source:** [LeetCode 1234](https://leetcode.com/problems/replace-the-substring-for-balanced-string/)

## Problem

`s` uses only `Q`, `W`, `E`, `R`. Find the shortest substring to rewrite so that each letter appears `n/4` times.

## Example

```text
input:  "QWER"
output: 0
```

## Approach

A window can be replaced successfully when the letters **outside** it do not exceed `n/4` each. Find the smallest such window.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
