# Remove Almost-Equal Neighbours

**Difficulty:** Medium · **Source:** [LeetCode 2957](https://leetcode.com/problems/remove-adjacent-almost-equal-characters/)

## Problem

Change the fewest characters so no neighbours are equal or adjacent in the alphabet.

## Example

```text
input:  "aaaaa"
output: 2
```

## Approach

When a bad pair appears, change the **second** letter; it can be chosen to suit both sides, so skip past it.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
