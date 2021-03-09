/* Copyright 2021 Google LLC.
SPDX-License-Identifier: Apache-2.0 */

const cohortIdSpan = document.getElementById('cohort-id');

async function getCohortId() {
  const interestCohort = await document.interestCohort();
  cohortIdSpan.textContent = interestCohort.id || 'not supported by this browser';
}

getCohortId();