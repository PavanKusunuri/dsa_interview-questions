# Design a Text Editor

**Difficulty:** Hard · **Source:** [LeetCode 2296](https://leetcode.com/problems/design-a-text-editor/)

## Problem

Support typing, deleting before the cursor and moving the cursor, returning up to 10 characters to its left.

## Example

```text
operations: ["TextEditor", "add_text", "delete_text", "add_text", "cursor_right", "cursor_left", "delete_text", "cursor_left", "cursor_right"]
arguments:  [[], ["leetcode"], [4], ["practice"], [3], [8], [10], [2], [6]]
results:    [null, null, 4, null, "etpractice", "leet", 4, "", "practi"]
```

## Approach

**Two stacks**: characters left of the cursor and characters right of it.

## Complexity

- Time: O(length of text or k) per operation
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
