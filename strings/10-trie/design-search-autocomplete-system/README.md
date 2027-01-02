# Search Autocomplete System

**Difficulty:** Hard · **Source:** [LeetCode 642](https://leetcode.com/problems/design-search-autocomplete-system/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Typing returns the top 3 past sentences with the typed prefix (by frequency, then alphabetically). `#` ends and records a sentence.

## Example

```text
operations: ["AutocompleteSystem", "input", "input", "input", "input"]
arguments:  [[["i love you", "island", "iroman", "i love leetcode"], [5, 3, 2, 2]], ["i"], [" "], ["a"], ["#"]]
results:    [null, ["i love you", "island", "i love leetcode"], ["i love you", "i love leetcode"], [], []]
```

## Approach

Keep sentence frequencies. As characters are typed, **narrow the previous candidate list** instead of rescanning everything. A trie with cached top-3 per node is the larger-scale version.

## Complexity

- Time: O(m log m) per keystroke, for m candidates
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
