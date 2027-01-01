# Find Duplicate File in System

**Difficulty:** Medium · **Source:** [LeetCode 609](https://leetcode.com/problems/find-duplicate-file-in-system/)

## Problem

Each entry is a directory followed by `file(content)` items. Group the full paths of files that share identical content.

## Example

```text
input:  ["root/a 1.txt(abcd) 2.txt(efgh)", "root/c 3.txt(abcd)", "root/c/d 4.txt(efgh)", "root 4.txt(efgh)"]
output: [["root/a/2.txt", "root/c/d/4.txt", "root/4.txt"], ["root/a/1.txt", "root/c/3.txt"]]
```

## Approach

Parse each file into `(content, path)` and group by content. Keep groups of two or more.

**Common follow-up:** for huge real files, compare size first, then a hash of the first block, then a full hash.

## Complexity

- Time: O(total characters)
- Space: O(total characters)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
