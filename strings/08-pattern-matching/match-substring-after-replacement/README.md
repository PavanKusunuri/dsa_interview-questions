# Match a Substring After Replacements

**Difficulty:** Hard · **Source:** [LeetCode 2301](https://leetcode.com/problems/match-substring-after-replacement/)

## Problem

Some characters of `sub` may each be replaced once, following the mappings. Can it then appear in `s`?

## Example

```text
input:  "fool3e7bar", "leet", [["e", "3"], ["t", "7"], ["t", "8"]]
output: true
```

## Approach

Try every start; each position must match exactly or through an allowed pair.

## Complexity

- Time: O(n * m)
- Space: O(mappings)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
