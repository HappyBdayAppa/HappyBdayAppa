// ============================================================
//  CONTENT — this is the only file you need to edit.
//  Photos are referred to by their ID (the file name in images/lg without ".jpg").
//  Lines marked  // EDIT  are guesses or placeholders to check.
// ============================================================

window.SITE = {
  // Browser-tab title. Kept plain while building; change it on the day, e.g. "Happy 50th, Dad!"
  pageTitle: "Hello",

  // ---------- Opening ----------
  date: "30 November",
  headline: "Happy 50th Birthday,",
  name: "Dad",
  intro: "Fifty years, countless adventures, and a family that adores you. This little corner of the internet is all yours.",
  // Photos left out of the "50" mosaic in the opening (blurry / screenshots)
  mosaicExclude: ["screenshot-20230724-204804-facebook", "fb-img-1720634515765"],

  // ---------- 1. Through the years (Dad on his own) ----------
  journey: [
    { photo: "img-20160801-121434", when: "London, 2016", caption: "Westminster, rucksack on, ready for anything." },
    { photo: "img-20160802-130920", when: "Wimbledon, 2016", caption: "Paying respects at the home of tennis." },
    { photo: "img-20160806-143235", when: "Angel of the North, 2016", caption: "Arms wide like the Angel. Ours is better." },
    { photo: "20191227-153058", when: "December 2019", caption: "King of the rocks." },                // EDIT place?
    { photo: "img-20201017-135247", when: "2020", caption: "That smile. Enough said." },
    { photo: "20211205-104335", when: "2021", caption: "Behind the wheel, where he's happiest." },       // EDIT
    { photo: "20220101-164345", when: "New Year's Day, 2022", caption: "Standing tall in tea country." }, // EDIT place?
    { photo: "20220730-124039", when: "Summer 2022", caption: "On top of the world." },
    { photo: "20220801-145408", when: "Summer 2022", caption: "Hat on, hills behind, no plans to slow down." },
    { photo: "20220707-140001", when: "2022", caption: "Fifty is just a number. Splashing is forever." },
    { photo: "20230731-121755", when: "2023", caption: "Professional napper, any seat, any vehicle." },
  ],

  // ---------- 2. The two of you (Dad & Mom) ----------
  mom: {
    feature: "20210821-133012",                    // Onam 2021 — the big photo
    featureCaption: "Onam, 2021",
    photos: [
      { photo: "img-20160802-160724", caption: "London, 2016" },
      { photo: "img-20160806-173834", caption: "By the lighthouse, 2016" },
      { photo: "20200805-191402", caption: "2020" },
      { photo: "img-2395", caption: "" },
      { photo: "img20260102111446", caption: "January 2026" },
      { photo: "img20260102140843", caption: "January 2026" },
      { photo: "img20260103113508-2", caption: "January 2026" },
      { photo: "img20260103140019", caption: "January 2026" },
    ],
    from: "Mom",
    message: "A message from Mom goes here. A few lines are plenty.",   // EDIT
  },

  // ---------- 3. Me & Dad (one panel per child) ----------
  // EDIT: names, and please check which photos belong to which son.
  kids: [
    {
      name: "Elder son",
      photos: ["dsc00489", "20190709-183610", "img20260928015128"],
      message: "Your message to Dad goes here.",
    },
    {
      name: "Younger son",
      photos: ["dsc00581", "img-20160801-220238", "img-20160807-151928", "screenshot-20230724-204804-facebook"],
      message: "Your message to Dad goes here.",
    },
    {
      name: "Daughter",
      photos: ["img-20171011-191943", "img-20180131-221552", "20190819-140651", "20200428-193924", "20230708-131743", "20250606-164722"],
      message: "Your message to Dad goes here.",
    },
  ],

  // ---------- 5. All of us (family gallery) ----------
  family: [
    "20191007-211326", "img-20160801-115948-2", "20200429-144220", "img-20160806-144006",
    "20200805-174858", "img20260102113635", "20211204-164225", "img-20160802-185056-edited",
    "20191227-153418", "img-20180227-203930", "img20251225141024-01", "20190318-233339-0",
    "20190427-082803", "20190511-125829", "20190629-130710", "20200805-174404",
    "20210417-182745", "img-20180825-153923",
  ],

  // ---------- 6. Good company (friends) ----------
  friends: [
    "20190913-145800", "img-20160803-144246", "img-2527", "20220707-135615",
    "img-20160801-105807", "20211008-172239",
  ],

  // ---------- 7. Things we love about you (flip cards) ----------
  loves: [
    { front: "That laugh",     back: "You can hear it from three rooms away, and it makes everyone else laugh too." },
    { front: "The dad jokes",  back: "Terrible. Every single one. We secretly love them." },
    { front: "The explorer",   back: "London, the mountains, the tea hills — you always find the next adventure." },
    { front: "Best advice",    back: "Replace with a saying he always repeats." },               // EDIT
    { front: "Always there",   back: "Every lift, every exam, every move. You never missed one." },
    { front: "An inside joke", back: "Something only the family will get." },                    // EDIT
  ],

  // ---------- The surprise at the end: wishes ----------
  // Plays top to bottom. "Play all" goes through every one in order.
  // EDIT: names + relations (the "from" values are just descriptions so you can tell who's who).
  // Voice message (for people who didn't send a video):
  //   { type: "voice", src: "media/wishes/v1.m4a", from: "Name", relation: "Aunt", photo: "" }
  //   photo is optional — a photo ID from images/, otherwise their initials are shown.
  wishes: {
    teaser: "One more thing…",
    intro: "Some people couldn't be there today, so they sent you these.",
    items: [
      { type: "video", src: "media/wishes/w5.mp4", poster: "media/wishes/w5.jpg", from: "Boy at the piano", relation: "" },
      { type: "video", src: "media/wishes/w6.mp4", poster: "media/wishes/w6.jpg", from: "Little girl", relation: "" },
      { type: "video", src: "media/wishes/w7.mp4", poster: "media/wishes/w7.jpg", from: "Woman, pink top", relation: "" },
      { type: "video", src: "media/wishes/w8.mp4", poster: "media/wishes/w8.jpg", from: "Man, red t-shirt", relation: "" },
      { type: "video", src: "media/wishes/w9.mp4", poster: "media/wishes/w9.jpg", from: "Young man, glasses", relation: "" },
      { type: "video", src: "media/wishes/w3.mp4", poster: "media/wishes/w3.jpg", from: "Young man, green shirt", relation: "" },
      { type: "video", src: "media/wishes/w1.mp4", poster: "media/wishes/w1.jpg", from: "Man, dark shirt", relation: "" },
      { type: "video", src: "media/wishes/w4.mp4", poster: "media/wishes/w4.jpg", from: "Elderly man", relation: "" },
      { type: "video", src: "media/wishes/w2.mp4", poster: "media/wishes/w2.jpg", from: "Elderly lady", relation: "" },
    ],
  },

  // ---------- Closing ----------
  closing: {
    heading: "Here's to the next fifty",
    text: "Thank you for every adventure, every lesson and every laugh. We love you.",
    signOff: "With love, from all of us",
    photo: "fb-img-1720634515765",
  },
};
