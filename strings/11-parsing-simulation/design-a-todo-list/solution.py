class TodoList:
    def __init__(self):
        self.tasks: dict[int, dict] = {}
        self.by_user: dict[int, list[int]] = {}

    def add_task(self, user_id: int, task_description: str, due_date: int, tags: list[str]) -> int:
        task_id = len(self.tasks) + 1
        self.tasks[task_id] = {"user": user_id, "text": task_description, "due": due_date,
                               "tags": set(tags), "done": False}
        self.by_user.setdefault(user_id, []).append(task_id)
        return task_id

    def _open(self, user_id: int) -> list[dict]:
        tasks = (self.tasks[i] for i in self.by_user.get(user_id, []))
        return sorted((t for t in tasks if not t["done"]), key=lambda t: t["due"])

    def get_all_tasks(self, user_id: int) -> list[str]:
        return [t["text"] for t in self._open(user_id)]

    def get_tasks_for_tag(self, user_id: int, tag: str) -> list[str]:
        return [t["text"] for t in self._open(user_id) if tag in t["tags"]]

    def complete_task(self, user_id: int, task_id: int) -> None:
        task = self.tasks.get(task_id)
        if task and task["user"] == user_id:
            task["done"] = True
