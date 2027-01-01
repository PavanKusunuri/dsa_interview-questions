# Render a String Template

**Difficulty:** Easy · **Source:** Classic interview question

## Problem

Replace `{{key}}` placeholders with values; leave unknown placeholders untouched.

## Example

```text
input:  "Hi {{name}}, you are {{ age }}", {"name": "Ann", "age": 30}
output: "Hi Ann, you are 30"
```

## Approach

One regular-expression replace with a callback that looks the key up.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
