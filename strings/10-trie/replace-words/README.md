# Replace Words

**Difficulty:** Medium · **Source:** [LeetCode 648](https://leetcode.com/problems/replace-words/)

## Problem

Replace every word in a sentence with its shortest dictionary root, if it has one.

## Example

```text
input:  ["cat", "bat", "rat"], "the cattle was rattled by the battery"
output: "the cat was rat by the bat"
```

## Approach

Check each word's prefixes from shortest to longest against a set of roots. A trie does the same walk without building substrings.

## Complexity

- Time: O(total characters * L)
- Space: O(dictionary size)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
