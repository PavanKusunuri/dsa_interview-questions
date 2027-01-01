# Fewest Deletions to Divide by 25

**Difficulty:** Medium · **Source:** [LeetCode 2844](https://leetcode.com/problems/minimum-operations-to-make-a-special-number/)

## Problem

Delete digits until the number is divisible by 25.

## Example

```text
input:  "2245047"
output: 2
```

## Approach

It must end in `00`, `25`, `50` or `75`, or be `0`. For each ending, match its two digits from the right and delete the rest.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
