
// 1. Define allowed task statuses
export type TaskStatus = "todo" | "in-progress" | "done";

// 2. Define the Task structure
export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

// 3. Add a new task
export function addTask(tasks: Task[], title: string): Task[] {
  const newTask: Task = {
    id: tasks.length > 0
      ? Math.max(...tasks.map(task => task.id)) + 1
      : 1,
    title: title,
    status: "todo"
  };

  return [...tasks, newTask];
}

// 4. Complete a task
export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map(task =>
    task.id === id
      ? { ...task, status: "done" }
      : task
  );
}

// 5. Filter tasks by status
export function filterByStatus(
  tasks: Task[],
  status: TaskStatus
): Task[] {
  return tasks.filter(task => task.status === status);
}

// 6. Extra operation: Delete a task
export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter(task => task.id !== id);
}

// Type safety tests (uncomment one at a time)

// const wrongTask: Task = {
//   id: 1,
//   title: "Testing"
// };

// const wrongId: Task = {
//   id: "3",
//   title: "Testing",
//   status: "todo"
// };

// const wrongStatus = filterByStatus([], "finished");