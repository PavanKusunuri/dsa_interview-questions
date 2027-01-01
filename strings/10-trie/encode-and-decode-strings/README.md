# Encode and Decode Strings

**Difficulty:** Medium · **Source:** [LeetCode 271](https://leetcode.com/problems/encode-and-decode-strings/)

## Problem

Serialise a list of arbitrary strings into one string and back.

## Example

```text
operations: ["Codec", "encode", "decode"]
arguments:  [[], [["lint", "co#de", "", "5#x"]], ["4#lint5#co#de0#3#5#x"]]
results:    [null, "4#lint5#co#de0#3#5#x", ["lint", "co#de", "", "5#x"]]
```

## Approach

A delimiter alone fails because strings may contain it. **Length-prefix** each one (`5#hello`): the decoder reads the number, then takes exactly that many characters.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
