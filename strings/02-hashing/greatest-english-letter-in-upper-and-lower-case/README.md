# Greatest Letter in Both Cases

**Difficulty:** Easy · **Source:** [LeetCode 2309](https://leetcode.com/problems/greatest-english-letter-in-upper-and-lower-case/)

## Problem

Return the largest letter that appears both in lower and upper case, as upper case.

## Example

```text
input:  "lEeTcOdE"
output: "E"
```

## Approach

Check from `Z` down to `A`.

## Complexity

- Time: O(n + 26)
- Space: O(52)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
