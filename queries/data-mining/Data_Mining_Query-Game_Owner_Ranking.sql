USE game_platform_db;

SELECT 
    g.game_id,
    g.game_name,
    COUNT(lg.player_id) AS owner_count
FROM Game g
LEFT JOIN Love_Game lg ON g.game_id = lg.game_id
GROUP BY g.game_id, g.game_name
ORDER BY owner_count DESC;
