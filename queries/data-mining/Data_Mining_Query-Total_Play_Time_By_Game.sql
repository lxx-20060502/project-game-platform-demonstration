USE game_platform_db;

SELECT 
    g.game_name,
    SUM(lg.play_time) AS total_play_time
FROM Love_Game lg
JOIN Game g ON lg.game_id = g.game_id
GROUP BY g.game_id, g.game_name
ORDER BY total_play_time DESC;
