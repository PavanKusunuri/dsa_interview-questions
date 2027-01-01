# Words Obtained by Adding a Letter

**Difficulty:** Medium · **Source:** [LeetCode 2135](https://leetcode.com/problems/count-words-obtained-after-adding-a-letter/)

## Problem

A target counts if some start word plus one new letter, rearranged, gives it. Letters within a word are distinct.

## Example

```text
input:  ["ant", "act", "tack"], ["tack", "act", "acti"]
output: 2
```

## Approach

Represent words as **bitmasks**, then remove each letter of a target and look up the result.

## Complexity

- Time: O(total length)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
