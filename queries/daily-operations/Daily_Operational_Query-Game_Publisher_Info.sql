USE game_platform_db;

SELECT 
    g.game_name,
    pub.name AS publisher_name,
    pg.publish_date
FROM Publish_Game pg
JOIN Game g ON pg.game_id = g.game_id
JOIN Publisher pub ON pg.publisher_id = pub.publisher_id
WHERE g.game_id = 3;
