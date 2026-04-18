window.SUPPORTED_OPERATION_QUERIES = [
  {
    "filename": "Daily_Operational_Query-Active_Discounted_Games.sql",
    "label": "Active Discounted Games",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_id,\n    g.game_name,\n    d.discount_percent,\n    d.start_date,\n    d.end_date\nFROM Discount d\nJOIN Game g ON d.game_id = g.game_id\nWHERE d.is_active = TRUE\nORDER BY d.discount_percent DESC;",
    "normalized": "select g.game_id, g.game_name, d.discount_percent, d.start_date, d.end_date from discount d join game g on d.game_id = g.game_id where d.is_active = true order by d.discount_percent desc",
    "columns": [
      "game_id",
      "game_name",
      "discount_percent",
      "start_date",
      "end_date"
    ],
    "rows": [
      [
        6,
        "The Witcher 3: Wild Hunt",
        60.0,
        "2024-03-20 00:00:00",
        "2024-04-10 23:59:59"
      ],
      [
        11,
        "FIFA 23",
        60.0,
        "2024-04-10 00:00:00",
        "2024-04-25 23:59:59"
      ],
      [
        4,
        "Red Dead Redemption 2",
        40.0,
        "2024-04-01 00:00:00",
        "2024-04-15 23:59:59"
      ],
      [
        13,
        "Hades",
        40.0,
        "2024-03-25 00:00:00",
        "2024-04-08 23:59:59"
      ],
      [
        12,
        "Minecraft",
        30.0,
        "2024-04-01 00:00:00",
        "2024-04-30 23:59:59"
      ],
      [
        14,
        "Elden Ring",
        25.0,
        "2024-04-05 00:00:00",
        "2024-04-20 23:59:59"
      ]
    ],
    "rowCount": 6
  },
  {
    "filename": "Daily_Operational_Query-Game_Achievement_List.sql",
    "label": "Game Achievement List",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    a.achievement_name,\n    a.description\nFROM Achievement a\nJOIN Game g ON a.game_id = g.game_id\nWHERE g.game_id = 1;",
    "normalized": "select g.game_name, a.achievement_name, a.description from achievement a join game g on a.game_id = g.game_id where g.game_id = 1",
    "columns": [
      "game_name",
      "achievement_name",
      "description"
    ],
    "rows": [
      [
        "Counter-Strike 2",
        "Ace",
        "Kill all 5 enemies in one round"
      ],
      [
        "Counter-Strike 2",
        "First Kill",
        "Get your first kill in CS2"
      ]
    ],
    "rowCount": 2
  },
  {
    "filename": "Daily_Operational_Query-Game_Owner_Count.sql",
    "label": "Game Owner Count",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    COUNT(lg.player_id) AS owners_count\nFROM Game g\nLEFT JOIN Love_Game lg ON g.game_id = lg.game_id\nWHERE g.game_id = 3\nGROUP BY g.game_id, g.game_name;",
    "normalized": "select g.game_name, count(lg.player_id) as owners_count from game g left join love_game lg on g.game_id = lg.game_id where g.game_id = 3 group by g.game_id, g.game_name",
    "columns": [
      "game_name",
      "owners_count"
    ],
    "rows": [
      [
        "Grand Theft Auto V",
        3
      ]
    ],
    "rowCount": 1
  },
  {
    "filename": "Daily_Operational_Query-Game_Publisher_Info.sql",
    "label": "Game Publisher Info",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    pub.name AS publisher_name,\n    pg.publish_date\nFROM Publish_Game pg\nJOIN Game g ON pg.game_id = g.game_id\nJOIN Publisher pub ON pg.publisher_id = pub.publisher_id\nWHERE g.game_id = 3;",
    "normalized": "select g.game_name, pub.name as publisher_name, pg.publish_date from publish_game pg join game g on pg.game_id = g.game_id join publisher pub on pg.publisher_id = pub.publisher_id where g.game_id = 3",
    "columns": [
      "game_name",
      "publisher_name",
      "publish_date"
    ],
    "rows": [
      [
        "Grand Theft Auto V",
        "Rockstar Games",
        "2015-04-14 00:00:00"
      ]
    ],
    "rowCount": 1
  },
  {
    "filename": "Daily_Operational_Query-Player_Friend_List.sql",
    "label": "Player Friend List",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p1.username AS current_user,\n    p2.player_id AS friend_id,\n    p2.username AS friend_name\nFROM Friends f\nJOIN Player p1 ON f.friend_1 = p1.player_id\nJOIN Player p2 ON f.friend_2 = p2.player_id\nWHERE p1.player_id = 1\n\nUNION\n\nSELECT \n    p1.username AS current_user,\n    p2.player_id AS friend_id,\n    p2.username AS friend_name\nFROM Friends f\nJOIN Player p1 ON f.friend_2 = p1.player_id\nJOIN Player p2 ON f.friend_1 = p2.player_id\nWHERE p1.player_id = 1;",
    "normalized": "select p1.username as current_user, p2.player_id as friend_id, p2.username as friend_name from friends f join player p1 on f.friend_1 = p1.player_id join player p2 on f.friend_2 = p2.player_id where p1.player_id = 1 union select p1.username as current_user, p2.player_id as friend_id, p2.username as friend_name from friends f join player p1 on f.friend_2 = p1.player_id join player p2 on f.friend_1 = p2.player_id where p1.player_id = 1",
    "columns": [
      "current_user",
      "friend_id",
      "friend_name"
    ],
    "rows": [
      [
        "gamer123",
        2,
        "stealth_ninja"
      ],
      [
        "gamer123",
        4,
        "fps_pro"
      ],
      [
        "gamer123",
        6,
        "achievement_hunter"
      ],
      [
        "gamer123",
        12,
        "speedrunner"
      ]
    ],
    "rowCount": 4
  },
  {
    "filename": "Daily_Operational_Query-Player_Purchased_Games.sql",
    "label": "Player Purchased Games",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p.player_id,\n    p.username,\n    g.game_id,\n    g.game_name,\n    lg.price,\n    lg.purchase_time,\n    lg.play_time\nFROM Love_Game lg\nJOIN Player p ON lg.player_id = p.player_id\nJOIN Game g ON lg.game_id = g.game_id\nWHERE p.player_id = 1;",
    "normalized": "select p.player_id, p.username, g.game_id, g.game_name, lg.price, lg.purchase_time, lg.play_time from love_game lg join player p on lg.player_id = p.player_id join game g on lg.game_id = g.game_id where p.player_id = 1",
    "columns": [
      "player_id",
      "username",
      "game_id",
      "game_name",
      "price",
      "purchase_time",
      "play_time"
    ],
    "rows": [
      [
        1,
        "gamer123",
        1,
        "Counter-Strike 2",
        0.0,
        "2023-10-01 10:00:00",
        450
      ],
      [
        1,
        "gamer123",
        3,
        "Grand Theft Auto V",
        29.99,
        "2023-01-15 14:30:00",
        320
      ],
      [
        1,
        "gamer123",
        4,
        "Red Dead Redemption 2",
        59.99,
        "2023-06-20 19:00:00",
        180
      ]
    ],
    "rowCount": 3
  },
  {
    "filename": "Daily_Operational_Query-Player_Unlocked_Achievements.sql",
    "label": "Player Unlocked Achievements",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p.username,\n    g.game_name,\n    u.achievement_name,\n    u.unlock_date\nFROM Unlock_Record u\nJOIN Player p ON u.player_id = p.player_id\nJOIN Game g ON u.game_id = g.game_id\nWHERE p.player_id = 1\nORDER BY u.unlock_date DESC;",
    "normalized": "select p.username, g.game_name, u.achievement_name, u.unlock_date from unlock_record u join player p on u.player_id = p.player_id join game g on u.game_id = g.game_id where p.player_id = 1 order by u.unlock_date desc",
    "columns": [
      "username",
      "game_name",
      "achievement_name",
      "unlock_date"
    ],
    "rows": [
      [
        "gamer123",
        "Counter-Strike 2",
        "Ace",
        "2023-12-10 20:15:00"
      ],
      [
        "gamer123",
        "Counter-Strike 2",
        "First Kill",
        "2023-10-05 14:30:00"
      ],
      [
        "gamer123",
        "Grand Theft Auto V",
        "Welcome to Los Santos",
        "2023-01-15 15:00:00"
      ]
    ],
    "rowCount": 3
  },
  {
    "filename": "Daily_Operational_Query-Player_Wishlist.sql",
    "label": "Player Wishlist",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p.username,\n    g.game_name,\n    w.add_date\nFROM Wishlist w\nJOIN Player p ON w.player_id = p.player_id\nJOIN Game g ON w.game_id = g.game_id\nWHERE p.player_id = 1\nORDER BY w.add_date DESC;",
    "normalized": "select p.username, g.game_name, w.add_date from wishlist w join player p on w.player_id = p.player_id join game g on w.game_id = g.game_id where p.player_id = 1 order by w.add_date desc",
    "columns": [
      "username",
      "game_name",
      "add_date"
    ],
    "rows": [
      [
        "gamer123",
        "The Witcher 3: Wild Hunt",
        "2024-02-15 14:00:00"
      ],
      [
        "gamer123",
        "Cyberpunk 2077",
        "2024-02-01 10:00:00"
      ]
    ],
    "rowCount": 2
  },
  {
    "filename": "Daily_Operational_Query-Public_Player_Profiles_By_Recent_Login.sql",
    "label": "Public Player Profiles By Recent Login",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    player_id,\n    username,\n    country,\n    last_login,\n    total_playtime\nFROM Player\nWHERE profile_visibility = 'public'\nORDER BY last_login DESC;",
    "normalized": "select player_id, username, country, last_login, total_playtime from player where profile_visibility = 'public' order by last_login desc",
    "columns": [
      "player_id",
      "username",
      "country",
      "last_login",
      "total_playtime"
    ],
    "rows": [
      [
        3,
        "rpg_lover",
        "Poland",
        "2024-04-10 22:00:00",
        2100
      ],
      [
        1,
        "gamer123",
        "USA",
        "2024-04-10 20:30:00",
        1250
      ],
      [
        6,
        "achievement_hunter",
        "Germany",
        "2024-04-10 19:00:00",
        1780
      ],
      [
        14,
        "esports_pro",
        "South Korea",
        "2024-04-10 18:00:00",
        4100
      ],
      [
        17,
        "streamer_girl",
        "USA",
        "2024-04-10 15:00:00",
        980
      ],
      [
        19,
        "f2p_player",
        "India",
        "2024-04-10 13:00:00",
        180
      ],
      [
        11,
        "strategy_nerd",
        "Germany",
        "2024-04-10 09:00:00",
        1200
      ],
      [
        9,
        "jrpg_master",
        "Japan",
        "2024-04-09 21:30:00",
        670
      ],
      [
        12,
        "speedrunner",
        "USA",
        "2024-04-09 16:00:00",
        2900
      ],
      [
        5,
        "casual_player",
        "France",
        "2024-04-09 12:30:00",
        320
      ],
      [
        7,
        "minecraft_fan",
        "UK",
        "2024-04-07 23:00:00",
        560
      ],
      [
        15,
        "retro_gamer",
        "Italy",
        "2024-04-07 20:00:00",
        150
      ]
    ],
    "rowCount": 12
  },
  {
    "filename": "Daily_Operational_Query-Wishlist_Discount_Check.sql",
    "label": "Wishlist Discount Check",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p.username,\n    g.game_name,\n    w.add_date,\n    d.discount_percent,\n    d.is_active\nFROM Wishlist w\nJOIN Player p ON w.player_id = p.player_id\nJOIN Game g ON w.game_id = g.game_id\nLEFT JOIN Discount d ON g.game_id = d.game_id AND d.is_active = TRUE\nWHERE p.player_id = 1;",
    "normalized": "select p.username, g.game_name, w.add_date, d.discount_percent, d.is_active from wishlist w join player p on w.player_id = p.player_id join game g on w.game_id = g.game_id left join discount d on g.game_id = d.game_id and d.is_active = true where p.player_id = 1",
    "columns": [
      "username",
      "game_name",
      "add_date",
      "discount_percent",
      "is_active"
    ],
    "rows": [
      [
        "gamer123",
        "Cyberpunk 2077",
        "2024-02-01 10:00:00",
        null,
        null
      ],
      [
        "gamer123",
        "The Witcher 3: Wild Hunt",
        "2024-02-15 14:00:00",
        60.0,
        1
      ]
    ],
    "rowCount": 2
  }
];


window.SUPPORTED_DATA_MINING_QUERIES = [
  {
    "filename": "Data_Mining_Query-Achievement_Unlock_Popularity.sql",
    "label": "Achievement Unlock Popularity",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    a.achievement_name,\n    COUNT(u.player_id) AS unlocked_players\nFROM Achievement a\nJOIN Game g ON a.game_id = g.game_id\nLEFT JOIN Unlock_Record u\n    ON a.game_id = u.game_id\n   AND a.achievement_name = u.achievement_name\nGROUP BY g.game_id, g.game_name, a.achievement_name\nORDER BY unlocked_players DESC;",
    "normalized": "select g.game_name, a.achievement_name, count(u.player_id) as unlocked_players from achievement a join game g on a.game_id = g.game_id left join unlock_record u on a.game_id = u.game_id and a.achievement_name = u.achievement_name group by g.game_id, g.game_name, a.achievement_name order by unlocked_players desc",
    "columns": [
      "game_name",
      "achievement_name",
      "unlocked_players"
    ],
    "rows": [
      [
        "Grand Theft Auto V",
        "Welcome to Los Santos",
        3
      ],
      [
        "Counter-Strike 2",
        "Ace",
        2
      ],
      [
        "Counter-Strike 2",
        "First Kill",
        2
      ],
      [
        "Grand Theft Auto V",
        "Criminal Mastermind",
        2
      ],
      [
        "Cyberpunk 2077",
        "The Fool",
        2
      ],
      [
        "The Witcher 3: Wild Hunt",
        "Geralt: The Professional",
        2
      ],
      [
        "The Witcher 3: Wild Hunt",
        "Lilac and Gooseberries",
        2
      ],
      [
        "The Legend of Zelda: Breath of the Wild",
        "First Shrine",
        2
      ],
      [
        "Minecraft",
        "Getting Wood",
        2
      ],
      [
        "Hades",
        "Escape Tartarus",
        2
      ],
      [
        "Dota 2",
        "First Blood",
        1
      ],
      [
        "Red Dead Redemption 2",
        "First Ride",
        1
      ],
      [
        "The Legend of Zelda: Breath of the Wild",
        "Hyrule Champion",
        1
      ],
      [
        "Overwatch 2",
        "First Kill",
        1
      ],
      [
        "World of Warcraft",
        "First Blood",
        1
      ],
      [
        "Minecraft",
        "The End",
        1
      ],
      [
        "Elden Ring",
        "Elden Lord",
        1
      ],
      [
        "Elden Ring",
        "Margit Slain",
        1
      ],
      [
        "Stardew Valley",
        "Getting Wood",
        1
      ],
      [
        "Dota 2",
        "Mega Kill",
        0
      ],
      [
        "Red Dead Redemption 2",
        "Legend of the West",
        0
      ],
      [
        "Cyberpunk 2077",
        "The World",
        0
      ],
      [
        "Hades",
        "God of Blood",
        0
      ]
    ],
    "rowCount": 23
  },
  {
    "filename": "Data_Mining_Query-Average_Play_Time_By_Game.sql",
    "label": "Average Play Time By Game",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    AVG(lg.play_time) AS avg_play_time\nFROM Love_Game lg\nJOIN Game g ON lg.game_id = g.game_id\nGROUP BY g.game_id, g.game_name\nORDER BY avg_play_time DESC;",
    "normalized": "select g.game_name, avg(lg.play_time) as avg_play_time from love_game lg join game g on lg.game_id = g.game_id group by g.game_id, g.game_name order by avg_play_time desc",
    "columns": [
      "game_name",
      "avg_play_time"
    ],
    "rows": [
      [
        "World of Warcraft",
        890.0
      ],
      [
        "Grand Theft Auto V",
        833.3333333333334
      ],
      [
        "Counter-Strike 2",
        825.0
      ],
      [
        "The Witcher 3: Wild Hunt",
        725.0
      ],
      [
        "Minecraft",
        490.0
      ],
      [
        "Dota 2",
        475.0
      ],
      [
        "Red Dead Redemption 2",
        400.0
      ],
      [
        "Cyberpunk 2077",
        380.0
      ],
      [
        "The Legend of Zelda: Breath of the Wild",
        380.0
      ],
      [
        "Overwatch 2",
        380.0
      ],
      [
        "Elden Ring",
        320.0
      ],
      [
        "Stardew Valley",
        120.0
      ],
      [
        "Hades",
        115.0
      ]
    ],
    "rowCount": 13
  },
  {
    "filename": "Data_Mining_Query-Average_Total_Playtime_By_Country.sql",
    "label": "Average Total Playtime By Country",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    country,\n    AVG(total_playtime) AS avg_total_playtime\nFROM Player\nGROUP BY country\nORDER BY avg_total_playtime DESC;",
    "normalized": "select country, avg(total_playtime) as avg_total_playtime from player group by country order by avg_total_playtime desc",
    "columns": [
      "country",
      "avg_total_playtime"
    ],
    "rows": [
      [
        "South Korea",
        4100.0
      ],
      [
        "USA",
        2132.5
      ],
      [
        "Poland",
        2100.0
      ],
      [
        "China",
        1550.0
      ],
      [
        "Germany",
        1490.0
      ],
      [
        "France",
        1310.0
      ],
      [
        "Canada",
        950.0
      ],
      [
        "Russia",
        830.0
      ],
      [
        "Japan",
        780.0
      ],
      [
        "UK",
        560.0
      ],
      [
        "Australia",
        540.0
      ],
      [
        "Brazil",
        210.0
      ],
      [
        "India",
        180.0
      ],
      [
        "Italy",
        150.0
      ]
    ],
    "rowCount": 14
  },
  {
    "filename": "Data_Mining_Query-Game_Owner_Ranking.sql",
    "label": "Game Owner Ranking",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_id,\n    g.game_name,\n    COUNT(lg.player_id) AS owner_count\nFROM Game g\nLEFT JOIN Love_Game lg ON g.game_id = lg.game_id\nGROUP BY g.game_id, g.game_name\nORDER BY owner_count DESC;",
    "normalized": "select g.game_id, g.game_name, count(lg.player_id) as owner_count from game g left join love_game lg on g.game_id = lg.game_id group by g.game_id, g.game_name order by owner_count desc",
    "columns": [
      "game_id",
      "game_name",
      "owner_count"
    ],
    "rows": [
      [
        3,
        "Grand Theft Auto V",
        3
      ],
      [
        12,
        "Minecraft",
        3
      ],
      [
        1,
        "Counter-Strike 2",
        2
      ],
      [
        2,
        "Dota 2",
        2
      ],
      [
        4,
        "Red Dead Redemption 2",
        2
      ],
      [
        5,
        "Cyberpunk 2077",
        2
      ],
      [
        6,
        "The Witcher 3: Wild Hunt",
        2
      ],
      [
        7,
        "The Legend of Zelda: Breath of the Wild",
        2
      ],
      [
        9,
        "Overwatch 2",
        2
      ],
      [
        13,
        "Hades",
        2
      ],
      [
        10,
        "World of Warcraft",
        1
      ],
      [
        14,
        "Elden Ring",
        1
      ],
      [
        15,
        "Stardew Valley",
        1
      ],
      [
        8,
        "Assassin's Creed Valhalla",
        0
      ],
      [
        11,
        "FIFA 23",
        0
      ]
    ],
    "rowCount": 15
  },
  {
    "filename": "Data_Mining_Query-High_Activity_Low_Social_Players.sql",
    "label": "High Activity Low Social Players",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p.player_id,\n    p.username,\n    p.total_playtime,\n    COUNT(f.friend_1) + COUNT(f2.friend_2) AS friend_count\nFROM Player p\nLEFT JOIN Friends f ON p.player_id = f.friend_1\nLEFT JOIN Friends f2 ON p.player_id = f2.friend_2\nGROUP BY p.player_id, p.username, p.total_playtime\nHAVING p.total_playtime > 1000\nORDER BY friend_count ASC, p.total_playtime DESC;",
    "normalized": "select p.player_id, p.username, p.total_playtime, count(f.friend_1) + count(f2.friend_2) as friend_count from player p left join friends f on p.player_id = f.friend_1 left join friends f2 on p.player_id = f2.friend_2 group by p.player_id, p.username, p.total_playtime having p.total_playtime > 1000 order by friend_count asc, p.total_playtime desc",
    "columns": [
      "player_id",
      "username",
      "total_playtime",
      "friend_count"
    ],
    "rows": [
      [
        20,
        "whale_spender",
        1550,
        1
      ],
      [
        11,
        "strategy_nerd",
        1200,
        1
      ],
      [
        14,
        "esports_pro",
        4100,
        2
      ],
      [
        16,
        "completionist",
        2300,
        2
      ],
      [
        12,
        "speedrunner",
        2900,
        3
      ],
      [
        1,
        "gamer123",
        1250,
        4
      ],
      [
        3,
        "rpg_lover",
        2100,
        6
      ],
      [
        4,
        "fps_pro",
        3400,
        8
      ],
      [
        6,
        "achievement_hunter",
        1780,
        8
      ]
    ],
    "rowCount": 9
  },
  {
    "filename": "Data_Mining_Query-High_Spending_Players.sql",
    "label": "High Spending Players",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    p.player_id,\n    p.username,\n    ROUND(SUM(lg.price), 2) AS total_spent,\n    SUM(lg.play_time) AS total_game_play_time\nFROM Player p\nJOIN Love_Game lg ON p.player_id = lg.player_id\nGROUP BY p.player_id, p.username\nORDER BY total_spent DESC;",
    "normalized": "select p.player_id, p.username, round(sum(lg.price), 2) as total_spent, sum(lg.play_time) as total_game_play_time from player p join love_game lg on p.player_id = lg.player_id group by p.player_id, p.username order by total_spent desc",
    "columns": [
      "player_id",
      "username",
      "total_spent",
      "total_game_play_time"
    ],
    "rows": [
      [
        3,
        "rpg_lover",
        169.97,
        1750
      ],
      [
        6,
        "achievement_hunter",
        129.97,
        1380
      ],
      [
        1,
        "gamer123",
        89.98,
        950
      ],
      [
        12,
        "speedrunner",
        89.98,
        2120
      ],
      [
        9,
        "jrpg_master",
        59.99,
        420
      ],
      [
        2,
        "stealth_ninja",
        59.99,
        890
      ],
      [
        5,
        "casual_player",
        39.98,
        200
      ],
      [
        4,
        "fps_pro",
        29.99,
        2220
      ],
      [
        7,
        "minecraft_fan",
        29.99,
        560
      ],
      [
        13,
        "modder123",
        29.99,
        430
      ],
      [
        10,
        "indie_gamer",
        24.99,
        150
      ],
      [
        11,
        "strategy_nerd",
        14.99,
        890
      ],
      [
        8,
        "valorant_king",
        0.0,
        700
      ]
    ],
    "rowCount": 13
  },
  {
    "filename": "Data_Mining_Query-Player_Distribution_By_Country.sql",
    "label": "Player Distribution By Country",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    country,\n    COUNT(*) AS player_count\nFROM Player\nGROUP BY country\nORDER BY player_count DESC;",
    "normalized": "select country, count(*) as player_count from player group by country order by player_count desc",
    "columns": [
      "country",
      "player_count"
    ],
    "rows": [
      [
        "USA",
        4
      ],
      [
        "Japan",
        2
      ],
      [
        "Germany",
        2
      ],
      [
        "France",
        2
      ],
      [
        "UK",
        1
      ],
      [
        "South Korea",
        1
      ],
      [
        "Russia",
        1
      ],
      [
        "Poland",
        1
      ],
      [
        "Italy",
        1
      ],
      [
        "India",
        1
      ],
      [
        "China",
        1
      ],
      [
        "Canada",
        1
      ],
      [
        "Brazil",
        1
      ],
      [
        "Australia",
        1
      ]
    ],
    "rowCount": 14
  },
  {
    "filename": "Data_Mining_Query-Publisher_Game_Count.sql",
    "label": "Publisher Game Count",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    pub.publisher_id,\n    pub.name AS publisher_name,\n    COUNT(pg.game_id) AS total_games_published\nFROM Publisher pub\nLEFT JOIN Publish_Game pg ON pub.publisher_id = pg.publisher_id\nGROUP BY pub.publisher_id, pub.name\nORDER BY total_games_published DESC;",
    "normalized": "select pub.publisher_id, pub.name as publisher_name, count(pg.game_id) as total_games_published from publisher pub left join publish_game pg on pub.publisher_id = pg.publisher_id group by pub.publisher_id, pub.name order by total_games_published desc",
    "columns": [
      "publisher_id",
      "publisher_name",
      "total_games_published"
    ],
    "rows": [
      [
        3,
        "CD Projekt Red",
        3
      ],
      [
        6,
        "Blizzard Entertainment",
        3
      ],
      [
        1,
        "Valve",
        2
      ],
      [
        2,
        "Rockstar Games",
        2
      ],
      [
        5,
        "Ubisoft",
        2
      ],
      [
        4,
        "Nintendo",
        1
      ],
      [
        7,
        "Electronic Arts",
        1
      ],
      [
        8,
        "Mojang Studios",
        1
      ]
    ],
    "rowCount": 8
  },
  {
    "filename": "Data_Mining_Query-Total_Play_Time_By_Game.sql",
    "label": "Total Play Time By Game",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    SUM(lg.play_time) AS total_play_time\nFROM Love_Game lg\nJOIN Game g ON lg.game_id = g.game_id\nGROUP BY g.game_id, g.game_name\nORDER BY total_play_time DESC;",
    "normalized": "select g.game_name, sum(lg.play_time) as total_play_time from love_game lg join game g on lg.game_id = g.game_id group by g.game_id, g.game_name order by total_play_time desc",
    "columns": [
      "game_name",
      "total_play_time"
    ],
    "rows": [
      [
        "Grand Theft Auto V",
        2500
      ],
      [
        "Counter-Strike 2",
        1650
      ],
      [
        "Minecraft",
        1470
      ],
      [
        "The Witcher 3: Wild Hunt",
        1450
      ],
      [
        "Dota 2",
        950
      ],
      [
        "World of Warcraft",
        890
      ],
      [
        "Red Dead Redemption 2",
        800
      ],
      [
        "Cyberpunk 2077",
        760
      ],
      [
        "The Legend of Zelda: Breath of the Wild",
        760
      ],
      [
        "Overwatch 2",
        760
      ],
      [
        "Elden Ring",
        320
      ],
      [
        "Hades",
        230
      ],
      [
        "Stardew Valley",
        120
      ]
    ],
    "rowCount": 13
  },
  {
    "filename": "Data_Mining_Query-Wishlist_To_Purchase_Conversion.sql",
    "label": "Wishlist To Purchase Conversion",
    "rawSql": "USE game_platform_db;\n\nSELECT \n    g.game_name,\n    COUNT(DISTINCT w.player_id) AS wishlist_users,\n    COUNT(DISTINCT lg.player_id) AS buyers,\n    ROUND(\n        COUNT(DISTINCT lg.player_id) / COUNT(DISTINCT w.player_id) * 100,\n        2\n    ) AS wishlist_to_buy_rate\nFROM Wishlist w\nJOIN Game g ON w.game_id = g.game_id\nLEFT JOIN Love_Game lg \n    ON w.player_id = lg.player_id \n   AND w.game_id = lg.game_id\nGROUP BY g.game_id, g.game_name\nHAVING COUNT(DISTINCT w.player_id) > 0\nORDER BY wishlist_to_buy_rate DESC;",
    "normalized": "select g.game_name, count(distinct w.player_id) as wishlist_users, count(distinct lg.player_id) as buyers, round( count(distinct lg.player_id) / count(distinct w.player_id) * 100, 2 ) as wishlist_to_buy_rate from wishlist w join game g on w.game_id = g.game_id left join love_game lg on w.player_id = lg.player_id and w.game_id = lg.game_id group by g.game_id, g.game_name having count(distinct w.player_id) > 0 order by wishlist_to_buy_rate desc",
    "columns": [
      "game_name",
      "wishlist_users",
      "buyers",
      "wishlist_to_buy_rate"
    ],
    "rows": [
      [
        "Counter-Strike 2",
        2,
        0,
        0.0
      ],
      [
        "Dota 2",
        2,
        0,
        0.0
      ],
      [
        "Grand Theft Auto V",
        1,
        0,
        0.0
      ],
      [
        "Red Dead Redemption 2",
        1,
        0,
        0.0
      ],
      [
        "Cyberpunk 2077",
        2,
        0,
        0.0
      ],
      [
        "The Witcher 3: Wild Hunt",
        2,
        0,
        0.0
      ],
      [
        "The Legend of Zelda: Breath of the Wild",
        1,
        0,
        0.0
      ],
      [
        "Assassin's Creed Valhalla",
        2,
        0,
        0.0
      ],
      [
        "Overwatch 2",
        1,
        0,
        0.0
      ],
      [
        "World of Warcraft",
        1,
        0,
        0.0
      ],
      [
        "FIFA 23",
        2,
        0,
        0.0
      ],
      [
        "Minecraft",
        1,
        0,
        0.0
      ],
      [
        "Elden Ring",
        2,
        0,
        0.0
      ]
    ],
    "rowCount": 13
  }
];
