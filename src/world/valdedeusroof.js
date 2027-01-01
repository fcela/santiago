// Hipped roof for a long building of four corners: the ridge joins points set in from the middles of the two short ends, `rise` metres above the eaves.
export const lineRoof = (b, P, rise, inset = .09) => {
  const mid = (a, c) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2], a = mid(P[0], P[3]), c = mid(P[1], P[2]), at = t => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t];
  b.roof = { v: [...P.flatMap(p => [...p, 0]), ...at(inset), rise / .44, ...at(1 - inset), rise / .44], p: [[0, 1, 5, 4], [1, 2, 5], [2, 3, 4, 5], [3, 0, 4]] };
};
