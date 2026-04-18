USE game_platform_db;

SELECT 
    p.player_id,
    p.username,
    p.total_playtime,
    COUNT(f.friend_1) + COUNT(f2.friend_2) AS friend_count
FROM Player p
LEFT JOIN Friends f ON p.player_id = f.friend_1
LEFT JOIN Friends f2 ON p.player_id = f2.friend_2
GROUP BY p.player_id, p.username, p.total_playtime
HAVING p.total_playtime > 1000
ORDER BY friend_count ASC, p.total_playtime DESC;
