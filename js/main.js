/* Copyright 2021 Google LLC.
SPDX-License-Identifier: Apache-2.0 */

const cohortIdSpan = document.getElementById('cohort-id');

async function getCohortId() {
  if (document.interestCohort) {
    const interestCohort = await document.interestCohort();
    cohortIdSpan.textContent = interestCohort.id;
  } else {
     cohortIdSpan.textContent = 'not supported by this browser';
  }
}

getCohortId();