/* Copyright 2020 Google LLC.
SPDX-License-Identifier: Apache-2.0 */

const cohortNameSpan = document.getElementById('cohort-name');

async function getCohortName() {
  await document.interestCohort();
}

const cohortName = document.interestCohort ? getCohortName() : 
  'not implemented by this browser'; 
// cohortName = 'foo';
cohortNameSpan.textContent = cohortName;