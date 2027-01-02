# Design In-Memory File System

**Difficulty:** Hard · **Source:** [LeetCode 588](https://leetcode.com/problems/design-in-memory-file-system/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Support `ls`, `mkdir`, `add_content_to_file` and `read_content_from_file`.

## Example

```text
operations: ["FileSystem", "ls", "mkdir", "add_content_to_file", "ls", "read_content_from_file", "ls"]
arguments:  [[], ["/"], ["/a/b/c"], ["/a/b/c/d", "hello"], ["/"], ["/a/b/c/d"], ["/a/b/c/d"]]
results:    [null, [], null, null, ["a"], "hello", ["d"]]
```

## Approach

A tree of nodes. A directory is a map of children; a file is a node holding content. One helper walks (and creates) the path. `ls` on a file returns just its name.

## Complexity

- Time: O(path length), plus sorting for `ls`
- Space: O(total names and content)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
