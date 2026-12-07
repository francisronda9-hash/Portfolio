// Edit project descriptions, images and skills in this file.
window.PORTFOLIO_DATA = {
  skills: {
    languages: [
      {
        name: "HTML",
        mark: "5",
        color: "#f18b53",
        bg: "#603125"
      },
      {
        name: "CSS",
        mark: "3",
        color: "#83bdff",
        bg: "#233c59"
      },
      {
        name: "JavaScript",
        mark: "JS",
        color: "#f8df61",
        bg: "#48431c"
      },
      {
        name: "Python",
        mark: "Py",
        color: "#9cc8ff",
        bg: "#263d47"
      },
      {
        name: "Java",
        mark: "J",
        color: "#f6a375",
        bg: "#4b2f26"
      },
      {
        name: "PHP",
        mark: "php",
        color: "#c7b7ff",
        bg: "#373051"
      },
      {
        name: "Swift",
        mark: "Sw",
        color: "#ffae7c",
        bg: "#552e24"
      },
      {
        name: "C++",
        mark: "C+",
        color: "#8bbdff",
        bg: "#263b55"
      }
    ],
    frameworks: [
      {
        name: "Flutter",
        mark: "Fl",
        color: "#7ad8ff",
        bg: "#1d4052"
      },
      {
        name: "Django",
        mark: "Dj",
        color: "#95e5b3",
        bg: "#1c3b2b"
      },
      {
        name: "Laravel",
        mark: "La",
        color: "#ff9b87",
        bg: "#512c28"
      },
      {
        name: "SwiftUI",
        mark: "Sw",
        color: "#8bdfff",
        bg: "#1e4552"
      },
      {
        name: "React Native",
        mark: "RN",
        color: "#8ce1fb",
        bg: "#214753"
      }
    ],
    databases: [
      {
        name: "MySQL",
        mark: "My",
        color: "#a1ccff",
        bg: "#293b4b"
      },
      {
        name: "PostgreSQL",
        mark: "Pg",
        color: "#a9caff",
        bg: "#283e57"
      },
      {
        name: "Firebase",
        mark: "Fb",
        color: "#ffd778",
        bg: "#4f3b1b"
      },
      {
        name: "SQLite",
        mark: "Sq",
        color: "#97d5ff",
        bg: "#234254"
      },
      {
        name: "SwiftData",
        mark: "SD",
        color: "#d9b2ff",
        bg: "#463356"
      }
    ],
    tools: [
      {
        name: "Git",
        mark: "◆",
        color: "#ff9880",
        bg: "#532b27"
      },
      {
        name: "GitHub",
        mark: "GH",
        color: "#e1e9df",
        bg: "#343a36"
      },
      {
        name: "VS Code",
        mark: "</>",
        color: "#8acbff",
        bg: "#233f54"
      },
      {
        name: "Figma",
        mark: "Fg",
        color: "#ffadad",
        bg: "#513037"
      },
      {
        name: "Postman",
        mark: "Pm",
        color: "#ffb689",
        bg: "#513325"
      },
      {
        name: "Xcode",
        mark: "X",
        color: "#92cfff",
        bg: "#2a4353"
      }
    ]
  },
  projects: [
    {
      slug: "lenteflix",
      title: "LenteFlix",
      type: "Web & Mobile Platform",
      category: [
        "web",
        "mobile",
        "academic"
      ],
      description: "A university streaming platform for MSEUF student films, featuring secure viewing, reviews, watchlists, and film recommendations.",
      fullDescription: "LenteFlix is an online streaming platform developed to showcase student-produced films at Manuel S. Enverga University Foundation. The system includes distinct student and administrator features, with a Flutter interface, a Django REST backend, and PostgreSQL data storage. It supports film playback, search, watchlists, viewing history, ratings and reviews, plus recommendation features.",
      tags: [
        "Flutter",
        "Django",
        "PostgreSQL"
      ],
      image: "assets/projects/lenteflix.svg",
      gallery: [
        { src: "assets/projects/lenteflix.svg", caption: "Illustrated preview of the film catalog and trending titles." }
      ],
      accent: "#ac625c",
      role: "Academic team project",
      features: [
        "Student film browsing and streaming",
        "Watchlists and viewing history",
        "Reviews and film recommendations",
        "Administrative film and user management"
      ]
    },
    {
      slug: "skillexchange",
      title: "SkillExchange",
      type: "Mobile Application",
      category: [
        "mobile",
        "academic"
      ],
      description: "A skill-sharing application that connects learners through skill matching, exchange requests, scheduling, and chat.",
      fullDescription: "SkillExchange is an application concept developed to help users connect and exchange knowledge. It focuses on skills users want to teach or learn, with user profiles, requests, conversations, and scheduling experiences.",
      tags: [
        "SwiftUI",
        "Firebase"
      ],
      image: "assets/projects/skillexchange.svg",
      gallery: [
        { src: "assets/projects/skillexchange.svg", caption: "Illustrated preview of skill discovery, exchanges, and member profiles." }
      ],
      accent: "#d0aa77",
      role: "Academic mobile app",
      features: [
        "Create a skills profile",
        "Explore teaching and learning opportunities",
        "Send and manage exchange requests",
        "Messaging and schedule coordination"
      ]
    }
  ]
};
