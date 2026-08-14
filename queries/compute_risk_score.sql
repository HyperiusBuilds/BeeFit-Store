DELIMITER //

CREATE FUNCTION compute_risk_score(
    p_days_until_expiry INT,
    p_annual_rent_usd   DECIMAL(15,2),
    p_tenure_years       DECIMAL(5,2)
)
RETURNS FLOAT
DETERMINISTIC
BEGIN
    DECLARE score FLOAT DEFAULT 0.0;

    -- Leases expiring within 30 days: +0.7
    IF p_days_until_expiry <= 30 THEN
        SET score = score + 0.7;
    END IF;

    -- High-value leases (annual rent above $500,000): +0.5
    IF p_annual_rent_usd > 500000 THEN
        SET score = score + 0.5;
    END IF;

    -- Short-tenure tenants (below 1 year): +0.4
    IF p_tenure_years < 1.0 THEN
        SET score = score + 0.4;
    END IF;

    -- Clamp to 1.0
    IF score > 1.0 THEN
        SET score = 1.0;
    END IF;

    RETURN score;
END //

DELIMITER ;
