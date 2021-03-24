/* Copyright 2021 Google LLC.
SPDX-License-Identifier: Apache-2.0 */

const cohortIdSpan = document.getElementById('cohort-id');
const cohortVersionSpan = document.getElementById('cohort-version');

let numTries = 0;

async function getCohortId() {
  try {
    if (document.interestCohort) {
      const interestCohort = await document.interestCohort();
      console.log('document.interestCohort():', interestCohort);
      cohortIdSpan.textContent = interestCohort.id + ".";
      cohortVersionSpan.textContent = interestCohort.version + ".";
    } else {
       cohortIdSpan.textContent = cohortVersionSpan.textContent = 
         'not supported by this browser';
    }
    clearInterval(intervalID);
  } catch(error) {
    ++numTries;
    if (numTries > 50) {
      cohortIdSpan.textContent = cohortVersionSpan.textContent = 'not available.';
      console.log(error);
    }
  }
}

const intervalID = setInterval(getCohortId, 100);