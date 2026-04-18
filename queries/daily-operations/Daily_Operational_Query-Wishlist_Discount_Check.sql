USE game_platform_db;

SELECT 
    p.username,
    g.game_name,
    w.add_date,
    d.discount_percent,
    d.is_active
FROM Wishlist w
JOIN Player p ON w.player_id = p.player_id
JOIN Game g ON w.game_id = g.game_id
LEFT JOIN Discount d ON g.game_id = d.game_id AND d.is_active = TRUE
WHERE p.player_id = 1;
