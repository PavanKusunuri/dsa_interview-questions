# All Sentences Using Synonyms

**Difficulty:** Medium · **Source:** [LeetCode 1258](https://leetcode.com/problems/synonymous-sentences/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Synonym pairs chain together. List every sentence obtained by swapping words for synonyms, sorted.

## Example

```text
input:  [["happy", "joy"], ["sad", "sorrow"], ["joy", "cheerful"]], "I am happy today but was sad yesterday"
output: ["I am cheerful today but was sad yesterday", "I am cheerful today but was sorrow yesterday", "I am happy today but was sad yesterday", "I am happy today but...
```

## Approach

Group synonyms with **union-find**, then take the Cartesian product of the choices for each word.

## Complexity

- Time: O(results * length)
- Space: O(results * length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
