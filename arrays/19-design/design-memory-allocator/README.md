# Design Memory Allocator

**Difficulty:** Medium · **Source:** [LeetCode 2502](https://leetcode.com/problems/design-memory-allocator/)

## Problem

A simple memory allocator with first-fit allocation and freeing by id.

## Example

```text
operations: ["Allocator", "allocate", "allocate", "allocate", "free_memory", "allocate", "allocate", "allocate", "free_memory", "allocate", "free_memory"]
arguments:  [[10], [1, 1], [1, 2], [1, 3], [2], [3, 4], [1, 1], [1, 1], [1], [10, 2], [7]]
results:    [null, 0, 1, 2, 1, 3, 1, 6, 3, -1, 0]
```

## Approach

Memory is tiny: **scan it** for a free run, and again to free an id.

## Complexity

- Time: O(n) per call
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
