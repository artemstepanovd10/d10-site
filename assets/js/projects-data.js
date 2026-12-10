/*
 * Projects shown on the home page slider and on /projects.
 *
 * To add a project: copy one entry, change the texts and put its images into
 * assets/img/projects/<slug>/. Card images are layered exactly like on the Tilda site:
 *   base     – the card itself (background, title, icons), 272x416 at x=16, y=8
 *   product  – the box/product shot; shrinks and fades on hover
 *   overlay  – components that fly in on hover (308x415)
 * x, y, w, h are in design pixels inside a 306x432 card.
 *
 * link:     where the card leads. '#popup-<slug>' opens the "Project details" window
 *           (its tiles are in PROJECT_DETAILS below); any URL opens in a new tab;
 *           null = card is not clickable.
 * tags:     filters on /projects (graphic, kickstarter, video, website)
 * home:     position in the home page slider (omit to hide it there)
 */
window.PROJECTS = [
  {
    slug: 'intent-to-kill',
    title: "Intent to Kill",
    publisher: "Hobby World",
    link: "https://boardgamegeek.com/boardgame/409572/intent-to-kill",
    tags: ["graphic"],
    home: 1,
    layers: [
      { role: 'base', src: 'assets/img/projects/intent-to-kill/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/intent-to-kill/product.webp', x: 16, y: 89, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/intent-to-kill/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/intent-to-kill/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'wild-magic-reimagined',
    title: "Wild Magic Reimagined",
    publisher: "Speaks & Spells Publishing",
    link: "https://www.kickstarter.com/projects/speaksandspells/wild-magic-reimagined/description",
    tags: ["kickstarter"],
    home: 2,
    layers: [
      { role: 'base', src: 'assets/img/projects/wild-magic-reimagined/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/wild-magic-reimagined/product.webp', x: 16, y: 88, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/wild-magic-reimagined/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/wild-magic-reimagined/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'mobile-markets',
    title: "Mobile Markets",
    publisher: "Cosmodrome Games",
    link: "https://boardgamegeek.com/boardgame/344768/mobile-markets-a-smartphone-inc-game",
    tags: ["graphic", "website"],
    home: 3,
    layers: [
      { role: 'base', src: 'assets/img/projects/mobile-markets/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/mobile-markets/product.webp', x: 16, y: 89, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/mobile-markets/overlay-1.webp', x: 3, y: 17, w: 301, h: 406 },
      { role: 'overlay', src: 'assets/img/projects/mobile-markets/overlay-2.webp', x: 3, y: 17, w: 301, h: 406 },
    ],
  },
  {
    slug: 'phototour',
    title: "Phototour",
    publisher: "Timashov Games",
    link: "https://boardgamegeek.com/boardgame/399115/photo-tour-north-america",
    tags: ["graphic"],
    home: 5,
    layers: [
      { role: 'base', src: 'assets/img/projects/phototour/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/phototour/product.webp', x: 16, y: 89, w: 272, h: 337 },
      { role: 'overlay', src: 'assets/img/projects/phototour/overlay-1.webp', x: 5, y: 40, w: 290, h: 392 },
      { role: 'overlay', src: 'assets/img/projects/phototour/overlay-2.webp', x: 5, y: 40, w: 290, h: 392 },
    ],
  },
  {
    slug: 'diceverse',
    title: "Diceverse",
    publisher: "Shvili Games",
    link: "#popup-diceverse",
    tags: ["graphic", "kickstarter"],
    home: 8,
    layers: [
      { role: 'base', src: 'assets/img/projects/diceverse/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/diceverse/product.webp', x: 16, y: 89, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/diceverse/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/diceverse/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'tiberpunk',
    title: "TiberPunk",
    publisher: "IO Venture",
    link: "https://www.youtube.com/watch?v=6swBzO1wgPA&t=1s",
    tags: ["video"],
    layers: [
      { role: 'base', src: 'assets/img/projects/tiberpunk/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/tiberpunk/product.webp', x: 16, y: 89, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/tiberpunk/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/tiberpunk/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'siege-perilous',
    title: "Siege perilous",
    publisher: "Play to Z",
    link: "https://www.youtube.com/watch?v=TzVlMxeC1SE&source_ve_path=OTY3MTQ&embeds_referring_euri=https%3A%2F%2Fgamefound.com%2F",
    tags: ["video"],
    layers: [
      { role: 'base', src: 'assets/img/projects/siege-perilous/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/siege-perilous/product.webp', x: 16, y: 119, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/siege-perilous/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/siege-perilous/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'frozen-frontier',
    title: "Frozen Frontier",
    publisher: "Cosmodrome Games",
    link: "#popup-frozen-frontier",
    tags: ["graphic", "kickstarter", "video", "website"],
    home: 9,
    layers: [
      { role: 'base', src: 'assets/img/projects/frozen-frontier/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/frozen-frontier/product.webp', x: 16, y: 89, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/frozen-frontier/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/frozen-frontier/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'habitopia',
    title: "Habitopia",
    publisher: "Timashov Games",
    link: "https://boardgamegeek.com/boardgame/432493/habitopia",
    tags: ["graphic"],
    home: 10,
    layers: [
      { role: 'base', src: 'assets/img/projects/habitopia/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/habitopia/product.webp', x: 16, y: 89, w: 263, h: 325 },
      { role: 'overlay', src: 'assets/img/projects/habitopia/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/habitopia/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'the-crimson-queen',
    title: "The Crimson Queen",
    publisher: "AJC Games",
    link: "#popup-the-crimson-queen",
    tags: ["kickstarter"],
    home: 11,
    layers: [
      { role: 'base', src: 'assets/img/projects/the-crimson-queen/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/the-crimson-queen/product.webp', x: 16, y: 89, w: 263, h: 240 },
      { role: 'overlay', src: 'assets/img/projects/the-crimson-queen/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/the-crimson-queen/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'meenakshi-temple',
    title: "Meenakshi Temple",
    publisher: "Shvili Games",
    link: "https://www.youtube.com/watch?v=v2vWw6Ygsrw",
    tags: ["video"],
    home: 12,
    layers: [
      { role: 'base', src: 'assets/img/projects/meenakshi-temple/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/meenakshi-temple/product.webp', x: 16, y: 89, w: 272, h: 280 },
      { role: 'overlay', src: 'assets/img/projects/meenakshi-temple/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/meenakshi-temple/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'synthesis',
    title: "Synthesis",
    publisher: "Timashov Games",
    link: "https://boardgamegeek.com/boardgame/432492/synthesis-the-molecular-journey",
    tags: ["graphic"],
    home: 13,
    layers: [
      { role: 'base', src: 'assets/img/projects/synthesis/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/synthesis/product.webp', x: 26, y: 81, w: 250, h: 309 },
      { role: 'overlay', src: 'assets/img/projects/synthesis/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/synthesis/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'roast-and-toast',
    title: "Roast&Toast",
    publisher: "Cosmodrome Games",
    link: "#popup-roast-and-toast",
    tags: ["website"],
    home: 15,
    layers: [
      { role: 'base', src: 'assets/img/projects/roast-and-toast/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/roast-and-toast/product.webp', x: 16, y: 89, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/roast-and-toast/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'ecotracker',
    title: "EcoTracker",
    publisher: "Milerd",
    link: "https://www.kickstarter.com/projects/milerd/ecotracker",
    tags: ["kickstarter"],
    home: 17,
    layers: [
      { role: 'base', src: 'assets/img/projects/ecotracker/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/ecotracker/product.webp', x: 16, y: 8, w: 232, h: 416 },
      { role: 'overlay', src: 'assets/img/projects/ecotracker/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'dice-fishing',
    title: "Dice Fishing",
    publisher: "Shvili Games",
    link: "#popup-dice-fishing",
    tags: ["graphic", "kickstarter", "video"],
    home: 4,
    layers: [
      { role: 'base', src: 'assets/img/projects/dice-fishing/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/dice-fishing/product.webp', x: 16, y: 93, w: 263, h: 240 },
      { role: 'overlay', src: 'assets/img/projects/dice-fishing/overlay-1.webp', x: -2, y: 8, w: 308, h: 415 },
      { role: 'overlay', src: 'assets/img/projects/dice-fishing/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'marble-football',
    title: "Marble Football",
    publisher: "Kerisa Games",
    link: null,
    tags: ["kickstarter"],
    home: 6,
    layers: [
      { role: 'base', src: 'assets/img/projects/marble-football/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/marble-football/product.webp', x: 21, y: 93, w: 263, h: 240 },
      { role: 'overlay', src: 'assets/img/projects/marble-football/overlay-1.webp', x: -1, y: 13, w: 302, h: 407 },
      { role: 'overlay', src: 'assets/img/projects/marble-football/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'ocean-and-marine-life',
    title: "Ocean and Marine Life for Kids",
    publisher: "Timashov Games",
    link: "https://www.amazon.com/Ocean-Marine-Life-Kids-Story-Driven-ebook/dp/B0G3T5NS97/",
    tags: ["graphic"],
    home: 7,
    layers: [
      { role: 'base', src: 'assets/img/projects/ocean-and-marine-life/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/ocean-and-marine-life/product.webp', x: 16, y: 123, w: 263, h: 240 },
      { role: 'overlay', src: 'assets/img/projects/ocean-and-marine-life/overlay-1.webp', x: -2, y: 14, w: 300, h: 405 },
      { role: 'overlay', src: 'assets/img/projects/ocean-and-marine-life/overlay-2.webp', x: -2, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'morphdice',
    title: "MorphDice",
    publisher: "",
    link: null,
    tags: ["graphic"],
    home: 14,
    layers: [
      { role: 'base', src: 'assets/img/projects/morphdice/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/morphdice/product.webp', x: 16, y: 109, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/morphdice/overlay-1.webp', x: -5, y: 8, w: 308, h: 415 },
    ],
  },
  {
    slug: 'sell-sheets',
    title: "Sell sheets",
    publisher: "Play to Z",
    link: null,
    tags: ["graphic"],
    home: 16,
    layers: [
      { role: 'base', src: 'assets/img/projects/sell-sheets/base.webp', x: 16, y: 8, w: 272, h: 416 },
      { role: 'product', src: 'assets/img/projects/sell-sheets/product.webp', x: 16, y: 109, w: 272, h: 248 },
      { role: 'overlay', src: 'assets/img/projects/sell-sheets/overlay-1.webp', x: 3, y: 20, w: 301, h: 406 },
    ],
  },
];

/* Tiles of the "Project details" window. wide: true = full-width tile; imgNarrow = picture used on phones. */
window.PROJECT_DETAILS = {
  "frozen-frontier": [
    {
      icon: "graphic",
      label: "Graphic design",
      href: "https://boardgamegeek.com/boardgame/302892/frozen-frontier",
      img: "assets/img/popups/frozen-frontier-graphic.webp",
      wide: false
    },
    {
      icon: "kickstarter",
      label: "Kickstarter",
      href: "https://www.kickstarter.com/projects/cosmodrome-games/frozen-frontier",
      img: "assets/img/popups/frozen-frontier-kickstarter.webp",
      wide: false
    },
    {
      icon: "video",
      label: "Video",
      href: "https://www.youtube.com/watch?v=ldegaklmhTA",
      img: "assets/img/popups/frozen-frontier-video.webp",
      wide: false
    },
    {
      icon: "website",
      label: "Website",
      href: "http://ff.cosmodrome.games/",
      img: "assets/img/popups/frozen-frontier-website.webp",
      wide: true,
      imgNarrow: "assets/img/popups/frozen-frontier-website-narrow.webp"
    }
  ],
  "dice-fishing": [
    {
      icon: "graphic",
      label: "Graphic design",
      href: "https://boardgamegeek.com/boardgame/321868/dice-fishing",
      img: "assets/img/popups/dice-fishing-graphic.webp",
      wide: false
    },
    {
      icon: "kickstarter",
      label: "Kickstarter",
      href: "https://www.kickstarter.com/projects/shviligames/dice-fishing",
      img: "assets/img/popups/dice-fishing-kickstarter.webp",
      wide: false
    },
    {
      icon: "video",
      label: "Video",
      href: "https://www.youtube.com/watch?v=yvS6tBg36J0",
      img: "assets/img/popups/dice-fishing-video.webp",
      wide: false
    }
  ],
  "diceverse": [
    {
      icon: "graphic",
      label: "Graphic design",
      href: "https://boardgamegeek.com/boardgame/439002/diceverse",
      img: "assets/img/popups/diceverse-graphic.webp",
      wide: false
    },
    {
      icon: "kickstarter",
      label: "Kickstarter",
      href: "https://www.kickstarter.com/projects/shviligames/fly-further",
      img: "assets/img/popups/diceverse-kickstarter.webp",
      wide: false
    },
    {
      icon: "video",
      label: "Video",
      href: "https://www.youtube.com/watch?v=DwR7lT04Yy4",
      img: "assets/img/popups/diceverse-video.webp",
      wide: false
    }
  ],
  "roast-and-toast": [
    {
      icon: "website",
      label: "Website",
      href: "https://roastandtoast.games/",
      img: "assets/img/popups/roast-and-toast-website.webp",
      wide: false,
      imgNarrow: "assets/img/popups/roast-and-toast-website-narrow.webp"
    },
    {
      icon: "amazon",
      label: "Amazon",
      href: "https://www.amazon.com/stores/RoastToastGames/page/BD315EFD-47DA-45A9-935D-9E8D02A8C137",
      img: "assets/img/popups/roast-and-toast-amazon.webp",
      wide: false,
      imgNarrow: "assets/img/popups/roast-and-toast-amazon-narrow.webp"
    }
  ],
  "the-crimson-queen": [
    {
      icon: "kickstarter",
      label: "Kickstarter",
      href: "https://www.kickstarter.com/projects/ajcgames/the-crimson-queen",
      img: "assets/img/popups/the-crimson-queen-kickstarter.webp",
      wide: false,
      imgNarrow: "assets/img/popups/the-crimson-queen-kickstarter-narrow.webp"
    },
    {
      icon: "video",
      label: "Video",
      href: "https://www.youtube.com/watch?v=TcHyAT3iiDs",
      img: "assets/img/popups/the-crimson-queen-video.webp",
      wide: false,
      imgNarrow: "assets/img/popups/the-crimson-queen-video-narrow.webp"
    }
  ]
};
