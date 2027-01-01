# Implement Magic Dictionary

**Difficulty:** Medium · **Source:** [LeetCode 676](https://leetcode.com/problems/implement-magic-dictionary/)

## Problem

After building a dictionary, check whether changing **exactly one** letter of a word yields a dictionary word.

## Example

```text
operations: ["MagicDictionary", "build_dict", "search", "search", "search", "search"]
arguments:  [[], [["hello", "leetcode"]], ["hello"], ["hhllo"], ["hell"], ["leetcoded"]]
results:    [null, null, false, true, false, false]
```

## Approach

Group words by length and count mismatches. **Faster for many queries:** index every word under each wildcard pattern (`h*llo`), or walk a trie allowing one substitution.

## Complexity

- Time: O(n * L) per search
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
