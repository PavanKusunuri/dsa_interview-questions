# Split a Message with Part Numbers

**Difficulty:** Hard · **Source:** [LeetCode 2468](https://leetcode.com/problems/split-message-based-on-limit/)

## Problem

Cut the message into parts ending in `<a/b>`, every part exactly `limit` long except possibly the last. Use as few parts as possible.

## Example

```text
input:  "this is really a very awesome message", 9
output: ["thi<1/14>", "s i<2/14>", "s r<3/14>", "eal<4/14>", "ly <5/14>", "a v<6/14>", "ery<7/14>", " aw<8/14>", "eso<9/14>", "me<10/14>", " m<11/14>", "es<12/14>", ...
```

## Approach

Try the number of parts `b` in increasing order. The room left is `b * limit` minus all suffix lengths, which depends only on the digit counts; stop at the first `b` that fits.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
