# Minimum Length After Deleting Similar Ends

**Difficulty:** Medium · **Source:** [LeetCode 1750](https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/)

## Problem

Repeatedly remove a non-empty prefix and suffix that consist of the same single character (they must not overlap). Return the minimum final length.

## Example

```text
input:  "ca"
output: 2
```

## Approach

While both ends match, consume the whole run of that character from each side.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
