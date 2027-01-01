# Groups of Strings

**Difficulty:** Hard · **Source:** [LeetCode 2157](https://leetcode.com/problems/groups-of-strings/)

## Problem

Words with distinct letters are connected if their letter sets differ by adding, deleting or replacing one letter. Return `[groups, largest group size]`.

## Example

```text
input:  ["a", "b", "ab", "cde"]
output: [2, 3]
```

## Approach

**Union-find** on bitmasks. Deleting a letter reaches a smaller word directly; replacing is handled by joining all words that share the same "one letter removed" key.

## Complexity

- Time: O(n * 26)
- Space: O(n * 26)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
