# Implement JSON.stringify

**Difficulty:** Medium · **Source:** Classic interview question

## Problem

Serialise null, booleans, finite numbers, strings, arrays and plain objects into compact JSON.

## Example

```text
input:  {"a": [1, "x", true, null], "b": {}}
output: "{\"a\":[1,\"x\",true,null],\"b\":{}}"
```

## Approach

Recurse on the type. Strings need escaping for quotes, backslashes and control characters. Check `null` before objects, and booleans before numbers in Python.

## Complexity

- Time: O(n)
- Space: O(depth) excluding output

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
