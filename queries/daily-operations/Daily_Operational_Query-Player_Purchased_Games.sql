USE game_platform_db;

SELECT 
    p.player_id,
    p.username,
    g.game_id,
    g.game_name,
    lg.price,
    lg.purchase_time,
    lg.play_time
FROM Love_Game lg
JOIN Player p ON lg.player_id = p.player_id
JOIN Game g ON lg.game_id = g.game_id
WHERE p.player_id = 1;
