/**
 * New easy questions left out of the seed because the twin check (src/api/lib/qc/twins.ts)
 * found them to be the same question as one already in the same chapter, with new numbers.
 * A paper never holds both, so they would only add dead rows. Kept in the chapter files so
 * they can be reworked into genuinely different questions and removed from this list.
 */
export const DROPPED_TWINS = new Set([
  'c12-3d-ex14', 'c12-3d-ex16', 'c12-aoi-e11', 'c12-aoi-e14', 'c12-aoi-e15', 'c12-aoi-e16', 'c12-aoi-e18', 'c12-aoi-e20',
  'c12-aoi-e21', 'c12-aoi-e24', 'c12-de-e21', 'c12-det-ee02', 'c12-det-ee09', 'c12-det-ez02', 'c12-int-e53', 'c12-lpp-ex05',
  'c12-lpp-ex07', 'c12-lpp-ex09', 'c12-lpp-ez04', 'c12-mat-ee03', 'c12-mat-ee04', 'c12-mat-ee06', 'c12-mat-ee13', 'c12-mat-ez02',
  'c12-prob-ex02', 'c12-prob-ex05', 'c12-prob-ex15', 'c12-rf-ee01', 'c12-rf-ee05', 'c12-rf-ee06', 'c12-rf-ee10', 'c12-tdg-ez01',
]);
