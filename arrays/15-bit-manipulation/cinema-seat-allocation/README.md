# Cinema Seat Allocation

**Difficulty:** Medium · **Source:** [LeetCode 1386](https://leetcode.com/problems/cinema-seat-allocation/)

## Problem

Most four-person groups that fit in a cinema with some seats reserved.

## Example

```text
input:  3, [[1, 2], [1, 3], [1, 8], [2, 6], [3, 1], [3, 10]]
output: 4
```

## Approach

Only rows with reservations need checking; **empty rows hold 2** each. Test the three blocks with bitmasks.

## Complexity

- Time: O(reserved)
- Space: O(reserved)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
