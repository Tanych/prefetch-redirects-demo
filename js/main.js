/* Copyright 2021 Google LLC.
SPDX-License-Identifier: Apache-2.0 */

const cohortIdSpan = document.getElementById('cohort-id');
const cohortVersionSpan = document.getElementById('cohort-version');
const startTime = window.performance.now();

let numTries = 0;

async function getCohortId() {
  try {
    if (document.interestCohort) {
      const interestCohort = await document.interestCohort();
      console.log('document.interestCohort():', interestCohort);
      cohortIdSpan.textContent = interestCohort.id + ".";
      cohortVersion.textContent = interestCohort.version + ".";
      completionTimeSpan.textContent = `Completed in ${elapsed} seconds`;
    } else {
       cohortIdSpan.textContent = cohortVersionSpan.textContent = 
         'not supported by this browser';
    }
    clearInterval(intervalID);
  } catch(error) {
    console.log(error);
    ++numTries;
    if (numTries > 50) {
      cohortIdSpan.textContent = cohortVersionSpan.textContent = 'not available.';
      clearInterval(intervalID);
    }
  } finally {
      const elapsed = Math.round(window.performance.now() - startTime) / 1000;
  }
}

const intervalID = setInterval(getCohortId, 100);