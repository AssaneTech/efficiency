// Detect overlapping tasks using interval scheduling pattern
// Time Complexity: O(n log n)
// Space Complexity: O(n)

import { sortTasksByStart } from "./sortTasks.js";

export function findOverlappingTasks(tasks) {
  const sorted = sortTasksByStart(tasks);
  const overlaps = [];

  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1];
    const curr = sorted[i];

    if (curr.start < prev.end) {
      overlaps.push(`${prev.name} overlaps with ${curr.name}`);
    }
  }

  return overlaps;
}
