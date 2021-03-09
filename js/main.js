/* Copyright 2021 Google LLC.
SPDX-License-Identifier: Apache-2.0 */

const cohortIdSpan = document.getElementById('cohort-id');

async function getCohortId() {
  const interestCohort = await document.interestCohort();
  console.log(interestCohort.id);
  return interestCohort.id;
}

const cohortId = document.interestCohort ? getCohortId().id : 
  'not implemented by this browser'; 

cohortIdSpan.textContent = cohortId;