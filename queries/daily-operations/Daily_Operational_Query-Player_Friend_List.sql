USE game_platform_db;

SELECT 
    p1.username AS current_user,
    p2.player_id AS friend_id,
    p2.username AS friend_name
FROM Friends f
JOIN Player p1 ON f.friend_1 = p1.player_id
JOIN Player p2 ON f.friend_2 = p2.player_id
WHERE p1.player_id = 1

UNION

SELECT 
    p1.username AS current_user,
    p2.player_id AS friend_id,
    p2.username AS friend_name
FROM Friends f
JOIN Player p1 ON f.friend_2 = p1.player_id
JOIN Player p2 ON f.friend_1 = p2.player_id
WHERE p1.player_id = 1;
