USE game_platform_db;

SELECT 
    pub.publisher_id,
    pub.name AS publisher_name,
    COUNT(pg.game_id) AS total_games_published
FROM Publisher pub
LEFT JOIN Publish_Game pg ON pub.publisher_id = pg.publisher_id
GROUP BY pub.publisher_id, pub.name
ORDER BY total_games_published DESC;
