# Remove Sub-Folders from the Filesystem

**Difficulty:** Medium · **Source:** [LeetCode 1233](https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/)

## Problem

Remove every folder that lies inside another folder of the list.

## Example

```text
input:  ["/a", "/a/b", "/c/d", "/c/d/e", "/c/f"]
output: ["/a", "/c/d", "/c/f"]
```

## Approach

After sorting, sub-folders come after their parent. Keep a folder unless it starts with the last kept folder **plus `/`** (so `/a/b` does not swallow `/a/bc`).

## Complexity

- Time: O(n log n * L)
- Space: O(n * L)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
