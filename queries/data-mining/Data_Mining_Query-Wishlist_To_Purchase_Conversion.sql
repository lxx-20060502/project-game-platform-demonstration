USE game_platform_db;

SELECT 
    g.game_name,
    COUNT(DISTINCT w.player_id) AS wishlist_users,
    COUNT(DISTINCT lg.player_id) AS buyers,
    ROUND(
        COUNT(DISTINCT lg.player_id) / COUNT(DISTINCT w.player_id) * 100,
        2
    ) AS wishlist_to_buy_rate
FROM Wishlist w
JOIN Game g ON w.game_id = g.game_id
LEFT JOIN Love_Game lg 
    ON w.player_id = lg.player_id 
   AND w.game_id = lg.game_id
GROUP BY g.game_id, g.game_name
HAVING COUNT(DISTINCT w.player_id) > 0
ORDER BY wishlist_to_buy_rate DESC;
