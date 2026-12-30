// ============================================================
// EDIT THIS FILE to change the content of the whole site.
// Photos: put files in  images/<item id>/1.jpg, 2.jpg, 3.jpg ...
// and set "photos" to how many you added. Until a file exists,
// a colored placeholder is shown instead.
// "cats" lists every category an item appears in.
// "links" show as buttons; a link with an empty url is hidden.
// ============================================================
window.SITE = {
  name: "Mahmud Yusuf",
  tagline: "Engineering",
  ext: "jpg",                       // file type of your photos: jpg, png or webp
  contact: {
    email: "yusufmahmud656@gmail.com",       // <- replace
    github: "https://github.com/Mahmoood09"
  },

  categories: [
    { id: "personal",   label: "Personal",               note: "Life outside school" },
    { id: "activities", label: "Activities (Common App)", note: "What I build and run" }
  ],

  items: [
    {
      id: "woodwork",
      cats: ["activities"],
      title: "Woodworking",
      tag: "Three years of craftsmanship",
      year: "2023 - now",
      photos: 5,
      facts: [
        ["Field", "Craftsmanship"],
        ["Experience", "3 years"],
        ["Materials", "Wood"],
        ["Work style", "Hands-on, by hand and tool"]
      ],
      about: "I have been doing woodworking for 3 years. It is a traditional Uzbek art that demands patience and hard work.",
      points: [
        "Pieces designed and built from raw material",
        "Learned from a craftsmanship teacher"
      ]
    },
    {
      id: "suicide",
      cats: ["activities"],
      title: "Suicide - the movie",
      tag: "My short film",
      year: "2026",
      photos: 4,
      contain: true,
      facts: [
        ["Format", "Short film"],
        ["Status", "Completed"],
        ["Started", "August 2026"],
        ["Made by", "Mahmud Yusuf"]
      ],
      about: "My first short movie, inspired by California Dreamin', Chungking Express, Tarantella and Whiplash. The photos here were taken while we were shooting the film.",
      sections: [
        { h: "Songs in the film", items: ["California Dreamin'"] },
        { h: "Things mentioned in the film", items: ["Chungking Express"] }
      ],
      points: [
        "Talked to Uzbek film producers before shooting",
        "Visited the Uzbek Youth Art School while preparing"
      ]
    },
    {
      id: "running",
      cats: ["activities"],
      title: "Running",
      tag: "",
      year: "2026",
      photos: 4,
      facts: [
        ["Personal record", "21 km"],
        ["Goal", "Finishing half a marathon in a Batman costume"]
      ]
    },
    {
      id: "game",
      cats: ["activities"],
      title: "Rubi",
      tag: "Indie game with my team",
      year: "2026",
      photos: 6,
      links: [
        { label: "Play demo", url: "https://ketchunezz.itch.io/rubi" }
      ],
      facts: [
        ["Type", "Indie game"],
        ["Team", "Small team of friends"],
        ["Status", "Demo is available"],
        ["Title", "Rubi"]
      ],
      about: "A game that has many endings depending on your actions.",
      points: [
        "Team manager and dialogue writer"
      ]
    },
    {
      id: "hiking",
      cats: ["personal"],
      title: "Hiking",
      tag: "Freedom and achievement",
      year: "Ongoing",
      photos: 4,
      facts: [
        ["Latest summit", "Kichik Chimyon (Small Chimgan)"],
        ["Summit height", "2,099 m"],
        ["Distance", "3.32 km"],
        ["Climb", "617 m in 1 h 7 min"]
      ],
      about: "I like going on hiking, it gives feeling of freedom and achievement.",
      points: [
        "Reached the Kichik Chimyon summit at 2,099 m",
        "Tracked the route on Strava"
      ]
    },
    {
      id: "viscosity",
      cats: ["activities"],
      title: "Oil viscosity experiment",
      tag: "Physics research",
      year: "2026",
      photos: 4,
      contain: true,
      links: [
        { label: "Proof paper", url: "https://mahmoood09.github.io/oil-viscosity-experiment/paper.pdf" }
      ],
      facts: [
        ["Topic", "Machine oil viscosity"],
        ["Method", "Falling-ball experiment"],
        ["Variable", "Temperature"],
        ["Published", "School magazine"]
      ],
      about: "Inspired by physics FRQs, I ran experiments on machine oil viscosity, which is crucial to how a machine's working system runs. I measured how temperature changes the viscosity of oil with the falling-ball method. The results were published in my school magazine."
    },
    {
      id: "telegram",
      cats: ["activities"],
      title: "sound palettes",
      tag: "Telegram channel about music",
      year: "New channel",
      photos: 3,
      facts: [
        ["Platform", "Telegram"],
        ["Handle", "@soundspalette"],
        ["Visibility", "Recently made public"],
        ["Activity", "Not run actively"]
      ],
      about: "sound palettes is my Telegram channel about music. I have been posting these posts on my personal channel, and recently made it public. I do not run it actively: I used to have a private channel with a large number of subscribers, and this public one is a new start with a few hundred subscribers.",
      points: [
        "Music posts, from my personal channel, now public",
        "Add favorite posts or screenshots here"
      ]
    },
    {
      id: "zakovat",
      cats: ["activities"],
      title: "Zakovat intellectual game",
      tag: "",
      year: "Ongoing",
      photos: 4,
      facts: [],
      about: "Zakovat is a team intellectual game where you and your team try to find correct answers by logically linking many historical and mythological stories."
    },
    {
      id: "nextfilm",
      cats: ["personal"],
      title: "Next film",
      tag: "",
      year: "Later",
      blank: "Coming soon",
      photos: 0,
      facts: [],
      about: "The new film will be developed and published soon."
    }
  ]
};
