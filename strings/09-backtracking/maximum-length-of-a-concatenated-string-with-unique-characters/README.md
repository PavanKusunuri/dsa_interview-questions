# Max Length Concatenation with Unique Characters

**Difficulty:** Medium · **Source:** [LeetCode 1239](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/)

## Problem

Pick strings whose concatenation has all-unique characters, maximising its length.

## Example

```text
input:  ["un", "iq", "ue"]
output: 4
```

## Approach

Turn each usable word into a 26-bit mask. Keep the list of all reachable masks; each word extends every mask it does not overlap.

## Complexity

- Time: O(2^n * 26)
- Space: O(2^n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
