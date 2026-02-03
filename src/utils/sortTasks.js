// Sort tasks by start time
// Time Complexity: O(n log n)
// Space Complexity: O(n)

export function sortTasksByStart(tasks) {
  return tasks.slice().sort((a, b) => a.start - b.start);
}
