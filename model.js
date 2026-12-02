// 3. Add a new task
export function addTask(tasks, title) {
    const newTask = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(task => task.id)) + 1
            : 1,
        title: title,
        status: "todo"
    };
    return [...tasks, newTask];
}
// 4. Complete a task
export function completeTask(tasks, id) {
    return tasks.map(task => task.id === id
        ? { ...task, status: "done" }
        : task);
}
// 5. Filter tasks by status
export function filterByStatus(tasks, status) {
    return tasks.filter(task => task.status === status);
}
// 6. Extra operation: Delete a task
export function deleteTask(tasks, id) {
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
