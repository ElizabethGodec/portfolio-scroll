/* ==========================================================
   CONTENT FILE — edit text here and it updates on every
   version of the site. Keep the quotes "" and commas , intact.
   To swap a picture: drop file into assets/img/ and change
   the file name below (e.g. "img/headshot.svg" -> "img/headshot.jpg").
   ========================================================== */
window.SITE = {
  name: "Elizabeth Godec",
  first: "Elizabeth",
  last: "Godec",
  nickname: "Liz",
  greeting: "Hi! I'm Liz :D",
  tagline: "New Media Interactive Development @ RIT",
  location: "Washington, D.C.",
  email: "eg7307@rit.edu",
  linkedin: "https://www.linkedin.com/in/elizabeth-godec",
  github: "",            // add your GitHub profile link here to show it
  resume: "resume.pdf",  // file in the assets folder

  images: {
    headshot: "img/headshot.svg",
    jazzy: "img/jazzy.svg",
    team: "img/team.svg"
  },

  about: [
    "I'm a fourth-year New Media Interactive Development major at Rochester Institute of Technology with an immersion in Spanish and a minor in Marketing.",
    "I'm from Washington, D.C., and have a love for many things — from animals (specifically cats), tech, and singing, to the color blue. I enjoy getting to know people and bringing different communities together.",
    "I'm passionate about creating content and media that is engaging and that people connect to. I love telling a story and do my best to convey it through my projects.",
    "I chose NMID because it best encompasses the pieces I love in computer science while also giving me creative freedom in design.",
    "As an NMID student, I study and implement the intersection of visual design and front-end development. I care about making things that are both meaningful and usable.",
    "Outside of coursework, I've worked in event marketing, social media management, and video production — experiences that taught me how storytelling shapes audience connection across every medium. I bring a cross-cultural perspective to every team I'm part of.",
    "Ultimately, I'm looking to pursue a career that combines my love of technology, design, and media."
  ],

  skills: [
    { group: "Languages", items: ["HTML", "CSS", "JavaScript", "Python (fundamentals)", "C# (fundamentals)"] },
    { group: "Programs & tools", items: ["Adobe Creative Cloud", "Figma", "Canva", "Microsoft 365", "Google Workspace", "VS Code", "Visual Studio", "GitHub", "FileZilla", "Heroku", "ArcGIS"] },
    { group: "Data", items: ["SQL", "MySQL", "MongoDB", "Redis"] },
    { group: "Operating systems", items: ["macOS", "Windows"] },
    { group: "Strengths", items: ["Spanish (fluent)", "Arduino", "Leadership", "Teamwork", "Collaboration", "Customer service", "Adaptability", "Resilience"] }
  ],

  experience: [
    { role: "Summer Intern", org: "The Upskilling Labs", place: "Washington, D.C.", dates: "June 2026 – Present",
      points: ["Created media and promotions for AI workshops", "Helped with outreach to past and potential mentors and presenters", "Brainstormed and planned new events such as workshops and hackathons"] },
    { role: "Event Support & Marketing Assistant (Co-op)", org: "Government and Community Relations, RIT", place: "Rochester, NY", dates: "Aug 2025 – Dec 2025",
      points: ["Managed website content and designed promotional materials, social posts, emails and event signage", "Maintained event databases, tracking systems and reporting", "Took part in marketing, program and logistics planning committees"] },
    { role: "Social Media Manager", org: "Little Friends for Peace", place: "Washington, D.C.", dates: "May 2025 – Aug 2025",
      points: ["Managed all social media platforms", "Created and edited flyers, emails and social content"] },
    { role: "Video Director", org: "St. Mark's Episcopal Church", place: "Washington, D.C.", dates: "Sept 2020 – June 2023",
      points: ["Led and automated livestreams for services during the pandemic", "Programmed one-touch controls for streaming, transitions and static screens", "Developed and edited scripts aligned with liturgical content"] }
  ],

  education: {
    school: "Rochester Institute of Technology",
    college: "Golisano College of Computing and Information Sciences",
    degree: "B.S. New Media Interactive Development · Minor in Marketing · Immersion in Spanish",
    dates: "Expected May 2028"
  },

  /* Projects: copy one { ... } block to add another. Leave link "" to hide the button.
     type: which tab it shows under — ["programming"], ["media"], or ["programming", "media"] for both.
     Every project always appears under "All".
     The pop-up "details" view uses these extra fields (leave any of them empty "" or [] to hide that section):
       overview  — a few paragraphs about the project
       role      — what you did / who you worked with
       process   — how you approached it
       outcome   — what came out of it (grade, feedback, what you learned)
       gallery   — extra images, e.g. ["img/poster-sketch.jpg", "img/poster-detail.jpg"] */
  projects: [
    { title: "Custom Typeface Poster", type: ["media"], file: "jurassicPoster.png", dates: "Mar – Apr 2023", image: "img/poster.svg",
      tags: ["Typography", "Custom typeface", "Two-color design", "Poster design"],
      summary: "A Jurassic Park poster built around a custom typeface designed with classmates, using only yellow and blue.",
      points: ["Balanced a bold custom typeface with readability", "Kept a strict two-color visual identity"], link: "",
      overview: [
        "For this project I designed a poster for \"Jurassic Park\" using a limited two-color palette of yellow and blue.",
        "The poster is built around a custom typeface that our class created together. My focus was balancing aesthetics and readability while keeping the integrity of the custom typeface and the poster's visual identity."
      ],
      role: "", process: "", outcome: "", gallery: [] },
    { title: "Megan Rapinoe Website", type: ["programming"], file: "rapinoeSite.html", dates: "Sept – Nov 2023", image: "img/rapinoe.svg",
      tags: ["HTML5", "CSS3", "Responsive", "Accessibility"],
      summary: "A responsive multi-page tribute site with HTML-rendered infographics and optimized media.",
      points: ["Responsive layouts across devices", "Descriptive alt text and accessible infographics", "Contrast, alignment and type hierarchy throughout"], link: "",
      overview: [
        "I built a responsive, multi-page website about Megan Rapinoe using HTML5 and CSS3.",
        "I designed and optimized the site's visuals and media, rendered infographics directly in HTML, and made the site accessible with descriptive alt text. Throughout, I applied core design principles like contrast, alignment and typography to create a cohesive experience across devices."
      ],
      role: "", process: "", outcome: "", gallery: [] }
  ],

  facts: [
    { title: "Roots", text: "I'm from Guatemala and grew up in Washington, D.C." },
    { title: "Jazzy", text: "I have a cat named Jazzy — the real boss of the house." },
    { title: "Encore A Cappella", text: "I'm President of Encore, one of RIT's eight a cappella groups." },
    { title: "Stage", text: "I love musical theater." },
    { title: "Gaming", text: "Minecraft is my go-to game." },
    { title: "On repeat", text: "Latin pop, Latin rap, K-pop, pop and pop-rock. Stray Kids is my favorite group; Bad Bunny is a top artist." }
  ],

  nowPlaying: { track: "Stray Kids", sub: "On repeat this week" }
};
