SELECT
    lease_id,
    tenant_name,
    floor,
    lease_end_date,
    COALESCE(annual_rent_usd, 0) AS annual_rent_usd,
    (lease_end_date - CURRENT_DATE) AS days_until_expiry,
    compute_risk_score(
        (lease_end_date - CURRENT_DATE),
        COALESCE(annual_rent_usd, 0),
        COALESCE(tenure_years, 0)
    ) AS risk_score
FROM leases
WHERE lease_end_date IS NOT NULL
  AND lease_end_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '90 days'
ORDER BY days_until_expiry ASC;
