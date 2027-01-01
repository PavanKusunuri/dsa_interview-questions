# Push Dominoes

**Difficulty:** Medium · **Source:** [LeetCode 838](https://leetcode.com/problems/push-dominoes/)

## Problem

`L`, `R` and `.` describe dominoes pushed simultaneously. Return the final state.

## Example

```text
input:  "RR.L"
output: "RR.L"
```

## Approach

Only the nearest non-`.` on each side matters. Process each gap between two such markers (pad with `L` on the left and `R` on the right):
- Same letters: the whole gap falls that way.
- `R...L`: both sides fall inward; an odd middle one stays up.
- `L...R`: nothing changes.

## Complexity

- Time: O(n)
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
