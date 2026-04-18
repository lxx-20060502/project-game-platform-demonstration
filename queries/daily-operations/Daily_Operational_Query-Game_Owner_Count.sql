USE game_platform_db;

SELECT 
    g.game_name,
    COUNT(lg.player_id) AS owners_count
FROM Game g
LEFT JOIN Love_Game lg ON g.game_id = lg.game_id
WHERE g.game_id = 3
GROUP BY g.game_id, g.game_name;
