/* =====================================================================
   MEDIA KIT · YOUR CONTENT
   ---------------------------------------------------------------------
   This is the only file you need to edit.

   How it works:
   • Change only the text BETWEEN the quotation marks "like this".
   • Keep every comma, bracket [ ] and brace { } exactly where it is.
   • Need a quotation mark inside your text? Use ’ or “ ” instead of ".
   • Photos: put your file into the folder "images" and write its name,
     e.g. "images/my-photo.jpg". Portrait photos (4:5) look best.
   • Don't need something? Leave the list empty: [ ]  → the part is hidden.
   • Numbers without quotes (27000) are counted up with an animation.
     Numbers in quotes ("5.9M") are shown exactly as written.

   Full guide: open START-HERE.html
   ===================================================================== */

window.MEDIAKIT = {

  /* ---------- 1. Basics ---------- */
  settings: {
    showIntro: true,               // true = intro screen on first visit, false = no intro
    fog: true,                     // soft moving fog in the background
    colors: {
      background: "#121212",       // page background
      panel: "#1b1b1b",            // background of the audience section
      text: "#ece8e2",             // main text colour
      soft: "#9b968f"              // grey text colour
    }
  },

  meta: {
    title: "Your Name · Media Kit",                 // shown in the browser tab
    description: "Media kit of @yourhandle: reach, audience, content and partnerships."
    // The picture shown when you share your link is set in index.html (see START-HERE.html, step 6)
  },

  intro: {
    title: "YOUR MEDIA KIT",
    subtitle: "Your slogan",
    button: "Enter",
    skip: "Skip intro"
  },

  /* ---------- 2. Profile (top of the page) ---------- */
  profile: {
    name: "Your Name",
    handle: "yourhandle",                 // without @
    avatar: "images/avatar.jpg",          // square picture
    avatarWink: "",                       // optional: same picture with closed eye → it winks every few seconds
    bio: ["Your short bio, line one", "and line two"],   // one or two lines
    tags: ["fitness", "travel", "lifestyle", "studying", "Your Country"],
    button: "Work with me →"
  },

  // Photos in the rotating 3D ring (8 to 18 photos work best)
  heroPhotos: [
    "images/photo-01.jpg", "images/photo-02.jpg", "images/photo-03.jpg", "images/photo-04.jpg",
    "images/photo-05.jpg", "images/photo-06.jpg", "images/photo-07.jpg", "images/photo-08.jpg",
    "images/photo-09.jpg", "images/photo-10.jpg", "images/photo-11.jpg", "images/photo-12.jpg",
    "images/photo-13.jpg", "images/photo-14.jpg", "images/photo-15.jpg", "images/photo-16.jpg"
  ],

  /* ---------- 3. About ---------- */
  about: {
    title: "About me",
    headline: "Your line in one sentence.",
    paragraphs: [
      "I'm [Your Name] and I spend my days between training, travelling and everyday life. Write two or three sentences about who you are and what your content is about.",
      "Write a second paragraph about what makes your content special and why brands fit in naturally."
    ],
    cards: [
      { title: "Authentic", text: "One sentence about what sets you apart." },
      { title: "Relatable", text: "One sentence about why your audience trusts you." }
    ],
    mainPhoto: "images/photo-17.jpg",
    smallPhotos: ["images/photo-18.jpg", "images/photo-19.jpg", "images/photo-20.jpg"],   // up to 3
    pill: "three words.",          // small label on the photo, "" = none
    hint: "Tap the pictures to discover more",
    // Back side of the big photo (tap → photo turns around). Leave paragraphs empty [ ] to switch off.
    backside: {
      title: "You found the other side.",
      paragraphs: [
        "Tell your story here: how it all started, what drives you and what people don't know about you yet.",
        "You can write as many paragraphs as you like. The card becomes scrollable."
      ]
    }
  },

  // Topic cards with swipeable photos (4 or 8 cards look best)
  topics: [
    { title: "Fitness",   text: "One short sentence about this topic.", photos: ["images/photo-01.jpg", "images/photo-07.jpg", "images/photo-13.jpg"] },
    { title: "Travel",    text: "One short sentence about this topic.", photos: ["images/photo-02.jpg", "images/photo-08.jpg", "images/photo-14.jpg"] },
    { title: "Lifestyle", text: "One short sentence about this topic.", photos: ["images/photo-03.jpg", "images/photo-09.jpg", "images/photo-15.jpg"] },
    { title: "Studying",  text: "One short sentence about this topic.", photos: ["images/photo-04.jpg", "images/photo-10.jpg", "images/photo-16.jpg"] }
  ],

  /* ---------- 4. Reach ---------- */
  platforms: [
    // type: "instagram", "tiktok", "youtube", "pinterest", "twitch" or "other"
    { type: "instagram", label: "Instagram", handle: "yourhandle", followers: 24500, link: "https://www.instagram.com/yourhandle/" },
    { type: "tiktok",    label: "TikTok",    handle: "yourhandle", followers: 31000, link: "https://www.tiktok.com/@yourhandle" }
  ],

  reach: {
    title: "Reach",
    totalLabel: "Total followers",          // sum of all platforms above, calculated automatically
    bigPhoto: "images/photo-21.jpg",
    stats: [
      { value: 2400000, label: "Instagram views, last 30 days" },
      { value: 1100000, label: "Accounts reached, last 30 days" },
      { value: 98000,   label: "Accounts engaged, last 30 days" },
      { value: "74%",   label: "of followers aged 18 to 34" },
      { value: 52000,   label: "Average views per reel, last 30 days" },
      { value: "6.8%",  label: "Engagement rate, last 30 days" }
    ],
    note: "Numbers from Instagram and TikTok insights."
  },

  /* ---------- 5. Audience ---------- */
  audience: {
    title: "Audience",
    women: 65,                              // percent
    men: 35,                                // percent
    // [age group, % women, % men]
    ageGroups: [
      ["13-17", 4.1, 2.0],
      ["18-24", 24.3, 11.8],
      ["25-34", 26.0, 14.2],
      ["35-44", 7.4, 4.6],
      ["45+",   3.2, 2.4]
    ],
    // [country, %]
    countries: [
      ["United States", 18],
      ["Germany", 12],
      ["United Kingdom", 9],
      ["Switzerland", 6],
      ["France", 5]
    ],
    note: "Instagram followers, from Instagram Insights."
  },

  // Endless photo strip between Audience and Content
  filmstrip: [
    "images/photo-05.jpg", "images/photo-11.jpg", "images/photo-17.jpg", "images/photo-22.jpg",
    "images/photo-06.jpg", "images/photo-12.jpg", "images/photo-23.jpg", "images/photo-24.jpg"
  ],

  /* ---------- 6. Content (phone mockup) ---------- */
  content: {
    title: "Content",
    text: "Write a few sentences about your content: what people see, how you film, and what you want your audience to feel.",
    note: "Numbers as of December 2026.",
    phone: { posts: 145, followers: 24500, views: 2400000 },   // numbers at the top of the phone
    // type: "reel" or "post". video is optional (e.g. "videos/reel-1.mp4"); without it the picture is shown.
    items: [
      { type: "reel", image: "images/photo-01.jpg", video: "", link: "https://www.instagram.com/", views: 612000, likes: 46000, comments: 84, shares: 5400, saves: 10800 },
      { type: "reel", image: "images/photo-02.jpg", video: "", link: "https://www.instagram.com/", views: 176000, likes: 15000, comments: 35, shares: 1300, saves: 4300 },
      { type: "reel", image: "images/photo-03.jpg", video: "", link: "https://www.instagram.com/", views: 173000, likes: 14000, comments: 38, shares: 1400, saves: 3200 },
      { type: "reel", image: "images/photo-04.jpg", video: "", link: "https://www.instagram.com/", views: 98000,  likes: 8200,  comments: 21, shares: 640,  saves: 1900 },
      { type: "reel", image: "images/photo-05.jpg", video: "", link: "https://www.instagram.com/", views: 87000,  likes: 7100,  comments: 19, shares: 520,  saves: 1500 },
      { type: "reel", image: "images/photo-06.jpg", video: "", link: "https://www.instagram.com/", views: 64000,  likes: 5600,  comments: 12, shares: 410,  saves: 1100 },
      { type: "post", image: "images/photo-07.jpg", video: "", link: "https://www.instagram.com/", views: 41000,  likes: 3900,  comments: 22, shares: 120,  saves: 540 },
      { type: "post", image: "images/photo-08.jpg", video: "", link: "https://www.instagram.com/", views: 36000,  likes: 3100,  comments: 17, shares: 90,   saves: 410 },
      { type: "post", image: "images/photo-09.jpg", video: "", link: "https://www.instagram.com/", views: 29000,  likes: 2700,  comments: 14, shares: 70,   saves: 330 }
    ]
  },

  /* ---------- 7. Partnerships ---------- */
  partnerships: {
    title: "Partnerships",
    intro: "Content is created according to your briefing and in my signature style. Rates on request.",
    packages: [
      { title: "Ambassador", subtitle: "Long term",            text: "A recurring partnership where your brand becomes part of my story month after month." },
      { title: "Instagram",  subtitle: "Reels, Posts, Stories", text: "Reels, carousels and Stories with a link sticker or discount code, always tagging your account." },
      { title: "TikTok",     subtitle: "Videos, Posts",         text: "Videos in my signature style, crossposted to Instagram if you like." },
      { title: "UGC",        subtitle: "Videos, Pictures",      text: "Photos and videos for your own channels and ads, without posting on my accounts." }
    ],
    areasTitle: "Content areas",
    areasHint: "Swipe through the cards, tap one to flip it",
    // As many cards as you like. They appear as a 3D card deck: swipe, tap the middle card to flip it.
    areas: [
      { title: "Fitness &amp; Training",  examples: "gym equipment, home workout gear, fitness apps", photo: "images/photo-01.jpg" },
      { title: "Activewear",              examples: "leggings, sets, training shoes",                 photo: "images/photo-02.jpg" },
      { title: "Fashion",                 examples: "streetwear, bags, jewellery",                    photo: "images/photo-03.jpg" },
      { title: "Nutrition",               examples: "protein, supplements, healthy meals",            photo: "images/photo-04.jpg" },
      { title: "Beauty &amp; Self-care",  examples: "skincare, nails, hair care",                     photo: "images/photo-05.jpg" },
      { title: "Travel",                  examples: "hotels, luggage, travel gear",                   photo: "images/photo-06.jpg" },
      { title: "Student Life",            examples: "stationery, laptops, study apps",                photo: "images/photo-07.jpg" },
      { title: "Tech",                    examples: "headphones, cameras, gadgets",                   photo: "images/photo-08.jpg" },
      { title: "Wellness",                examples: "massage guns, sleep aids, stretching tools",      photo: "images/photo-09.jpg" },
      { title: "Food &amp; Drinks",       examples: "snacks, coffee, healthy recipes",                 photo: "images/photo-10.jpg" },
      { title: "Home &amp; Living",       examples: "interior, candles, kitchen tools",                photo: "images/photo-11.jpg" },
      { title: "Outdoor",                 examples: "hiking gear, bikes, winter sports",               photo: "images/photo-12.jpg" }
    ],
    howTitle: "How it works",
    steps: [
      "Fill in the <a href=\"request/\">request form</a>, it goes straight to my inbox.",
      "I review every request personally.",
      "You get a tailored offer within a few days.",
      "Rates depend on scope and usage rights."
    ],
    // Request form: the page in the folder "request". Set page to "" to hide the button.
    requestForm: {
      page: "request/",
      button: "Open request form"
    },
    note: "Rates on request: hello@yourdomain.com"
  },

  brands: {
    title: "Brand collaborations",
    subtitle: "Brands I have already worked with.",
    list: [
      // note: e.g. "Current · code NAME10", or ""
      { name: "Brand One",   handle: "brandone",   link: "https://www.instagram.com/", photos: ["images/photo-10.jpg", "images/photo-11.jpg"], note: "Current · code YOURCODE" },
      { name: "Brand Two",   handle: "brandtwo",   link: "https://www.instagram.com/", photos: ["images/photo-12.jpg", "images/photo-13.jpg"], note: "" },
      { name: "Brand Three", handle: "brandthree", link: "https://www.instagram.com/", photos: ["images/photo-14.jpg", "images/photo-15.jpg"], note: "" }
    ]
  },

  /* ---------- 8. Contact ---------- */
  contact: {
    title: "Let's work together",
    subtitle: "Partnerships, campaigns and UGC.",
    email: "hello@yourdomain.com",
    background: "images/wide-02.jpg"
  },

  footer: {
    updated: "Updated December 2026",
    privacy: "Privacy Policy"              // link to the page in the folder "privacy", "" = no link
  },

  /* ---------- 9. Request form (the page in the folder "request") ---------- */
  request: {
    // How requests reach you:
    //  "mail"    = works everywhere, no account needed: the request is copied and the brand's
    //              e-mail app opens with your address, ready to send.
    //  "netlify" = Netlify Forms (free, only when your site is on Netlify, see START-HERE.html)
    //  "emailjs" = EmailJS account (also sends the brand a confirmation e-mail), fill in below
    // If sending ever fails, the page switches to "mail" automatically, so no request gets lost.
    sendWith: "mail",
    emailjs: { serviceId: "", templateToMe: "", templateToBrand: "", publicKey: "" },
    title: "Collaboration request",
    intro: "Tell me about your brand and idea.<br>I will get back to you as soon as possible! 🤍",
    headerPhoto: "images/wide-01.jpg",    // picture on the right of the form header, "" = none
    timeframes: ["ASAP", "1–3 months", "Later", "Flexible"],
    types: ["Ambassador", "Instagram", "TikTok", "UGC"],
    affiliate: "Code / Affiliate",         // extra budget option that can be combined with an amount, "" = none
    budgets: ["Under 500", "500 – 1,000", "1,000 – 2,500", "2,500+"],
    currencies: ["USD", "EUR", "GBP"],
    replyTime: "2 to 5 business days",     // "You can expect my reply within …"
    doneButton: { text: "Back to the media kit", link: "../" },
    // Thank-you page and confirmation e-mail: topics line + up to 5 photos
    mailTopics: ["fitness", "travel", "lifestyle", "studying"],
    mailPhotos: ["images/photo-01.jpg", "images/photo-02.jpg", "images/photo-03.jpg", "images/photo-04.jpg", "images/photo-05.jpg"],
    signOff: "Warm regards,<br>Your Name :)"
  },

  /* ---------- 10. Privacy policy (the page in the folder "privacy") ---------- */
  privacy: {
    owner: "Your Name",                    // your first name is enough
    email: "hello@yourdomain.com",
    country: "United States",              // the country you live in
    host: "",                              // who hosts your site, e.g. "Netlify, Inc. (USA)". "" = detected automatically
    updated: "December 2026"
  },

  /* ---------- 11. Small words on the page (translate if your media kit is not in English) ---------- */
  labels: {
    about: "About", reach: "Reach", audience: "Audience", content: "Content",
    partnerships: "Partnerships", brands: "Brands", contact: "Contact",
    viewProfile: "View profile ↗",
    women: "Women", men: "Men", gender: "Gender", ageGender: "Age and gender",
    topCountries: "Top countries", largestGroups: "Largest follower groups",
    views: "Views", likes: "Likes", shares: "Shares", saves: "Saves",
    sumOn: "on these {n} reels and posts",          // {n} = number of items
    tapToExplore: "Tap to open", posts: "posts", followers: "followers", views30: "views (30d)",
    reels: "Reels", postsTab: "Posts", open: "Open ↗", close: "Close",
    phoneHint: "Tap a reel to watch it, or switch to Posts.<br>Tap the numbers or the profile picture for details.",
    tapToFlip: "Tap to flip", prev: "Previous", next: "Next",
    otherSide: "Tap to see the other side ↻", turnBack: "Tap to turn back ↺"
  }
};
