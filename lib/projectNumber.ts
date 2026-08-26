// ======================================================
// PROJECT NUMBER
//
// LOGIC - JANGAN DIUBAH
//
// Mengubah index array:
//
// 0 → 01
// 1 → 02
// 2 → 03
// 9 → 10
//
// Jadi nomor project tidak perlu ditulis manual
// di data/projects.ts.
// ======================================================

export function getProjectNumber(
  index: number
) {
  return String(index + 1).padStart(
    2,
    "0"
  );
}