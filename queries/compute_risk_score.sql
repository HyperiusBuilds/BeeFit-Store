CREATE OR REPLACE FUNCTION compute_risk_score(
    p_days_until_expiry INT,
    p_annual_rent_usd   NUMERIC(15,2),
    p_tenure_years       NUMERIC(5,2)
)
RETURNS FLOAT
LANGUAGE plpgsql
IMMUTABLE
AS $$
DECLARE
    score FLOAT := 0.0;
BEGIN
    -- Leases expiring within 30 days: +0.7
    IF p_days_until_expiry <= 30 THEN
        score := score + 0.7;
    END IF;

    -- High-value leases (annual rent above $500,000): +0.5
    IF p_annual_rent_usd > 500000 THEN
        score := score + 0.5;
    END IF;

    -- Short-tenure tenants (below 1 year): +0.4
    IF p_tenure_years < 1.0 THEN
        score := score + 0.4;
    END IF;

    -- Clamp to 1.0
    IF score > 1.0 THEN
        score := 1.0;
    END IF;

    RETURN score;
END;
$$;
