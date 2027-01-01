# Delete Duplicate Folders

**Difficulty:** Hard · **Source:** [LeetCode 1948](https://leetcode.com/problems/delete-duplicate-folders-in-system/)

## Problem

Folders whose non-empty sets of subfolders are identical are all deleted, with their contents. Return what remains.

## Example

```text
input:  [["a"], ["c"], ["d"], ["a", "b"], ["c", "b"], ["d", "a"]]
output: [["d"], ["d", "a"]]
```

## Approach

Build a trie, give every subtree a **serialised signature**, count the signatures, and walk the trie again skipping duplicated ones.

## Complexity

- Time: O(total size * log)
- Space: O(total size)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
