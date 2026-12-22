let portableBookmark=0;
const sheets={
  "bank": "art/bank.webp",
  "hand": "art/hand.webp",
  "mitten": "art/mitten.webp",
  "office": "art/office.webp",
  "shaft": "art/shaft.webp",
  "terrace": "art/terrace.webp",
  "trafford": "art/trafford.webp"
}, plates=[
  {
    "n": 1,
    "title": "Can we keep it?",
    "desc": "Jean inspects the visitor’s linen",
    "links": [
      [
        0,
        12.2038,
        100,
        3.1991,
        13
      ],
      [
        5.7692,
        84.8341,
        88.4615,
        7.109,
        8
      ],
      [
        5.7692,
        15.5213,
        88.4615,
        68.0095,
        2
      ],
      [
        0,
        0,
        100,
        12,
        2
      ]
    ],
    "url": "issue/p-01.webp"
  },
  {
    "n": 2,
    "title": "Fancy us on Sunday?",
    "desc": "",
    "links": [
      [
        15.2556,
        17.0616,
        30.7083,
        2.3033,
        "https://www.reuters.com/sports/soccer/manchester-utd-hit-rock-bottom-ahead-arsenal-clash-after-crystal-palace-draw-2026-12-20/"
      ],
      [
        5.7692,
        46.4455,
        43.0769,
        2.9621,
        3
      ],
      [
        50.9615,
        46.4455,
        43.0769,
        2.9621,
        4
      ],
      [
        5.7692,
        49.5261,
        43.0769,
        2.9621,
        5
      ],
      [
        50.9615,
        49.5261,
        43.0769,
        2.9621,
        6
      ],
      [
        5.7692,
        52.6066,
        43.0769,
        2.9621,
        7
      ],
      [
        50.9615,
        52.6066,
        43.0769,
        2.9621,
        8
      ],
      [
        5.7692,
        55.6872,
        43.0769,
        2.9621,
        10
      ],
      [
        50.9615,
        55.6872,
        43.0769,
        2.9621,
        12
      ],
      [
        5.7692,
        58.7678,
        43.0769,
        2.9621,
        13
      ],
      [
        50.9615,
        58.7678,
        43.0769,
        2.9621,
        14
      ],
      [
        5.7692,
        61.8483,
        43.0769,
        2.9621,
        15
      ],
      [
        50.9615,
        61.8483,
        43.0769,
        2.9621,
        16
      ],
      [
        5.7692,
        64.9289,
        43.0769,
        2.9621,
        17
      ],
      [
        50.9615,
        64.9289,
        43.0769,
        2.9621,
        18
      ],
      [
        5.7692,
        68.0095,
        43.0769,
        2.9621,
        19
      ],
      [
        50.9615,
        68.0095,
        43.0769,
        2.9621,
        20
      ],
      [
        5.7692,
        71.09,
        43.0769,
        2.9621,
        21
      ],
      [
        50.9615,
        71.09,
        43.0769,
        2.9621,
        22
      ],
      [
        5.7692,
        74.1706,
        43.0769,
        2.9621,
        23
      ],
      [
        50.9615,
        74.1706,
        43.0769,
        2.9621,
        24
      ],
      [
        5.7692,
        77.2512,
        43.0769,
        2.9621,
        25
      ],
      [
        50.9615,
        77.2512,
        43.0769,
        2.9621,
        26
      ],
      [
        5.7692,
        80.3318,
        43.0769,
        2.9621,
        27
      ],
      [
        50.9615,
        80.3318,
        43.0769,
        2.9621,
        28
      ],
      [
        5.7692,
        85.1896,
        22.4373,
        1.5853,
        "https://www.manutd.com/en/news/christmas-and-new-year-fixtures-confirmed-2026-27"
      ],
      [
        64.8077,
        84.8341,
        29.4231,
        2.7251,
        24
      ]
    ],
    "url": "issue/p-02.webp"
  },
  {
    "n": 3,
    "title": "The Manager’s Notes",
    "desc": "The citrus delegation",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        19.8519,
        45.4515,
        29.4037,
        2.1043,
        "https://www.thetimes.com/sport/football/article/bruno-fernandes-united-wont-be-relegated-arteta-penalty-pochettino-rp3p6plll"
      ]
    ],
    "url": "issue/p-03.webp"
  },
  {
    "n": 4,
    "title": "Manchester United starting XI",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        5.7692,
        84.5972,
        88.4615,
        9.2417,
        23
      ]
    ],
    "url": "issue/p-04.webp"
  },
  {
    "n": 5,
    "title": "Squad rotation",
    "desc": "Eleven identical Bruno Fernandes line up in red at Old Trafford.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-05.webp"
  },
  {
    "n": 6,
    "title": "Home for tea",
    "desc": "Home for tea",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        5.7692,
        45.3909,
        36.0773,
        2.1469,
        "https://www.manutd.com/en/matches/mens-team/arsenal-fc-v-manchester-united-premier-league-20261220"
      ]
    ],
    "url": "issue/p-06.webp"
  },
  {
    "n": 7,
    "title": "Lost Property",
    "desc": "Jean and the sitting tenant",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-07.webp"
  },
  {
    "n": 8,
    "title": "The loan deal",
    "desc": "Pochettino and the visitor from Newton Heath",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-08.webp"
  },
  {
    "n": 9,
    "title": "Temporary transfer",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        5.7692,
        54.9763,
        20.0525,
        2.1896,
        "https://www.theguardian.com/football/2026/dec/19/pizza-throwing-rivalry-arsenal-manchester-united-mikel-arteta-mauricio-pochettino"
      ]
    ],
    "url": "issue/p-09.webp"
  },
  {
    "n": 10,
    "title": "Ask Eleven · Stockport",
    "desc": "Eleven and the Wise Stork",
    "links": [],
    "url": "issue/p-10.webp"
  },
  {
    "n": 11,
    "title": "Ask Eleven · Salford",
    "desc": "The Wise Stork holds a letter above the desk.",
    "links": [],
    "url": "issue/p-11.webp"
  },
  {
    "n": 12,
    "title": "Beneath Old Trafford",
    "desc": "Eight labelled rooms beneath Old Trafford, including Jean’s Lost Property counter and a cleaner’s cupboard.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        0,
        29.9763,
        46.7308,
        2.6066,
        15
      ],
      [
        0,
        43.4834,
        46.7308,
        2.6066,
        9
      ],
      [
        53.2692,
        43.4834,
        46.7308,
        2.6066,
        14
      ],
      [
        0,
        58.4123,
        46.7308,
        2.6066,
        7
      ],
      [
        53.2692,
        73.4597,
        46.7308,
        2.6066,
        18
      ],
      [
        52,
        58.45,
        47,
        2.8,
        6
      ],
      [
        0,
        73.4,
        47,
        2.8,
        10
      ]
    ],
    "url": "issue/p-12.webp"
  },
  {
    "n": 13,
    "title": "How to beat Forest",
    "desc": "Old Trafford under the lights in December",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        42.1179,
        51.7983,
        18.2596,
        2.1398,
        "https://www.manutd.com/en/matches/mens-team/manchester-united-v-nottingham-forest-premier-league-20261227"
      ],
      [
        15.297,
        63.4126,
        38.6728,
        2.1398,
        "https://www.premierleague.com/en/news/4800724/forest-five-unbeaten-with-win-against-everton"
      ],
      [
        5.7692,
        81.6351,
        88.4615,
        11.1374,
        16
      ]
    ],
    "url": "issue/p-13.webp"
  },
  {
    "n": 14,
    "title": "He’s already said no",
    "desc": "Alfie ties the laces on a pair of new orange football boots. His dad’s face is pixelated.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        41.5608,
        45.0354,
        42.1212,
        2.1185,
        "https://www.thetimes.com/sport/football/article/manchester-united-ollie-watkins-january-transfer-loan-qmp9wlv36"
      ],
      [
        0,
        96.1,
        100,
        3.8,
        19
      ]
    ],
    "url": "issue/p-14.webp"
  },
  {
    "n": 15,
    "title": "Who had Havertz?",
    "desc": "Gav Mercer",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        14.2078,
        45.4656,
        19.5868,
        2.1754,
        "https://www.theguardian.com/football/2026/dec/20/arsenal-manchester-united-premier-league-match-report"
      ],
      [
        14.2078,
        55.315,
        23.974,
        2.1754,
        "https://www.premierleague.com/en/news/4800032/key-talking-points-from-sundays-matches/"
      ]
    ],
    "url": "issue/p-15.webp"
  },
  {
    "n": 16,
    "title": "The build-up",
    "desc": "The Stretford End",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-16.webp"
  },
  {
    "n": 17,
    "title": "Five in a row",
    "desc": "Vic’s barbershop",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        47.4027,
        45.3444,
        46.7244,
        2.1398,
        "https://www.fourfourtwo.com/team/why-the-united-strand-should-have-cut-his-hair-four-times-by-now"
      ],
      [
        17.6993,
        56.0508,
        43.5669,
        2.1398,
        "https://www.manutd.com/en/news/report-newcastle-0-united-women-0-16-dec-2026"
      ]
    ],
    "url": "issue/p-17.webp"
  },
  {
    "n": 18,
    "title": "Turn it up",
    "desc": "Avram and Joel Glazer place two gold seats in a model of the proposed new ground.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        43.0192,
        45.0354,
        38.0523,
        2.1185,
        "https://www.imust.org.uk/Blog/Entry/must-survey-manchester-united-fans-swing-hugely-against-new-stadium-plans"
      ],
      [
        24.2625,
        52.7039,
        20.3269,
        2.1185,
        "https://www.manutd.com/en/news/revealing-the-location-of-united-new-old-trafford-stadium"
      ]
    ],
    "url": "issue/p-18.webp"
  },
  {
    "n": 19,
    "title": "Letters to the Editor",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        41.9438,
        78.2436,
        35.896,
        1.9621,
        "https://www.manutd.com/en/news/30-years-since-cantonas-iconic-goal"
      ],
      [
        61.5385,
        83.2711,
        32.6923,
        2.7251,
        26
      ]
    ],
    "url": "issue/p-19.webp"
  },
  {
    "n": 20,
    "title": "Classifieds",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-20.webp"
  },
  {
    "n": 21,
    "title": "Corrections & Clarifications",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        5.7692,
        72.0379,
        20.9794,
        1.9479,
        "https://www.manutd.com/en/news/bruno-fernandes-only-behind-erling-haaland-for-goal-involvements"
      ],
      [
        67.3823,
        72.0379,
        8.3438,
        1.9479,
        "https://www.reuters.com/sports/soccer/manchester-utd-hit-rock-bottom-ahead-arsenal-clash-after-crystal-palace-draw-2026-12-20/"
      ]
    ],
    "url": "issue/p-21.webp"
  },
  {
    "n": 22,
    "title": "He never texted",
    "desc": "Stan opens the door to his City-supporting brother Eddie, who’s hiding a mysterious blue parcel.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        32.4165,
        51.4402,
        18.2915,
        2.2464,
        "https://www.reuters.com/sports/soccer/manchester-utd-hit-rock-bottom-ahead-arsenal-clash-after-crystal-palace-draw-2026-12-20/"
      ]
    ],
    "url": "issue/p-22.webp"
  },
  {
    "n": 23,
    "title": "Midfield",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        4.7393,
        88.4615,
        10.9005,
        4
      ],
      [
        5.7692,
        96.09,
        88.4615,
        3.673,
        4
      ],
      [
        5.7692,
        36.2559,
        88.4615,
        16.3507,
        7
      ]
    ],
    "url": "issue/p-23.webp"
  },
  {
    "n": 24,
    "title": "The Away End",
    "desc": "A crowded Nairobi café watches one man watching the wall. Behind them, United are on television.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        59.1237,
        47.1282,
        28.4535,
        2.2109,
        "https://www.manutd.com/en/news/report-arsenal-v-united-20-dec-2026"
      ]
    ],
    "url": "issue/p-24.webp"
  },
  {
    "n": 25,
    "title": "Forty seconds",
    "desc": "In Lagos a jubilant father rings his son. In Toronto the son looks at his ringing phone, still waiting for the goal.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-25.webp"
  },
  {
    "n": 26,
    "title": "Where Were You?",
    "desc": "",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ],
      [
        49.0421,
        18.9573,
        39.8002,
        2.4313,
        "https://www.manutd.com/en/news/30-years-since-cantonas-iconic-goal"
      ],
      [
        5.7692,
        21.5102,
        10.8157,
        2.4313,
        "https://www.manutd.com/en/news/30-years-since-cantonas-iconic-goal"
      ],
      [
        5.7692,
        24.9863,
        88.4615,
        4.8578,
        19
      ]
    ],
    "url": "issue/p-26.webp"
  },
  {
    "n": 27,
    "title": "The collar",
    "desc": "A boy with his collar up studies a printed portrait of Eric Cantona. An imagined illustration of the memory.",
    "links": [
      [
        5.7692,
        0.8294,
        30.5769,
        3.0806,
        2
      ],
      [
        5.7692,
        96.2085,
        88.4615,
        3.3175,
        2
      ]
    ],
    "url": "issue/p-27.webp"
  },
  {
    "n": 28,
    "title": "Do not forward",
    "desc": "",
    "links": [
      [
        9.2308,
        64.6919,
        32.264,
        6.0427,
        23
      ],
      [
        46.5429,
        64.6919,
        45.7648,
        6.0427,
        4
      ],
      [
        68.0769,
        89.6919,
        28.8462,
        7.8199,
        2
      ],
      [
        33.8462,
        89.3365,
        32.3077,
        7.9384,
        "https://cr8fconclave.com"
      ]
    ],
    "url": "issue/p-28.webp"
  }
];
