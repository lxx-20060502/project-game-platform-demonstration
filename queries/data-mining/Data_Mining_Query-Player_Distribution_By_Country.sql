USE game_platform_db;

SELECT 
    country,
    COUNT(*) AS player_count
FROM Player
GROUP BY country
ORDER BY player_count DESC;
