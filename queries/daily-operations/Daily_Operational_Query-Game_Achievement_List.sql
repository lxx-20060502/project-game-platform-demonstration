USE game_platform_db;

SELECT 
    g.game_name,
    a.achievement_name,
    a.description
FROM Achievement a
JOIN Game g ON a.game_id = g.game_id
WHERE g.game_id = 1;
