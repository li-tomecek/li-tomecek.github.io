/* =====================================================================
   SITE CONTENT: this is the only file you need to edit.
   ---------------------------------------------------------------------
   Quick rules (same as JSON):
   - Text goes inside "double quotes".
   - Items in a list [ ... ] or object { ... } are separated by commas.
   - To add a project, copy one whole { ... } block in `projects`,
     paste it after a comma, and change the text.
   - Lines starting with // are notes and are ignored.
   - If the page goes blank after an edit, you most likely have a
     missing comma or quote. Press F12 in your browser and the
     Console tab will tell you the line number.
   ===================================================================== */

const SITE = {

  name: "Liana Tomecek",
  role: "Game programmer",

  // Contact links. All of them show in the footer.
  // header: false keeps a link out of the top bar.
  // For email, change the address in BOTH places (url and text).
  links: [
    { label: "Email",    url: "mailto:NEW-EMAIL@example.com", text: "NEW-EMAIL@example.com" },
    { label: "GitHub",   url: "https://github.com/li-tomecek" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/liana-tomecek" },
    { label: "itch.io",  url: "https://tomefaire.itch.io/", header: false }
  ],

  about: {
    // Put a photo in the media folder and write its path here,
    // e.g. "media/me.jpg". Leave it as "" to show your initials instead.
    photo: "",

    // Each string is one paragraph. Add one about the games you love!
    intro: [
      "I am a current Game Development student at Bow Valley College, with a BSc in Computer Science.",
      "I am currently practicing with Unreal Engine, Unity, and Maya."
    ],

    education: [
      { school: "Bow Valley College", detail: "Game Development (in progress)" },
      { school: "University", detail: "BSc, Computer Science" }
    ]
  },

  /* -------------------------------------------------------------------
     PROJECTS: shown in the same order as listed here.
     featured: true  -> large card at the top
     featured: false -> smaller card in the grid below
     show: false     -> hidden, without deleting it
     tags            -> any words you like; add or remove freely
     media           -> { type: "video" or "image", src: "...", alt: "..." }
                        the first one is the main picture. Keep each
                        project's files in its own folder, e.g.
                        media/roguelike/. Use lowercase names, no spaces.
     ------------------------------------------------------------------- */
  projects: [
    {
      title: "Unity Roguelike",
      featured: true,
      show: true,
      tags: ["Unity", "C#", "Solo", "AI"],
      summary: "An endless party-based roguelike with tiered enemy AI.",
      description: [
        "A solo term project to practice scripting in Unity. Progress through as many rooms as you can in this endless roguelike, upgrading your party members' skills and levels along the way.",
        "Enemies are separated into difficulty groups, where more challenging enemies will have increased stats, better skills, and \"smarter\" AI decision-making. See the README on GitHub for more information."
      ],
      links: [
        { label: "View on GitHub", url: "https://github.com/li-tomecek/Roguelike3D" }
      ],
      media: [
        { type: "video", src: "media/roguelike/roguelike-initiate-combat.mp4", alt: "Starting a combat encounter" },
        { type: "video", src: "media/roguelike/roguelike-combat-sequence.mp4", alt: "A combat sequence" },
        { type: "image", src: "media/roguelike/roguelike-rewards.jpg", alt: "Reward options after a room" }
      ]
    },
    {
      title: "Spell Masters",
      featured: true,
      show: true,
      tags: ["C#", "Solo", "Design patterns", "UI"],
      summary: "A magical rock-paper-scissors battle against an AI opponent.",
      description: [
        "A magical rock-paper-scissors battle created as a solo term project. This project was used to practice programming design patterns, as well as UI design.",
        "In the preparation phase, choose which spells you would like to use and apply any cards to your sigils for additional effects! You and your opposing AI will simultaneously reveal your chosen spells in the resolution phase."
      ],
      links: [
        { label: "View on GitHub", url: "https://github.com/li-tomecek/Programming3_TermProject_LianaT" }
      ],
      media: [
        { type: "video", src: "media/spellmasters/spellmasters-gameplay.mp4", alt: "Spell Masters gameplay" },
        { type: "image", src: "media/spellmasters/spellmasters-01.jpg", alt: "Spell selection screen" },
        { type: "image", src: "media/spellmasters/spellmasters-02.jpg", alt: "Spell resolution" }
      ]
    },
    {
      title: "Al Carpone",
      featured: true,
      show: true,
      tags: ["C++", "OpenGL", "Team of 5", "Gameplay"],
      summary: "Rob the bank, upgrade your car, and outrun the police.",
      description: [
        "A university driving game term project developed in C++ with OpenGL as a team of five. Rob the city bank, upgrade your car at garages, and avoid the police to escape town!",
        "My role in development mainly involved game logic, including the implementation of usable items as well as enemy patrolling and detection."
      ],
      links: [
        { label: "View on GitHub", url: "https://github.com/sebastiancollard/Al-Carpone" },
        { label: "Full demo video", url: "https://www.youtube.com/watch?v=XYE0egtQ99s" }
      ],
      media: [
        { type: "video", src: "media/al-carpone/al-carpone-chase.mp4", alt: "Police chase" },
        { type: "video", src: "media/al-carpone/al-carpone-disguise.mp4", alt: "Using a disguise item" },
        { type: "image", src: "media/al-carpone/al-carpone-bank.jpg", alt: "The car beside the bank" },
        { type: "image", src: "media/al-carpone/al-carpone-police.jpg", alt: "A police car encounter" }
      ]
    },
    {
      title: "Robot Runner",
      featured: false,
      show: true,
      tags: ["Unreal", "Team of 3", "AI"],
      summary: "An endless runner whose AI Director adjusts the difficulty.",
      description: [
        "A small-scale Unreal Engine university project designed to implement learned AI techniques. Robot Runner uses the AI Director concept to dynamically adjust the difficulty of this endless runner.",
        "Developed as a team of three, where each member took an active role in the entire design and implementation process. Using in-game parameters such as player health, a simple mathematical model calculates the game's \"intensity\". The difficulty is raised if this intensity remains low and is lowered after spikes of high intensity."
      ],
      links: [
        { label: "View on GitHub", url: "https://github.com/raboull/Director_AI_Game" }
      ],
      media: [
        { type: "image", src: "https://github.com/raboull/Director_AI_Game/assets/60552485/2e49166e-f27e-43ec-af2f-98454a4336e6", alt: "Robot Runner gameplay" }
      ]
    }
  ],

  /* -------------------------------------------------------------------
     MORE WORK: art, jams and smaller pieces. Same fields as projects,
     minus `featured`. Also shown in the order listed.
     ------------------------------------------------------------------- */
  more: [
    {
      title: "Game Jam Projects",
      show: true,
      tags: ["Game jam", "Team", "Programmer"],
      description: [
        "A series of micro-games playable or downloadable on itch.io. These were completed over the span of several days in groups of two to four. For each, I took the role of programmer."
      ],
      links: [ { label: "Play on itch.io", url: "https://tomefaire.itch.io/" } ],
      media: [
        { type: "image", src: "media/game-jams/jam-hooked.jpg", alt: "Hooked, at night" },
        { type: "image", src: "media/game-jams/jam-undertaker.jpg", alt: "The Undertaker" }
      ]
    },
    {
      title: "The Acolyte",
      show: true,
      tags: ["3D art", "ZBrush", "Maya", "Substance Painter"],
      description: [
        "An original character modeled in ZBrush, retopologized in Maya, and painted in Substance Painter. The Acolyte is a gargoyle of a gothic cathedral turned into a living protector of its crypts.",
        "This was created as a course project and is my first time using this pipeline. Retopology took the model from over 9 million tris to 40 thousand."
      ],
      links: [ { label: "Download models", url: "https://drive.google.com/drive/folders/1qJg5ciLfw2Jh3jX_xgKczPxVcO0BrYtf?usp=drive_link" } ],
      media: [
        { type: "image", src: "media/acolyte/acolyte-all.jpg", alt: "The Acolyte, all views" },
        { type: "image", src: "media/acolyte/acolyte-maya-front.jpg", alt: "Front view in Maya" },
        { type: "image", src: "media/acolyte/acolyte-maya-side.jpg", alt: "Side view in Maya" },
        { type: "image", src: "media/acolyte/acolyte-textured.jpg", alt: "Textured model" }
      ]
    },
    {
      title: "OpenGL Graphics Assignments",
      show: false,   // hidden for now
      tags: ["C++", "OpenGL", "Graphics"],
      description: [
        "Computer graphics assignments completed in C++ with the OpenGL API. The first is a small program for displaying simple 2D and 3D Bezier and B-Spline curves. The second is a graphical model of part of our solar system: the Sun, Moon, and Earth."
      ],
      links: [],
      media: [
        { type: "video", src: "media/opengl/opengl-curves.mp4", alt: "B-Spline curves" },
        { type: "video", src: "media/opengl/opengl-solar-system.mp4", alt: "Solar system model" }
      ]
    },
    {
      title: "Blender Animation",
      show: false,   // hidden for now
      tags: ["Blender", "Animation"],
      description: [
        "A short university animation project to learn the basics of animation and Blender, applying principles such as squash and stretch. A pawn jumps in front of its queen to protect it from an opposing pawn."
      ],
      links: [],
      media: [
        { type: "video", src: "media/blender-animation/blender-chess-animation.mp4", alt: "Chess pawn animation" }
      ]
    }
  ]
};
