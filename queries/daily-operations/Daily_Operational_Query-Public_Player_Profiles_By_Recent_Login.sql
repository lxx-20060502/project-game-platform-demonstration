USE game_platform_db;

SELECT 
    player_id,
    username,
    country,
    last_login,
    total_playtime
FROM Player
WHERE profile_visibility = 'public'
ORDER BY last_login DESC;
