USE game_platform_db;

SELECT 
    g.game_name,
    a.achievement_name,
    COUNT(u.player_id) AS unlocked_players
FROM Achievement a
JOIN Game g ON a.game_id = g.game_id
LEFT JOIN Unlock_Record u
    ON a.game_id = u.game_id
   AND a.achievement_name = u.achievement_name
GROUP BY g.game_id, g.game_name, a.achievement_name
ORDER BY unlocked_players DESC;
