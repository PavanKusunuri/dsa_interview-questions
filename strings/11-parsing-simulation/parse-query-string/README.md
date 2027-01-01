# Parse a URL Query String

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Parse `?a=1&b=2&a=3` into an object. Repeated keys become a list; decode `+` and `%XX`.

## Example

```text
input:  "?a=1&b=2&a=3"
output: {"a": ["1", "3"], "b": "2"}
```

## Approach

Strip the `?`, split on `&`, split each pair at the **first** `=`, decode, and merge repeats.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
