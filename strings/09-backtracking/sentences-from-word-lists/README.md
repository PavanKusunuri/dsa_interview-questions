# All Sentences from Lists of Words

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Each list holds the choices for one position. Return every sentence formed by picking one word from each.

## Example

```text
input:  [["you", "we"], ["have", "are"]]
output: ["you have", "you are", "we have", "we are"]
```

## Approach

This is a **Cartesian product**: grow the list of partial sentences one position at a time.

## Complexity

- Time: O(product of list sizes * n)
- Space: O(output)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
