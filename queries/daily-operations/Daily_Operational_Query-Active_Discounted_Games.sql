USE game_platform_db;

SELECT 
    g.game_id,
    g.game_name,
    d.discount_percent,
    d.start_date,
    d.end_date
FROM Discount d
JOIN Game g ON d.game_id = g.game_id
WHERE d.is_active = TRUE
ORDER BY d.discount_percent DESC;
