# Valid Anagram

**Difficulty:** Easy · **Source:** [LeetCode 242](https://leetcode.com/problems/valid-anagram/)

## Problem

Is `t` a rearrangement of the letters of `s`?

## Example

```text
input:  "anagram", "nagaram"
output: true
```

## Approach

Anagrams have identical character counts. Count up with `s`, count down with `t`, and fail as soon as a count would go negative.

**Follow-up (Unicode):** a hash map works for any alphabet; a 26-slot array only works for lowercase English.

## Complexity

- Time: O(n)
- Space: O(k), where k is the alphabet size

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
