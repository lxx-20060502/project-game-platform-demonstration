USE game_platform_db;

SELECT 
    p.username,
    g.game_name,
    w.add_date
FROM Wishlist w
JOIN Player p ON w.player_id = p.player_id
JOIN Game g ON w.game_id = g.game_id
WHERE p.player_id = 1
ORDER BY w.add_date DESC;
