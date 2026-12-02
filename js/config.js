// js/config.js — all editable content lives here.

// Extension of your video files, written EXACTLY like the file name on GitHub
// (GitHub Pages is case-sensitive: ".MP4" matches clip-01.MP4 in img/video/).
const VIDEO_EXT = ".MP4";

const SITE_CONFIG = {
  recipientName: "Fatima Zahra",
  displayName: "Fatima Zahra",
  nicknames: [
    { name: "Tabeeza", note: "Kelma khfifa bdat b da7ka w b9at las9a m3ana." },
    { name: "Fatoumy", note: "Smiytk b siba dyal kol nhar, fiha 7nana w 3afawiya." },
    { name: "Zelala", note: "Smiya kat7rrk kolchi, w 7ikaytha ghir binatna." },
    { name: "Al Marhouma", note: "Nokta dyalna ghir ana w nti li fahminha mzyan." }
  ],

  hero: {
    title: "Fatima Zahra",
    subtitle: "7ikaya bdat ghir b game w telifon.",
    cta: "Dkhol l 3alamha",
    image: "img/hero/hero.webp",
    video: ""
  },

  intro: "Kaynin 7ikayat kaybdaw b chi 7adat kbir, w kayna 7ikaytna li bdat b sa7b, nmra d telifon, w partie d Free Fire.",

  chapters: [
    { id: 1, date: "6 Avril 2020", title: "Salam, Free Fire",
      text: "Kont m7taj m3a mn nl3b, 3tani wa7d sa7bi nmrtek, w hnaya bdat l9issa.",
      media: [
        { type: "image", src: "img/gallery/01.webp", caption: "Mn hnaya bda kolchi." },
        { type: "video", src: "img/video/clip-01" + VIDEO_EXT, caption: "" }
      ] },
    { id: 2, date: "21 Mars 2021", title: "Awl Marra Tla9ina",
      text: "Mora 3am dyal l-ecrans w l-messageat, aji w gol fina w9afna f nfs lblassa.",
      media: [
        { type: "image", src: "img/gallery/02.webp", caption: "Lwa9i3 akhiran." },
        { type: "video", src: "img/video/clip-02" + VIDEO_EXT, caption: "" }
      ] },
    { id: 3, date: "2021 – 2023", title: "Snin Li Dazo",
      text: "Limti7anat, planat d sayef, match d coupe du monde kan khassni njawb fih, w ch3r sfer li khasso chapitre bohdo.",
      media: [
        { type: "image", src: "img/gallery/03.webp", caption: "Era d ch3r sfer." },
        { type: "video", src: "img/video/clip-03" + VIDEO_EXT, caption: "" }
      ] },
    { id: 4, date: "7 Mars 2024", title: "Rje3na Marra Khra",
      text: "Nharek 9bl Ramadan, rj3na l9ina tri9na mn jdid.",
      media: [
        { type: "image", src: "img/gallery/04.webp", caption: "3awda mn jdid." },
        { type: "video", src: "img/video/clip-04" + VIDEO_EXT, caption: "" }
      ] },
    { id: 5, date: "", title: "Mn Casa L Marrakech",
      text: "Ticket aller-retour, mdina kat7ma9 3liha, w safar ma ghaytsach mn lbal.",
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
    { type: "image", src: "img/gallery/10.webp", caption: "Chwiya d ljamal li kayb9a." },
    { type: "image", src: "img/gallery/11.webp", caption: "" },
    { type: "video", src: "img/video/clip-09" + VIDEO_EXT, caption: "" },
    { type: "image", src: "img/gallery/12.webp", caption: "Chi la7adat kaysta79o yb9aw." },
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
    greeting: "A Fatima Zahra,",
    body: [
      "Bghit ndir lik chi 7aja zwina b7alk, chi 7aja tgol dakchi li l-messageat ma 9drouch ywseloh b had l-i7sas.",
      "Mn game 3adi l ticket bin jouj mdon, b9iti part mohimma f 7ikaya ana b3da fr7an biha.",
      "Chokran 3la da7k, 3la siba, w 3la kol dikra katsta79 tetkheba."
    ],
    signature: "B kol ma3za,",
    signedBy: "Hamoudi"
  },

  proposal: {
    question: "Wash T9bli Tkouni M3a Hamoudi L-Abad?",
    subtitle: "A Fatima Zahra, smiytk ghadi tb9a dima zwina f 3ayni.",
    yesLabel: "Ah, bghit ❤️",
    thinkLabel: "Khalini nfkr fiha",
    yesMessage: "Iwa khalli had l-la7da tkoun bidaya zwina w m3aha kol khir.",
    yesSignature: "B kol 7ob w ma3za.",
    thinkMessage: "Khoudi ga3 lwa9t li bghiti, jawab b7al hada khasso ykoun dyalk nti w mn 9lbk.",
    backLabel: "Rje3 l so2al"
  },

  footerText: "Tsayb b lkhater, l Fatima Zahra."
};

window.SITE_CONFIG = SITE_CONFIG;
