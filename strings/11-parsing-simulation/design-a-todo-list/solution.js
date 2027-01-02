class TodoList {
  constructor() {
    this.tasks = [];
  }

  addTask(userId, taskDescription, dueDate, tags) {
    this.tasks.push({ user: userId, text: taskDescription, due: dueDate, tags: new Set(tags), done: false });
    return this.tasks.length;
  }

  open(userId) {
    return this.tasks.filter((t) => t.user === userId && !t.done).sort((a, b) => a.due - b.due);
  }

  getAllTasks(userId) {
    return this.open(userId).map((t) => t.text);
  }

  getTasksForTag(userId, tag) {
    return this.open(userId).filter((t) => t.tags.has(tag)).map((t) => t.text);
  }

  completeTask(userId, taskId) {
    const task = this.tasks[taskId - 1];
    if (task && task.user === userId) task.done = true;
  }
}

module.exports = { TodoList };
