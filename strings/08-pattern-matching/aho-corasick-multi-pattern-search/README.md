# Aho-Corasick Multi-Pattern Search

**Difficulty:** Hard · **Source:** Classic interview question

## Problem

Count, for each pattern, how many times it occurs in `text`, scanning the text only once.

## Example

```text
input:  "ushers", ["he", "she", "his", "hers"]
output: [1, 1, 0, 1]
```

## Approach

Build a trie of all patterns, then add **failure links** by BFS: the longest proper suffix of the current node that is also in the trie (KMP generalised). Each node inherits the outputs of its failure link.

## Complexity

- Time: O(total pattern length + text length + matches)
- Space: O(total pattern length)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
