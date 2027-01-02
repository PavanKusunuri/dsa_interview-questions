# Trie with Counting and Erasing

**Difficulty:** Medium · **Source:** [LeetCode 1804](https://leetcode.com/problems/implement-trie-ii-prefix-tree/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Insert and erase words, and count words equal to a string or starting with it.

## Example

```text
operations: ["Trie", "insert", "insert", "count_words_equal_to", "count_words_starting_with", "erase", "count_words_equal_to", "count_words_starting_with", "erase", "cou...
arguments:  [[], ["apple"], ["apple"], ["apple"], ["app"], ["apple"], ["apple"], ["app"], ["apple"], ["app"]]
results:    [null, null, null, 2, 2, null, 1, 1, null, 0]
```

## Approach

Keep two counters on each node: words **passing through** and words **ending** there.

## Complexity

- Time: O(L) per operation
- Space: O(total length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
