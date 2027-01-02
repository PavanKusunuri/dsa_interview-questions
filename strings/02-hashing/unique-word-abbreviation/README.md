# Is a Word Abbreviation Unique

**Difficulty:** Medium · **Source:** [LeetCode 288](https://leetcode.com/problems/unique-word-abbreviation/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

A word abbreviates to first letter + number of middle letters + last letter. A query is unique if no **different** dictionary word has the same abbreviation.

## Example

```text
operations: ["ValidWordAbbr", "is_unique", "is_unique", "is_unique", "is_unique", "is_unique"]
arguments:  [[["deer", "door", "cake", "card"]], ["dear"], ["cart"], ["cane"], ["make"], ["cake"]]
results:    [null, false, true, false, true, true]
```

## Approach

Map every abbreviation to the set of distinct words that produce it.

## Complexity

- Time: O(total length) to build, O(L) per query
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
