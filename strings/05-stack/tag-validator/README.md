# Tag Validator

**Difficulty:** Hard · **Source:** [LeetCode 591](https://leetcode.com/problems/tag-validator/)

## Problem

Validate a snippet with XML-like tags: names are 1 to 9 capitals, `<![CDATA[...]]>` content is ignored, and the whole code must be wrapped in one tag.

## Example

```text
input:  "<DIV>This is the first line <![CDATA[<div>]]></DIV>"
output: true
```

## Approach

Scan with an index and a stack of open tag names. At each position decide: CDATA, closing tag, opening tag, or plain text. Text and CDATA are only legal inside a tag, and the stack must not empty before the end.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
