// ============================================================
//  CONTENT — this is the only file you need to edit.
//  Photos are referred to by ID (their file name in images/lg without ".jpg").
// ============================================================

window.SITE = {
  // Browser-tab title. Kept plain while building; change it on the day, e.g. "Happy 50th, Appa!"
  pageTitle: "Happy 50th, Appa!",

  // ---------- Opening ----------
  date: "",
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
    { photo: "old-05", title: "Back of the class? Never." },
    { photo: "old-06", title: "Feet up, already a boss" },
    { photo: "old-07", title: "Taking it all in" },
    { photo: "old-08", title: "King of the logs" },
    { photo: "old-09", title: "Hard at work" },
    { photo: "old-10", title: "Always off exploring" },
    { photo: "dsc00489", title: "Birth of a father" },
    { photo: "img-20160801-121434", title: "London" },
    { photo: "img-20160802-130920", title: "Wimbledon" },
    { photo: "img-20160806-143235", title: "Angel of the North" },
    { photo: "20191227-153058", title: "King of the rocks" },
    { photo: "20211205-104335", title: "Behind the wheel, where he's happiest" },
    { photo: "20220101-164345", title: "Tea country" },
    { photo: "20220730-124039", title: "On top of the world" },
    { photo: "20220801-145408", title: "Hat on, no plans to slow down" },
    { photo: "20220707-140001", title: "Fifty going on fifteen" },
    { photo: "20230731-121755", title: "Professional napper" },
    { photo: "paraglide-2026", title: "Conquering the skies" },
    { photo: "img-20201017-135247", title: "And that smile. Still the same." },
  ],

  // ---------- 2. The family photo (tap a person) ----------
  // box  = [left, top, width, height] in % of the photo — the tappable area
  // chip = [x, y] in % of the photo — where the name label sits
  // video = their wish for Appa (opens from the envelope). Leave "" to show "arriving soon".
  // letter = optional picture shown next to the video (e.g. a handwritten note)
  family: {
    photo: "family-church",
    people: [
      {
        name: "Nathan", tag: "The eldest",
        box: [5, 12, 25, 78], chip: [21, 63],
        photos: ["dsc00581", "img-20160807-151928", "20190709-183610", "nathan-appa-hatta", "nathan-appa-car", "img20260928015128"],
        video: "media/people/nathan.mp4",
      },
      {
        name: "Leon", tag: "The middle one",
        box: [28, 15, 18, 72], chip: [38, 40],
        photos: ["dsc00489", "dsc00581", "img-20160801-220238", "leon-appa-rocks"],
        video: "media/people/leon.mp4",
      },
      {
        name: "Nikita", tag: "The youngest",
        box: [44.5, 31, 16.5, 60], chip: [53, 68],
        photos: [
          "img-20171011-191943", "img-20180131-221552", "img-20180825-153923", "20190819-140651",
          "20190511-125829", "20200428-193924", "20230708-131743", "20250606-164722",
        ],
        video: "media/people/nikita.mp4",
        letter: "media/people/nikita-letter.jpg",
      },
      {
        name: "Jincy", tag: "Partner in everything",
        box: [58, 20, 15.5, 68], chip: [66.5, 47],
        photos: [
          "20210821-133012", "img-20160802-160724", "img-20160806-173834", "20200805-191402",
          "img-2395", "img20260102111446", "img20260102140843", "img20260103140019",
        ],
        video: "media/people/jincy.mp4",
      },
    ],
  },

  // ---------- 3. All of us (scrolling wall) ----------
  // Every photo on the site EXCEPT the timeline photos above and these other solo shots of Appa.
  // (nathan-appa-hatta is left out so the wall is exactly 54 photos = full rows of 3 on phones and 6 on computers)
  everyoneExclude: ["20220102-102101", "20220102-103350", "nathan-appa-hatta"],

  // ---------- 4. The surprise at the end: wishes ----------
  // Videos play first, then the voice messages. "who" is only a note for you — it isn't shown.
  // Voice messages use media/wishes/voice.jpg as their picture until you add a "poster".
  wishes: {
    teaser: "One more thing…",
    intro: "Some people couldn't be there today, so they sent you these.",
    items: [
      { type: "video", src: "media/wishes/w5.mp4", poster: "media/wishes/w5.jpg", who: "Boy at the piano" },
      { type: "video", src: "media/wishes/w6.mp4", poster: "media/wishes/w6.jpg", who: "Little girl" },
      { type: "video", src: "media/wishes/w7.mp4", poster: "media/wishes/w7.jpg", who: "Woman, pink top" },
      { type: "video", src: "media/wishes/w8.mp4", poster: "media/wishes/w8.jpg", who: "Man, red t-shirt" },
      { type: "video", src: "media/wishes/w9.mp4", poster: "media/wishes/w9.jpg", who: "Young man, glasses" },
      { type: "video", src: "media/wishes/w3.mp4", poster: "media/wishes/w3.jpg", who: "Young man, green shirt" },
      { type: "video", src: "media/wishes/w1.mp4", poster: "media/wishes/w1.jpg", who: "Man, dark shirt" },
      { type: "video", src: "media/wishes/w11.mp4", poster: "media/wishes/w11.jpg", who: "Couple (WhatsApp 22.09.58)" },
      { type: "video", src: "media/wishes/w4.mp4", poster: "media/wishes/w4.jpg", who: "Elderly man" },
      { type: "video", src: "media/wishes/w2.mp4", poster: "media/wishes/w2.jpg", who: "Elderly lady" },
      { type: "video", src: "media/wishes/w12.mp4", poster: "media/wishes/w12.jpg", who: "Lady in red top (VID-20261129-WA0036)" },
      { type: "voice", src: "media/wishes/v1.m4a", who: "Voice note (2s) — WhatsApp Ptt 12.13.33" },
      { type: "voice", src: "media/wishes/v2.m4a", who: "Voice note (11s) — WhatsApp Audio 12.50.36" },
      { type: "voice", src: "media/wishes/v3.m4a", who: "Voice note (12s) — WhatsApp Audio 21.44.39" },
      { type: "voice", src: "media/wishes/v4.m4a", who: "Voice note (21s) — WhatsApp Audio 30 Nov 01.14.15" },
    ],
  },

  // ---------- Closing note ----------
  // The heading animates in; the photo pops out of the dot on the "i" in "fifty" and gets pinned.
  closing: {
    heading: "Here's to the next fifty",
    text: "Thank you for every adventure, every lesson and every laugh. We love you.",
    signOff: "With love, from all of us",
    photo: "fb-img-1720634515765",
  },
};
