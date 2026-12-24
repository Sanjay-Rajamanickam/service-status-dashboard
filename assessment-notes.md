# Assessment notes

## Browser test results
| Check | Expected | Actual | Result |
|---|---|---|---|
| v1: Degraded | Only Payments API | Only Payments API shown | Pass |
| v2: Degraded | No services match this status. | Empty message shown | Pass |
| v2: Operational | Employee Portal and Payments API | Both shown | Pass |
| v2: Outage, then All statuses | Notification Service, then all three | As expected | Pass |
| No service, spaces as summary | Service and summary errors | Both errors shown | Pass |
| Payments API, valid summary | Demo report accepted for Payments API | Message shown | Pass |

## Failed check and fix
- Failed step: validate > Validate site: "Form incident-form missing"
- Root cause: the form ID was renamed to incident-preview for the blocked run.
- Fix: restored id="incident-form" and pushed. Run 3 passed.

## Rollback
To roll back a deployed release, I revert the faulty commit on main with git revert and push. GitHub Actions redeploys the previous content, and I verify it at the live URL.

## AI-generated behaviour I checked
I checked that the AI-generated validation trims the summary before counting characters. A spaces-only summary was rejected.
