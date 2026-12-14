/** Every Class 12 Mathematics question, chapter by chapter. */
import type { Class12Question } from './types.js';
import { CH01_RF } from './ch01-relations-and-functions.js';
import { CH02_ITF } from './ch02-inverse-trigonometric-functions.js';
import { CH03_MAT } from './ch03-matrices.js';
import { CH04_DET } from './ch04-determinants.js';
import { CH05_CD } from './ch05-continuity-and-differentiability.js';
import { CH06_AOD } from './ch06-application-of-derivatives.js';
import { CH07_INT } from './ch07-integrals.js';
import { CH08_AOI } from './ch08-application-of-integrals.js';
import { CH09_DE } from './ch09-differential-equations.js';
import { CH10_VEC } from './ch10-vector-algebra.js';
import { CH11_3D } from './ch11-three-dimensional-geometry.js';
import { CH12_LPP } from './ch12-linear-programming.js';
import { CH13_PROB } from './ch13-probability.js';

import { CH01_RF_R2 } from './ch01-relations-and-functions-r2.js';
import { CH02_ITF_R2 } from './ch02-inverse-trigonometric-functions-r2.js';
import { CH03_MAT_R2 } from './ch03-matrices-r2.js';
import { CH04_DET_R2 } from './ch04-determinants-r2.js';
import { CH05_CD_R2 } from './ch05-continuity-and-differentiability-r2.js';
import { CH06_AOD_R2 } from './ch06-application-of-derivatives-r2.js';
import { CH07_INT_R2 } from './ch07-integrals-r2.js';
import { CH08_AOI_R2 } from './ch08-application-of-integrals-r2.js';
import { CH09_DE_R2 } from './ch09-differential-equations-r2.js';
import { CH10_VEC_R2 } from './ch10-vector-algebra-r2.js';
import { CH11_3D_R2 } from './ch11-three-dimensional-geometry-r2.js';
import { CH12_LPP_R2 } from './ch12-linear-programming-r2.js';
import { CH13_PROB_R2 } from './ch13-probability-r2.js';

import { CH01_RF_R3 } from './ch01-relations-and-functions-r3.js';
import { CH02_ITF_R3 } from './ch02-inverse-trigonometric-functions-r3.js';
import { CH03_MAT_R3 } from './ch03-matrices-r3.js';
import { CH04_DET_R3 } from './ch04-determinants-r3.js';
import { CH05_CD_R3 } from './ch05-continuity-and-differentiability-r3.js';
import { CH06_AOD_R3 } from './ch06-application-of-derivatives-r3.js';
import { CH07_INT_R3 } from './ch07-integrals-r3.js';
import { CH08_AOI_R3 } from './ch08-application-of-integrals-r3.js';
import { CH09_DE_R3 } from './ch09-differential-equations-r3.js';
import { CH10_VEC_R3 } from './ch10-vector-algebra-r3.js';
import { CH11_3D_R3 } from './ch11-three-dimensional-geometry-r3.js';
import { CH12_LPP_R3 } from './ch12-linear-programming-r3.js';
import { CH13_PROB_R3 } from './ch13-probability-r3.js';

import { CH01_RF_R4 } from './ch01-relations-and-functions-r4.js';
import { CH02_ITF_R4 } from './ch02-inverse-trigonometric-functions-r4.js';
import { CH03_MAT_R4 } from './ch03-matrices-r4.js';
import { CH04_DET_R4 } from './ch04-determinants-r4.js';
import { CH05_CD_R4 } from './ch05-continuity-and-differentiability-r4.js';
import { CH06_AOD_R4 } from './ch06-application-of-derivatives-r4.js';
import { CH07_INT_R4 } from './ch07-integrals-r4.js';
import { CH08_AOI_R4 } from './ch08-application-of-integrals-r4.js';
import { CH09_DE_R4 } from './ch09-differential-equations-r4.js';
import { CH10_VEC_R4 } from './ch10-vector-algebra-r4.js';
import { CH11_3D_R4 } from './ch11-three-dimensional-geometry-r4.js';
import { CH12_LPP_R4 } from './ch12-linear-programming-r4.js';
import { CH13_PROB_R4 } from './ch13-probability-r4.js';

import { DROPPED_TWINS } from './easy/dropped.js';
import { EASY_DRAFTS } from './easy-drafts.js';
import { EASY_CH01 } from './easy/ch01.js';
import { EASY_CH02 } from './easy/ch02.js';
import { EASY_CH03 } from './easy/ch03.js';
import { EASY_CH04 } from './easy/ch04.js';
import { EASY_CH05 } from './easy/ch05.js';
import { EASY_CH06 } from './easy/ch06.js';
import { EASY_CH07 } from './easy/ch07.js';
import { EASY_CH08 } from './easy/ch08.js';
import { EASY_CH09 } from './easy/ch09.js';
import { EASY_CH10 } from './easy/ch10.js';
import { EASY_CH11 } from './easy/ch11.js';
import { EASY_CH12 } from './easy/ch12.js';
import { EASY_CH13 } from './easy/ch13.js';

const ALL_QUESTIONS: Class12Question[] = [
  ...CH01_RF, ...CH02_ITF, ...CH03_MAT, ...CH04_DET, ...CH05_CD, ...CH06_AOD, ...CH07_INT, ...CH08_AOI, ...CH09_DE, ...CH10_VEC, ...CH11_3D, ...CH12_LPP, ...CH13_PROB,
  ...CH01_RF_R2, ...CH02_ITF_R2, ...CH03_MAT_R2, ...CH04_DET_R2, ...CH05_CD_R2, ...CH06_AOD_R2, ...CH07_INT_R2, ...CH08_AOI_R2, ...CH09_DE_R2, ...CH10_VEC_R2, ...CH11_3D_R2, ...CH12_LPP_R2, ...CH13_PROB_R2,
  ...CH01_RF_R3, ...CH02_ITF_R3, ...CH03_MAT_R3, ...CH04_DET_R3, ...CH05_CD_R3, ...CH06_AOD_R3, ...CH07_INT_R3, ...CH08_AOI_R3, ...CH09_DE_R3, ...CH10_VEC_R3, ...CH11_3D_R3, ...CH12_LPP_R3, ...CH13_PROB_R3,
  ...CH01_RF_R4, ...CH02_ITF_R4, ...CH03_MAT_R4, ...CH04_DET_R4, ...CH05_CD_R4, ...CH06_AOD_R4, ...CH07_INT_R4, ...CH08_AOI_R4, ...CH09_DE_R4, ...CH10_VEC_R4, ...CH11_3D_R4, ...CH12_LPP_R4, ...CH13_PROB_R4,
  // Easy questions added to reach the 40% easy share: none is in reviewed.json, so all load as drafts.
  ...EASY_DRAFTS, ...EASY_CH01, ...EASY_CH02, ...EASY_CH03, ...EASY_CH04, ...EASY_CH05, ...EASY_CH06, ...EASY_CH07, ...EASY_CH08, ...EASY_CH09, ...EASY_CH10, ...EASY_CH11, ...EASY_CH12, ...EASY_CH13,
];

export const CLASS12_QUESTIONS: Class12Question[] = ALL_QUESTIONS.filter((q) => !DROPPED_TWINS.has(q.id));
