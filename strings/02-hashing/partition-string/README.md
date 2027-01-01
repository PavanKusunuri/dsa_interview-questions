# Cut into Segments Not Seen Before

**Difficulty:** Medium · **Source:** [LeetCode 3597](https://leetcode.com/problems/partition-string/)

## Problem

Grow a segment letter by letter and cut it as soon as it is new.

## Example

```text
input:  "abbccccd"
output: ["a", "b", "bc", "c", "cc", "d"]
```

## Approach

Keep the segments produced so far in a set.

## Complexity

- Time: O(n * L), `L` at most about `sqrt(2n)`
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
