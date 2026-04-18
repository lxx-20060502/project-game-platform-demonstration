USE game_platform_db;

SELECT 
    p.username,
    g.game_name,
    u.achievement_name,
    u.unlock_date
FROM Unlock_Record u
JOIN Player p ON u.player_id = p.player_id
JOIN Game g ON u.game_id = g.game_id
WHERE p.player_id = 1
ORDER BY u.unlock_date DESC;
