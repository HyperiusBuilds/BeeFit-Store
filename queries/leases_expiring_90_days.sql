SELECT
    lease_id,
    tenant_name,
    floor,
    lease_end_date,
    COALESCE(annual_rent_usd, 0) AS annual_rent_usd,
    DATEDIFF(lease_end_date, CURDATE()) AS days_until_expiry,
    compute_risk_score(
        DATEDIFF(lease_end_date, CURDATE()),
        COALESCE(annual_rent_usd, 0),
        COALESCE(tenure_years, 0)
    ) AS risk_score
FROM leases
WHERE lease_end_date IS NOT NULL
  AND lease_end_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 90 DAY)
ORDER BY days_until_expiry ASC;
