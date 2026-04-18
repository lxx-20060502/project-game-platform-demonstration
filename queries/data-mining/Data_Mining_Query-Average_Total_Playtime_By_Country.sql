USE game_platform_db;

SELECT 
    country,
    AVG(total_playtime) AS avg_total_playtime
FROM Player
GROUP BY country
ORDER BY avg_total_playtime DESC;
