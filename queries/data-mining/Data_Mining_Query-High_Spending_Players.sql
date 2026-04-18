USE game_platform_db;

SELECT 
    p.player_id,
    p.username,
    ROUND(SUM(lg.price), 2) AS total_spent,
    SUM(lg.play_time) AS total_game_play_time
FROM Player p
JOIN Love_Game lg ON p.player_id = lg.player_id
GROUP BY p.player_id, p.username
ORDER BY total_spent DESC;
