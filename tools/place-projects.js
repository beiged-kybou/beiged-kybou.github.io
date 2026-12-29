/**
 * WHAT THIS FILE DOES
 *   Gives each project its address (row, column) in the matrix.
 *   Row = the project's field, in the order of content/fields.js.
 *   Column = the project's `order` inside that field.
 *   The matrix is as wide as its longest row. Places without a project stay empty.
 */
export function placeProjects(fields, projects) {
  const rows = fields.map((field, r) =>
    projects
      .filter((project) => project.field === field.id)
      .sort((a, b) => (a.order ?? 99) - (b.order ?? 99) || a.name.localeCompare(b.name))
      .map((project, c) => ({ ...project, row: r + 1, column: c + 1 })),
  );
  const width = Math.max(1, ...rows.map((row) => row.length));
  return {
    width,
    height: rows.length,
    cells: rows.map((row) => Array.from({ length: width }, (_, c) => row[c] ?? null)),
    projects: rows.flat(),
  };
}
