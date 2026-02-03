// Group tasks by priority using Map
// Time Complexity: O(n)
// Space Complexity: O(n)

export function groupByPriority(tasks) {
  const groups = new Map();

  for (const task of tasks) {
    if (!groups.has(task.priority)) {
      groups.set(task.priority, []);
    }
    groups.get(task.priority).push(task);
  }

  return groups;
}
