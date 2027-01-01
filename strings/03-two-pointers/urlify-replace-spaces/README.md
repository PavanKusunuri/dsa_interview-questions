# URLify: Replace Spaces with %20

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

A character array has enough room at the end. Replace spaces in the first `true_length` characters with `%20`, in place.

## Example

```text
input:      ["a", " ", "b", " ", " "], 3
after call: ["a", "%", "2", "0", "b"]
```

## Approach

Count the spaces, then **write from the back** so nothing is overwritten before it is read.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
