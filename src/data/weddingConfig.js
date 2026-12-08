/* ============================================================================
 *  WEDDING CONFIGURATION — the ONE file you edit to update the website.
 * ============================================================================
 *
 *  HOW TO EDIT (no coding knowledge needed):
 *  • Only change the text between quotes:  "like this"
 *  • Text with  en: "..."  and  bn: "..."  has an English and a Bengali version.
 *  • Leave a value as empty quotes  ""  if you don't know it yet.
 *    The website will then show "To be announced" or hide that item.
 *    It never makes up missing details.
 *  • Photos:  put image files in  public/images/  and write the file name,
 *    e.g.  photo: "images/couple.jpg"
 *  • Music:  put an audio file in  public/audio/  and write  src: "audio/song.mp3"
 *  • Phone numbers:  include the country code, e.g.  "+91 98765 43210"
 *  • You can write {groom} or {bride} inside messages; they're replaced
 *    with the short names below.
 *
 *  Save the file. The website updates on the next build or deploy.
 * ========================================================================== */

const weddingConfig = {
  /* ------------------------------------------------------------------ */
  /*  Couple                                                            */
  /* ------------------------------------------------------------------ */
  couple: {
    groom: {
      name: { en: "Chandan Banerjee", bn: "চন্দন ব্যানার্জী" },
      shortName: { en: "Chandan", bn: "চন্দন" },
      // Shown under the name — leave empty to hide
      parents: {
        en: "Son of Shri Ram Chandra Banerjee & Smt. Sarbani Banerjee",
        bn: "শ্রী রামচন্দ্র ব্যানার্জী ও শ্রীমতী সর্বাণী ব্যানার্জীর পুত্র",
      },
      photo: "", // e.g. "images/groom.jpg"
    },
    bride: {
      name: { en: "Isheetaa Seal", bn: "ঈশিতা শীল" },
      shortName: { en: "Isheetaa", bn: "ঈশিতা" },
      parents: {
        en: "Daughter of Shri Bijan Seal & Smt. Jaylakshmi Seal",
        bn: "শ্রী বিজন শীল ও শ্রীমতী জয়লক্ষ্মী শীলের কন্যা",
      },
      photo: "", // e.g. "images/bride.jpg"
    },
    // Main couple photograph used on the welcome section
    photo: "", // e.g. "images/couple.jpg"
  },

  /* ------------------------------------------------------------------ */
  /*  Wedding basics                                                    */
  /* ------------------------------------------------------------------ */
  wedding: {
    year: 2027,
    startDate: "2027-02-22",
    endDate: "2027-02-25",
    // Countdown target. "+05:30" = India Standard Time (Asia/Kolkata).
    // Change the time part (00:00:00) once the muhurat is known, e.g. "2027-02-22T19:30:00+05:30"
    countdownTarget: "2027-02-22T00:00:00+05:30",
    timezone: "Asia/Kolkata",
    location: {
      en: "Tarakeshwar, Hooghly, West Bengal, India",
      bn: "তারকেশ্বর, হুগলি, পশ্চিমবঙ্গ, ভারত",
    },
    locationShort: {
      en: "Tarakeshwar, Hooghly, West Bengal",
      bn: "তারকেশ্বর, হুগলি, পশ্চিমবঙ্গ",
    },
    // Used for the general "Tarakeshwar" map link (town only, not a venue)
    mapsQuery: "Tarakeshwar, Hooghly, West Bengal, India",
    // Traditional invocation printed at the top of the card. Leave empty to hide.
    invocation: { en: "Sri Sri Prajapataye Namah", bn: "শ্রী শ্রী প্রজাপতয়ে নমঃ" },
  },

  /* ------------------------------------------------------------------ */
  /*  Families (leave empty to hide)                                    */
  /* ------------------------------------------------------------------ */
  families: {
    groomFamily: { en: "The Banerjee Family", bn: "ব্যানার্জী পরিবার" },
    brideFamily: { en: "The Seal Family", bn: "শীল পরিবার" },
    // Hosts shown on the printed card ("With blessings from ...")
    hosts: { en: "", bn: "" },
  },

  /* ------------------------------------------------------------------ */
  /*  Welcome messages                                                  */
  /* ------------------------------------------------------------------ */
  welcome: {
    heading: { en: "Two Souls, One Beautiful Journey", bn: "দুটি হৃদয়, একসাথে পথচলা" },
    bengaliHeading: "শুভ পরিণয়",
    subtitle: {
      en: "A beautiful beginning of love, trust and a new life together",
      bn: "ভালোবাসা, বিশ্বাস ও নতুন জীবনের এক সুন্দর সূচনা",
    },
    message: {
      en: "With immense joy, we invite you to celebrate the wedding of {groom} and {bride}.",
      bn: "অপার আনন্দের সঙ্গে আমরা আপনাকে {groom} ও {bride}-র শুভ বিবাহে সাদর আমন্ত্রণ জানাই।",
    },
  },

  /* ------------------------------------------------------------------ */
  /*  Events — DO NOT change names/dates without the couple's approval  */
  /*  motif: "mandap" | "palki" | "thala" | "diya"  (illustration)      */
  /* ------------------------------------------------------------------ */
  events: [
    {
      id: "haldi-wedding",
      date: "2027-02-22",
      motif: "mandap",
      title: { en: "Gaye Holud / Haldi & Wedding Ceremony", bn: "গায়ে হলুদ ও শুভ বিবাহ" },
      // Each ceremony on this day, with its own time (leave time empty if unknown)
      ceremonies: [
        { name: { en: "Gaye Holud / Haldi", bn: "গায়ে হলুদ" }, time: { en: "Morning", bn: "সকাল" } },
        { name: { en: "Wedding Ceremony", bn: "শুভ বিবাহ" }, time: { en: "Evening", bn: "সন্ধ্যা" } },
      ],
      description: {
        en: "The day dawns with Gaye Holud, as turmeric blessed by our families is lovingly applied for a radiant new beginning. As evening falls, the sacred wedding rites unfold beneath the mandap — Shubho Drishti, Mala Badal, Saat Paak and Sindoor Daan — binding two hearts for a lifetime.",
        bn: "সকালে গায়ে হলুদের মঙ্গল স্পর্শে শুভ দিনের সূচনা। সন্ধ্যায় ছাদনাতলায় শুভদৃষ্টি, মালাবদল, সাত পাক ও সিঁদুরদানের পবিত্র আচারে দুটি হৃদয় বাঁধা পড়বে চিরকালের বন্ধনে।",
      },
      venue: {
        name: { en: "", bn: "" },
        address: { en: "", bn: "" },
        // Text searched on Google Maps. Leave empty until the venue is confirmed.
        mapsQuery: "",
      },
    },
    {
      id: "bidai",
      date: "2027-02-23",
      motif: "palki",
      title: { en: "Bidai Ceremony", bn: "বিদায় অনুষ্ঠান" },
      ceremonies: [{ name: { en: "Bidai Ceremony", bn: "বিদায়" }, time: { en: "Afternoon", bn: "দুপুর" } }],
      description: {
        en: "In the afternoon, with tearful smiles and her family's blessings, the bride bids a tender farewell to her parental home and steps into a beautiful new chapter of her life.",
        bn: "দুপুরে পরিবারের আশীর্বাদ আর চোখের জলে মেশানো হাসি নিয়ে বাপের বাড়িকে বিদায় জানিয়ে নববধূ পা রাখবেন নতুন জীবনের সুন্দর পথে।",
      },
      venue: { name: { en: "", bn: "" }, address: { en: "", bn: "" }, mapsQuery: "" },
    },
    {
      id: "vat-kapor",
      date: "2027-02-24",
      motif: "thala",
      title: { en: "Vat / Kapor Ceremony", bn: "ভাত-কাপড় অনুষ্ঠান" },
      ceremonies: [{ name: { en: "Vat / Kapor Ceremony", bn: "ভাত-কাপড়" }, time: { en: "Evening", bn: "সন্ধ্যা" } }],
      description: {
        en: "In the evening, the groom offers his bride a plate of rice and a new saree — a timeless Bengali promise to cherish her, care for her and provide for her, always.",
        bn: "সন্ধ্যায় বর নববধূর হাতে ভাত ও নতুন শাড়ি তুলে দিয়ে আজীবন তাঁর ভরণপোষণ ও যত্নের অঙ্গীকার করবেন — চিরন্তন বাঙালি রীতির এক মধুর মুহূর্ত।",
      },
      venue: { name: { en: "", bn: "" }, address: { en: "", bn: "" }, mapsQuery: "" },
    },
    {
      id: "reception",
      date: "2027-02-25",
      motif: "diya",
      title: { en: "Wedding Reception", bn: "বিবাহ সংবর্ধনা" },
      ceremonies: [{ name: { en: "Wedding Reception", bn: "সংবর্ধনা ও প্রীতিভোজ" }, time: { en: "Evening", bn: "সন্ধ্যা" } }],
      description: {
        en: "An evening of joy, music and a festive Bengali feast as we celebrate the newlyweds with all our loved ones. Your presence will make the night truly special.",
        bn: "আনন্দ, সুর আর প্রীতিভোজে ভরা এক সন্ধ্যা — প্রিয়জনদের সঙ্গে নবদম্পতিকে আশীর্বাদ জানানোর উৎসব। আপনার উপস্থিতিই এই সন্ধ্যাকে করে তুলবে বিশেষ।",
      },
      venue: { name: { en: "", bn: "" }, address: { en: "", bn: "" }, mapsQuery: "" },
    },
  ],

  /* ------------------------------------------------------------------ */
  /*  Our Story — leave any text "" to hide it.                         */
  /*  Set isSample: true to show "sample text" labels while drafting.   */
  /* ------------------------------------------------------------------ */
  story: {
    isSample: false,
    // A few lines about each of you (parents' names are under couple → parents)
    groomIntro: {
      en: "Ten years ago, a boy in an English tuition class lost his heart at first sight. Today, with his family's blessings, Chandan is ready to make that promise for a lifetime.",
      bn: "দশ বছর আগে ইংরেজি টিউশনের ক্লাসে প্রথম দেখাতেই মন হারিয়েছিল যে ছেলেটি, পরিবারের আশীর্বাদ নিয়ে আজ সেই চন্দন আজীবনের অঙ্গীকারে প্রস্তুত।",
    },
    brideIntro: {
      en: "From a shared classroom to a shared life — with her family's love and blessings, Isheetaa begins her forever with the one who has stood by her for a decade.",
      bn: "এক ক্লাসঘর থেকে এক জীবনের পথে — পরিবারের ভালোবাসা ও আশীর্বাদ নিয়ে দশ বছরের সঙ্গীর হাত ধরে ঈশিতার নতুন জীবনের শুরু।",
    },
    milestones: [
      {
        date: { en: "June 2017", bn: "জুন ২০১৭" },
        title: { en: "How we met", bn: "প্রথম দেখা" },
        text: {
          en: "It was love at first sight — we met in our English tuition class.",
          bn: "ইংরেজি টিউশনের ক্লাসে প্রথম দেখা — আর প্রথম দেখাতেই ভালোবাসা।",
        },
        photo: "",
      },
      {
        date: { en: "September 2025", bn: "সেপ্টেম্বর ২০২৫" },
        title: { en: "Families meet", bn: "দুই পরিবারের মিলন" },
        text: {
          en: "Our families came together and, with open hearts, gave their blessings to our journey.",
          bn: "দুই পরিবার একসাথে হলেন, আর খোলা মনে আশীর্বাদ জানালেন আমাদের পথচলায়।",
        },
        photo: "",
      },
      {
        date: { en: "June 2026", bn: "জুন ২০২৬" },
        title: { en: "The engagement", bn: "আশীর্বাদ ও বাগদান" },
        text: {
          en: "Surrounded by the love of our families, we made it official and promised each other forever.",
          bn: "পরিবারের ভালোবাসার মাঝে আশীর্বাদ ও বাগদানে আমরা একে অপরকে দিলাম চিরকালের প্রতিশ্রুতি।",
        },
        photo: "",
      },
      {
        date: { en: "February 2027", bn: "ফেব্রুয়ারি ২০২৭" },
        title: { en: "Forever begins", bn: "চিরকালের পথচলা শুরু" },
        text: {
          en: "A decade of love comes full circle as we begin our new life together — with your blessings.",
          bn: "দশ বছরের ভালোবাসা পূর্ণতা পাবে নতুন জীবনের শুভ সূচনায় — আপনাদের আশীর্বাদ নিয়ে।",
        },
        photo: "",
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  /*  Gallery — add photos like:                                        */
  /*  { src: "images/gallery/1.jpg", alt: { en: "...", bn: "..." },     */
  /*    width: 1200, height: 1600 }                                     */
  /*  While the list is empty, decorative placeholders are shown.       */
  /* ------------------------------------------------------------------ */
  gallery: {
    photos: [],
    placeholderCount: 8,
  },

  /* ------------------------------------------------------------------ */
  /*  Invitation message — "Your Presence is Requested" section         */
  /*  Each item in `paragraphs` is one paragraph. Add or remove freely. */
  /* ------------------------------------------------------------------ */
  invitation: {
    heading: { en: "Your Presence is Requested", bn: "সাদর আমন্ত্রণ" },
    paragraphs: [
      {
        en: "With immense joy and the divine blessings of the Almighty, we cordially invite you and your family to grace the auspicious occasion of the marriage of our beloved children.",
        bn: "পরম আনন্দে ও ঈশ্বরের অশেষ আশীর্বাদে, আমাদের প্রিয় সন্তানদের শুভ বিবাহ উপলক্ষে আপনাকে ও আপনার পরিবারকে সাদর আমন্ত্রণ জানাই।",
      },
      {
        en: "Your gracious presence and heartfelt blessings will make this celebration truly complete. We look forward to welcoming you as we begin this sacred journey together.",
        bn: "আপনাদের উপস্থিতি ও আন্তরিক আশীর্বাদেই এই উৎসব পূর্ণতা পাবে। এই পবিত্র যাত্রার শুভ সূচনায় আপনাদের সাদরে স্বাগত জানানোর অপেক্ষায় রইলাম।",
      },
    ],
    // Signed at the bottom. Leave empty to use the family names above.
    signature: { en: "", bn: "" },
  },

  /* ------------------------------------------------------------------ */
  /*  Contacts — a button is hidden while its phone number is empty     */
  /* ------------------------------------------------------------------ */
  contacts: [
    { id: "groom", role: { en: "Groom", bn: "বর" }, name: { en: "Chandan Banerjee", bn: "চন্দন ব্যানার্জী" }, phone: "" },
    { id: "bride", role: { en: "Bride", bn: "কনে" }, name: { en: "Isheetaa Seal", bn: "ঈশিতা শীল" }, phone: "" },
  ],
  // Used when a number is written without a country code (India = 91)
  defaultCountryCode: "91",

  /* ------------------------------------------------------------------ */
  /*  Background music — only use music you have the right to use.      */
  /*  Leave src empty to hide the music player.                         */
  /* ------------------------------------------------------------------ */
  music: {
    src: "", // e.g. "audio/shehnai.mp3"
    title: { en: "Wedding music", bn: "বিয়ের সুর" },
    credit: "", // e.g. "Composer name — licence"
    defaultVolume: 0.5,
    playWhenInvitationOpens: true, // starts only after the guest clicks "Open"
  },

  /* ------------------------------------------------------------------ */
  /*  Language                                                          */
  /* ------------------------------------------------------------------ */
  language: {
    default: "en", // "en" or "bn"
    available: ["en", "bn"],
  },
};

export default weddingConfig;
