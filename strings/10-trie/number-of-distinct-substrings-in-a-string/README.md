# Count the Distinct Substrings

**Difficulty:** Medium · **Source:** [LeetCode 1698](https://leetcode.com/problems/number-of-distinct-substrings-in-a-string/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Count the different non-empty substrings.

## Example

```text
input:  "aabbaba"
output: 21
```

## Approach

Insert every suffix into a **trie**; each new node is a new substring. A suffix automaton does it in linear time.

## Complexity

- Time: O(n^2)
- Space: O(n^2)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
