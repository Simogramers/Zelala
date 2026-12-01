// js/config.js — all editable content lives here.

// Extension of your video files, written EXACTLY like the file name on GitHub
// (GitHub Pages is case-sensitive: ".MP4" matches clip-01.MP4 in img/video/).
const VIDEO_EXT = ".MP4";

const SITE_CONFIG = {
  recipientName: "Fatima Zahra",
  displayName: "Fatima Zahra",
  nicknames: [
    { name: "Tabeeza", note: "Born from a playful word that stuck forever." },
    { name: "Fatoumy", note: "The soft, everyday version of her name." },
    { name: "Al Marhouma", note: "A joke only the two of us fully understand." }
  ],

  hero: {
    title: "FATIMA ZAHRA",
    subtitle: "A story that started with a game.",
    cta: "Enter Her World",
    image: "img/hero/hero.webp",
    video: ""
  },

  intro: "Some stories begin with a big moment. Ours began with a friend, a phone number, and a game of Free Fire.",

  chapters: [
    { id: 1, date: "6 April 2020", title: "Hello, Free Fire",
      text: "I needed someone to play with. A friend gave me your number. That was the beginning.",
      media: [
        { type: "image", src: "img/gallery/01.webp", caption: "Where it all started." },
        { type: "video", src: "img/video/clip-01" + VIDEO_EXT, caption: "" }
      ] },
    { id: 2, date: "21 March 2021", title: "The First Time We Met",
      text: "After a year of screens, we finally stood in the same place.",
      media: [
        { type: "image", src: "img/gallery/02.webp", caption: "Real life, finally." },
        { type: "video", src: "img/video/clip-02" + VIDEO_EXT, caption: "" }
      ] },
    { id: 3, date: "2021 – 2023", title: "The Years",
      text: "Exams, summer plans, a World Cup match I should have answered, and yellow hair that deserved its own chapter.",
      media: [
        { type: "image", src: "img/gallery/03.webp", caption: "Yellow hair era." },
        { type: "video", src: "img/video/clip-03" + VIDEO_EXT, caption: "" }
      ] },
    { id: 4, date: "7 March 2024", title: "Once Again",
      text: "One day before Ramadan, we found our way back.",
      media: [
        { type: "image", src: "img/gallery/04.webp", caption: "Back again." },
        { type: "video", src: "img/video/clip-04" + VIDEO_EXT, caption: "" }
      ] },
    { id: 5, date: "", title: "De Casablanca A Marrakesh",
      text: "One round-trip ticket. One city that is hers. One journey I will not forget.",
      media: [
        { type: "image", src: "img/gallery/05.webp", caption: "" },
        { type: "image", src: "img/gallery/06.webp", caption: "" },
        { type: "image", src: "img/gallery/07.webp", caption: "" },
        { type: "image", src: "img/gallery/08.webp", caption: "" },
        { type: "image", src: "img/gallery/09.webp", caption: "" },
        { type: "video", src: "img/video/clip-05" + VIDEO_EXT, caption: "" },
        { type: "video", src: "img/video/clip-06" + VIDEO_EXT, caption: "" },
        { type: "video", src: "img/video/clip-07" + VIDEO_EXT, caption: "" },
        { type: "video", src: "img/video/clip-08" + VIDEO_EXT, caption: "" }
      ] }
  ],

  gallery: [
    { type: "image", src: "img/gallery/10.webp", caption: "A little moment of beauty." },
    { type: "image", src: "img/gallery/11.webp", caption: "" },
    { type: "video", src: "img/video/clip-09" + VIDEO_EXT, caption: "" },
    { type: "image", src: "img/gallery/12.webp", caption: "Some moments deserve to stay." },
    { type: "image", src: "img/gallery/13.webp", caption: "" },
    { type: "image", src: "img/gallery/14.webp", caption: "" },
    { type: "video", src: "img/video/clip-10" + VIDEO_EXT, caption: "" },
    { type: "image", src: "img/gallery/15.webp", caption: "" },
    { type: "image", src: "img/gallery/16.webp", caption: "" },
    { type: "image", src: "img/gallery/17.webp", caption: "" },
    { type: "image", src: "img/gallery/18.webp", caption: "" },
    { type: "image", src: "img/gallery/19.webp", caption: "" }
  ],

  letter: {
    greeting: "Dear Fatima Zahra,",
    body: [
      "I wanted to make something beautiful for you, something that says what words in a chat never quite managed to say.",
      "From a random game to a ticket between two cities, you have been part of a story I am grateful for.",
      "Thank you for the laughter, the nicknames, and every memory worth keeping."
    ],
    signature: "With warmth,",
    signedBy: "Hamoudi"
  },

  proposal: {
    question: "Will You Marry Hamoudi?",
    subtitle: "Fatima Zahra, you will always be a beautiful name to me.",
    yesLabel: "Yes, I will ❤️",
    thinkLabel: "Let me think about it",
    yesMessage: "Then let this moment become a beautiful beginning.",
    yesSignature: "With all my warmth.",
    thinkMessage: "Take all the time you need. A meaningful answer should always be your own.",
    backLabel: "Back to the question"
  },

  footerText: "Made with care, for Fatima Zahra."
};

// Makes the settings readable by main.js, gallery.js, letter.js and proposal.js.
// (A top-level "const" is not attached to window automatically.)
window.SITE_CONFIG = SITE_CONFIG;
