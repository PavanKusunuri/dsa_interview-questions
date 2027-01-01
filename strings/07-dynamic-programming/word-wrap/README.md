# Word Wrap (Minimum Raggedness)

**Difficulty:** Hard · **Source:** Classic interview question

## Problem

Break words into lines of width `k`, minimising the sum of squared trailing spaces on every line except the last.

## Example

```text
input:  ["aaa", "bb", "cc", "ddddd"], 6
output: 10
```

## Approach

`cost[i]` = best cost for the words from `i` on. Try every possible end of the first line. Greedy filling is not optimal here, which is the point of the question.

## Complexity

- Time: O(n^2)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
