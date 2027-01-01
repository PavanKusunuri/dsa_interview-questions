# Remove Pieces Between Same Colours

**Difficulty:** Medium · **Source:** [LeetCode 2038](https://leetcode.com/problems/remove-colored-pieces-if-both-neighbors-are-the-same-color/)

## Problem

Alice removes an `A` with `A` on both sides; Bob likewise with `B`. Alice starts. Does Alice win?

## Example

```text
input:  "AAABABB"
output: true
```

## Approach

Moves by one player never create or destroy moves for the other, so just **count** each side's moves.

## Complexity

- Time: O(n)
- Space: O(1)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
