# Design a To-Do List

**Difficulty:** Medium · **Source:** [LeetCode 2590](https://leetcode.com/problems/design-a-todo-list/) (Premium)

> LeetCode shows this statement to subscribers only, so the problem and solution here were written from knowledge of the problem and are **not checked against the official examples**.

## Problem

Add tasks with a due date and tags, complete them, and list a user's open tasks by due date, optionally by tag.

## Example

```text
operations: ["TodoList", "add_task", "add_task", "get_all_tasks", "get_all_tasks", "add_task", "get_tasks_for_tag", "complete_task", "complete_task", "get_tasks_for_tag"...
arguments:  [[], [1, "Task1", 50, []], [1, "Task2", 100, ["P1"]], [1], [5], [1, "Task3", 30, ["P1"]], [1, "P1"], [5, 1], [1, 2], [1, "P1"], [1]]
results:    [null, 1, 2, ["Task1", "Task2"], [], 3, ["Task3", "Task2"], null, null, ["Task3"], ["Task3", "Task1"]]
```

## Approach

Store tasks by id with their owner; each listing filters that user's open tasks and **sorts by due date**.

## Complexity

- Time: O(n log n) per listing
- Space: O(n)

## Code

[Python](solution.py) · [JavaScript](solution.js) · [Test cases](tests.json)
