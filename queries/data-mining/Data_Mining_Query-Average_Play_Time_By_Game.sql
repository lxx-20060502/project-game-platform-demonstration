USE game_platform_db;

SELECT 
    g.game_name,
    AVG(lg.play_time) AS avg_play_time
FROM Love_Game lg
JOIN Game g ON lg.game_id = g.game_id
GROUP BY g.game_id, g.game_name
ORDER BY avg_play_time DESC;
