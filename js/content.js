// ============================================================
//  CONTENT — this is the only file you need to edit.
//  Photos are referred to by ID (their file name in images/lg without ".jpg").
//  Lines marked  // EDIT  are guesses or placeholders to check.
// ============================================================

window.SITE = {
  // Browser-tab title. Kept plain while building; change it on the day, e.g. "Happy 50th, Appa!"
  pageTitle: "Hello",

  // ---------- Opening ----------
  date: "30 November",
  headline: "Happy 50th Birthday,",
  name: "Appa",
  intro: "Fifty looks good on you.",
  // Photos left out of the "50" mosaic (blurry / screenshots)
  mosaicExclude: ["screenshot-20230724-204804-facebook", "fb-img-1720634515765"],

  // ---------- 1. Through the years (card deck, oldest first) ----------
  years: [
    { photo: "old-01", title: "Where it all began" },
    { photo: "old-02", title: "School days" },
    { photo: "old-03", title: "Growing up" },
    { photo: "old-04", title: "Leaning into life" },
    { photo: "old-05", title: "Back of the class? Never." },       // EDIT
    { photo: "old-06", title: "Feet up, already a boss" },
    { photo: "old-07", title: "Taking it all in" },
    { photo: "old-08", title: "King of the logs" },
    { photo: "old-09", title: "Hard at work" },                    // EDIT
    { photo: "old-10", title: "Always off exploring" },
    { photo: "dsc00489", title: "And then, he became Appa" },
    { photo: "img-20160801-121434", title: "London", sub: "2016" },
    { photo: "img-20160802-130920", title: "Wimbledon", sub: "2016" },
    { photo: "img-20160806-143235", title: "Angel of the North", sub: "2016" },
    { photo: "20191227-153058", title: "King of the rocks", sub: "2019" },
    { photo: "20211205-104335", title: "Behind the wheel, where he's happiest", sub: "2021" },
    { photo: "20220101-164345", title: "Tea country", sub: "2022" },             // EDIT place?
    { photo: "20220730-124039", title: "On top of the world", sub: "2022" },
    { photo: "20220801-145408", title: "Hat on, no plans to slow down", sub: "2022" },
    { photo: "20220707-140001", title: "Still making a splash", sub: "2022" },
    { photo: "20230731-121755", title: "Professional napper", sub: "2023" },
    { photo: "img-20201017-135247", title: "And that smile. Still the same." },
  ],

  // ---------- 2. The family photo (tap a person) ----------
  // box  = [left, top, width, height] in % of the photo — the tappable area
  // chip = [x, y] in % of the photo — where the name label sits
  // video = their own video for Appa, e.g. "media/people/nathan.mp4" (shows a placeholder until added)
  family: {
    photo: "family-church",
    people: [
      {
        name: "Nathan", tag: "The eldest",
        box: [5, 12, 25, 78], chip: [21, 63],
        photos: ["dsc00489", "dsc00581", "20190709-183610", "img20260928015128"],
        video: "",
      },
      {
        name: "Leon", tag: "The middle one",
        box: [28, 15, 18, 72], chip: [38, 40],
        photos: ["dsc00581", "img-20160801-220238"],   // EDIT — add more of Leon & Appa
        video: "",
      },
      {
        name: "Nikita", tag: "The youngest",
        box: [44.5, 31, 16.5, 60], chip: [53, 68],
        photos: [
          "img-20171011-191943", "img-20180131-221552", "img-20180825-153923", "20190819-140651",
          "20190511-125829", "20200428-193924", "20230708-131743", "20250606-164722",
        ],
        video: "",
      },
      {
        name: "Jincy", tag: "Partner in everything",                      // EDIT tag
        box: [58, 20, 15.5, 68], chip: [66.5, 47],
        photos: [
          "20210821-133012", "img-20160802-160724", "img-20160806-173834", "20200805-191402",
          "img-2395", "img20260102111446", "img20260102140843", "img20260103140019",
        ],
        video: "",
      },
    ],
  },

  // ---------- 3. All of us (scrolling wall of every photo) ----------
  // "all" = every photo on the site. Or list IDs instead.
  everyone: "all",

  // ---------- 4. The surprise at the end: wishes ----------
  // Plays top to bottom. "who" is only a note for you — it isn't shown on the page.
  // Voice messages use media/wishes/voice.jpg as their picture until you add a "poster".
  wishes: {
    teaser: "One more thing…",
    intro: "Some people couldn't be there today, so they sent you these.",
    items: [
      { type: "video", src: "media/wishes/w5.mp4", poster: "media/wishes/w5.jpg", who: "Boy at the piano" },
      { type: "video", src: "media/wishes/w6.mp4", poster: "media/wishes/w6.jpg", who: "Little girl" },
      { type: "video", src: "media/wishes/w7.mp4", poster: "media/wishes/w7.jpg", who: "Woman, pink top" },
      { type: "video", src: "media/wishes/w8.mp4", poster: "media/wishes/w8.jpg", who: "Man, red t-shirt" },
      { type: "voice", src: "media/wishes/v1.m4a", who: "Voice note (2s) — WhatsApp Ptt 12.13.33" },
      { type: "video", src: "media/wishes/w9.mp4", poster: "media/wishes/w9.jpg", who: "Young man, glasses" },
      { type: "video", src: "media/wishes/w3.mp4", poster: "media/wishes/w3.jpg", who: "Young man, green shirt" },
      { type: "voice", src: "media/wishes/v2.m4a", who: "Voice note (11s) — WhatsApp Audio 12.50.36" },
      { type: "video", src: "media/wishes/w1.mp4", poster: "media/wishes/w1.jpg", who: "Man, dark shirt" },
      { type: "voice", src: "media/wishes/v3.m4a", who: "Voice note (12s) — WhatsApp Audio 21.44.39" },
      { type: "video", src: "media/wishes/w4.mp4", poster: "media/wishes/w4.jpg", who: "Elderly man" },
      { type: "video", src: "media/wishes/w2.mp4", poster: "media/wishes/w2.jpg", who: "Elderly lady" },
      { type: "video", src: "media/wishes/w10.mp4", poster: "media/wishes/w10.jpg", who: "Jincy & Nikita" },
    ],
  },

  // ---------- Closing note ----------
  closing: {
    heading: "Here's to the next fifty",
    text: "Thank you for every adventure, every lesson and every laugh. We love you.",
    signOff: "With love, from all of us",
    photo: "fb-img-1720634515765",
  },
};
