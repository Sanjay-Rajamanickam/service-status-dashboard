# Assessment Notes
 
## Links
- Repository: https://github.com/Sanjay-Rajamanickam/Service-status-dashboard
- Live site: https://Sanjay-Rajamanickam.github.io/Service-status-dashboard/
- Run 1 (baseline, passed): <paste link>
- Run 2 (blocked, failed): <paste link>
- Run 3 (v2, passed): <paste link>
- After Run 2 the live site still showed Release v1 (screenshot taken).
 
## Browser test results (v2)
1. Degraded filter: <result>
2. Operational filter: <result>
3. Outage then All statuses: <result>
4. No service and spaces as summary: <result>
5. Payments API with "Payment dashboard failed to load.": <result>
 
## Failed check and fix
- Failed check: form ID check in the validate job (Run 2).
- Root cause: I renamed the form ID from incident-form to incident-preview, so the validation could not find id="incident-form".
- Fix: restored the ID to incident-form and pushed again (Run 3), and validation and deployment passed.
 
## Rollback explanation
To roll back a bad release that is already deployed, revert the faulty commit on main with git revert and push it. GitHub Actions then validates and redeploys the restored content, and I verify the previous version at the live URL.
 
## AI-generated behavior checked
<one real example>
