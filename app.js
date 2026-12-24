// =========================================================
// Selamat Ulang Tahun Adeek Emaa - Full Interactive Logic
// =========================================================

const TRACKS = [
  {
    id: "hbd",
    title: "Selamat Ulang Tahun",
    artist: "Piano & Music Box Lembut",
    note: "Nada musik asli Selamat Ulang Tahun dari abangg untuk adeek emaa 🎂",
    theme: "peach-denim",
    themeLabel: "Peach Pink & Denim",
    swatch: "linear-gradient(135deg, #ff8e86, #5a82b0)",
    emoji: "🎂",
    ytId: null,
    ytUrl: "https://www.youtube.com/watch?v=IpFX2vq8HKw"
  },
  {
    id: "blue",
    title: "blue",
    artist: "yung kai",
    note: "Lagu lembut setelah ucapan ulang tahun — tenang & manis untuk sayangg 💙",
    theme: "denim-sky",
    themeLabel: "Denim Sky & Blush",
    swatch: "linear-gradient(135deg, #729bc4, #f3a6b8)",
    emoji: "💙",
    ytId: "IpFX2vq8HKw",
    ytUrl: "https://www.youtube.com/watch?v=IpFX2vq8HKw"
  },
  {
    id: "anti-hero",
    title: "Anti ∞ Hero",
    artist: "Mighfar Suganda",
    note: "Nuansa lavender lembut untuk menemani senyum manis adeek emaa 💜",
    theme: "lavender-rose",
    themeLabel: "Soft Lavender & Rose",
    swatch: "linear-gradient(135deg, #b89fd8, #e8a2b4)",
    emoji: "💜",
    ytId: "07qofDUkU3s",
    ytUrl: "https://www.youtube.com/watch?v=07qofDUkU3s"
  },
  {
    id: "dimas-m",
    title: "Sekarang Hingga Nanti Kita Tua",
    artist: "Dimas M",
    note: "Janji manis abangg dan adeek emaa dari sekarang hingga nanti kita tua 🍑",
    theme: "peach-cream",
    themeLabel: "Warm Peach & Cream",
    swatch: "linear-gradient(135deg, #f4a48e, #f7d9c4)",
    emoji: "🍑",
    ytId: "hT216xzA1Uk",
    ytUrl: "https://www.youtube.com/watch?v=hT216xzA1Uk"
  },
  {
    id: "aku-milikmu",
    title: "Aku Milikmu",
    artist: "Dewa 19",
    note: "Klasik romantis dengan warna dusty rose & mauve 🌸",
    theme: "cotton-candy",
    themeLabel: "Dusty Rose & Mauve",
    swatch: "linear-gradient(135deg, #e598b2, #b993c6)",
    emoji: "🌸",
    ytId: "OEjl0eHY1w8",
    ytUrl: "https://www.youtube.com/watch?v=OEjl0eHY1w8"
  },
  {
    id: "bersamamu",
    title: "Bersamamu",
    artist: "Jaz",
    note: "Bersama adeek emaa terasa paling indah, warna buttercream lembut 🌼",
    theme: "butter-blush",
    themeLabel: "Buttercream & Blush",
    swatch: "linear-gradient(135deg, #f2b5bd, #e2b86b)",
    emoji: "🌼",
    ytId: "D-VytLhH-KE",
    ytUrl: "https://www.youtube.com/watch?v=D-VytLhH-KE"
  },
  {
    id: "vierra",
    title: "Semua Tentangmu",
    artist: "Vierra",
    note: "Semua tentang sayangg selalu membekas di hati abangg — hijau lembut 🍵",
    theme: "soft-green",
    themeLabel: "Hijau Lembut (Matcha)",
    swatch: "linear-gradient(135deg, #82c49e, #b7e4c7)",
    emoji: "🍵",
    ytId: "AUnqW9vV-xg",
    ytUrl: "https://www.youtube.com/watch?v=AUnqW9vV-xg"
  }
];

const SNACK_MESSAGES = {
  dubai: [
    "🍪 Dubai Chewy Cookie hijau lembut ini manis banget, tapi masih kalah manis sama senyum adeek emaa!",
    "💚 Tiap gigitan pistachio kunafa ini ngingetin abangg betapa beruntungnya abangg punya sayangg.",
    "✨ Jangan lupa bahagia ya sayangg, abangg selalu pengen kasih hal-hal manis buat adeek emaa."
  ],
  eskrim: [
    "🍦 Es krim dingin aja langsung meleleh, sama kayak hati abangg tiap kali adeek emaa tersenyum!",
    "🍑 Manisnya es krim peach ini pas banget nemenin hari spesial sayangg.",
    "💖 Kalau adeek emaa lagi capek atau bad mood, bilang ke abangg ya, nanti abangg beliin es krim!"
  ],
  kripik: [
    "🔥 Keripik pedas ini renyah banget, kayak tawa adeek emaa yang selalu bikin suasana hidup!",
    "🌶️ Pedasnya boleh bikin kaget, tapi cinta abangg ke sayangg selalu tenang dan bikin nyaman.",
    "💕 Jangan makan pedas kebanyakan ya adeek emaa, abangg sayang banget sama kesehatan sayangg."
  ],
  seblak: [
    "🍲 Seblak hangat pedas gurih kesukaan adeek emaa! Semoga harimu selalu hangat kayak pelukan abangg.",
    "🥰 Kapan-kapan kita jajan seblak bareng lagi ya sayangg, abangg seneng banget liat adeek emaa lahap.",
    "🌟 Tetap semangat ya sayangg, habis makan seblak harus makin kuat ngejar mimpi adeek emaa!"
  ],
  hazelnut: [
    "🍫 Minuman coklat hazelnut yang lembut ini cocok banget buat sayangg yang hatinya sehangat cokelat.",
    "🤎 Semoga tiap teguk coklat hazelnut ini bikin pikiran adeek emaa tenang dan rileks selalu.",
    "💫 Abangg selalu bersyukur bisa nemenin hari-hari adeek emaa dengan rasa manis kayak gini."
  ],
  boba: [
    "🧋 Es boba segar buat adeek emaa! Biar energi sayangg penuh terus seharian ini.",
    "✨ Boba aja kenyal dan bikin nagih, apalagi momen-momen abangg bareng sayangg.",
    "💖 Minum yang segar dulu ya adeek emaa, abangg bangga banget sama semua usaha sayangg!"
  ]
};

const ROMANTIC_MESSAGES = [
  "Di antara banyaknya hal indah di dunia ini, senyum adeek emaa selalu menjadi favorit abangg yang tak pernah tergantikan.",
  "Terima kasih sudah hadir dan mengajarkan abangg bahwa kebahagiaan sederhana itu nyata—saat melihat sayangg tertawa.",
  "Setiap detik bersama adeek emaa adalah kenangan yang ingin terus abangg simpan rapi di ruang paling hangat dalam hati.",
  "Sayangg tidak perlu menjadi sempurna untuk dicintai; bagi abangg, adeek emaa yang apa adanya sudah lebih dari cukup.",
  "Semoga di usia barumu ini, mata adeek emaa selalu berbinar oleh hal-hal baik dan hati sayangg selalu dipeluk ketenangan.",
  "Kalau suatu hari sayangg merasa lelah, ingatlah ada abangg di sini yang selalu mendoakan yang terbaik untuk adeek emaa.",
  "Bersama sayangg, hal-hal biasa berubah menjadi cerita yang selalu ingin abangg ulang lagi dan lagi.",
  "Adeek emaa adalah alasan mengapa hari-hari biasa abangg terasa seperti perayaan kecil yang penuh warna.",
  "Tidak ada kata yang cukup panjang untuk menggambarkan betapa berharganya sayangg di hidup abangg.",
  "Tetaplah bersinar dengan cara adeek emaa sendiri, karena cahaya sayangg selalu membuat dunia abangg terasa lebih hangat.",
  "Jika waktu bisa dihentikan sejenak, abangg ingin menghentikannya tepat di momen saat adeek emaa tersenyum seperti ini.",
  "Semoga semua impian yang diam-diam sayangg bisikkan dalam doa, satu per satu datang menghampiri adeek emaa.",
  "Terima kasih sudah sabar, sudah kuat, dan sudah menjadi sosok paling lembut yang pernah abangg kenal.",
  "Setiap foto bersama adeek emaa adalah bukti bahwa abangg pernah sangat beruntung memiliki momen seindah ini.",
  "Di mana pun sayangg melangkah nanti, semoga langkah adeek emaa selalu ringan dan hati sayangg selalu merasa dicintai.",
  "Adeek emaa pantas mendapatkan cinta yang tenang, tulus, dan tidak pernah membuat sayangg meragukan diri sendiri.",
  "Hari ini bukan sekadar bertambahnya usia adeek emaa, tapi perayaan atas betapa berartinya keberadaan sayangg bagi abangg.",
  "Jatuh cinta pada adeek emaa adalah hal paling mudah yang pernah abangg lakukan, dan menjaga sayangg adalah hal yang selalu abangg inginkan.",
  "Semoga tawa di wajah adeek emaa hari ini bertahan hingga bertahun-tahun ke depan, tetap hangat dan tulus.",
  "Bersama sayangg, abangg belajar bahwa rumah bukan hanya tempat, melainkan adeek emaa yang membuat hati abangg aman.",
  "Jangan pernah takut melangkah ke depan; adeek emaa jauh lebih hebat dan lebih kuat dari yang sayangg kira.",
  "Setiap hari bersama adeek emaa terasa seperti hadiah kecil yang tidak pernah bosan abangg syukuri.",
  "Selamat ulang tahun, adeek emaa. Semoga abangg dan sayangg terus menumbuhkan lebih banyak kenangan manis seperti ini.",
  "Dari sekian banyak doa abangg hari ini, doa yang paling tulus adalah semoga sayangg selalu bahagia—selamanya."
];

const AUDIO_MEDIA = {
  hbd: "assets/hbd.wav",
  romantic: "assets/romantic.wav"
};

const MEDIA_ITEMS = [
  { type: "photo", driveId: "1yVGODgez3ZW13_kcbyd7rjt2XKO7zsJk", src: "https://drive.google.com/thumbnail?id=1yVGODgez3ZW13_kcbyd7rjt2XKO7zsJk&sz=w1600" },
  { type: "photo", driveId: "1nWVbZLyMcNTm8v5MM865sDjDjhfqdA5B", src: "https://drive.google.com/thumbnail?id=1nWVbZLyMcNTm8v5MM865sDjDjhfqdA5B&sz=w1600" },
  { type: "photo", driveId: "1553mCIs_56TwsOya9SIm3ySixxwB9yyY", src: "https://drive.google.com/thumbnail?id=1553mCIs_56TwsOya9SIm3ySixxwB9yyY&sz=w1600" },
  { type: "photo", driveId: "16ig3wTgz-41IWA5G5oj2rCqI-g_jqxAT", src: "https://drive.google.com/thumbnail?id=16ig3wTgz-41IWA5G5oj2rCqI-g_jqxAT&sz=w1600" },
  { type: "photo", driveId: "1_z8Kxv35TaeJ8zxxsjKK904BqQsvUe46", src: "https://drive.google.com/thumbnail?id=1_z8Kxv35TaeJ8zxxsjKK904BqQsvUe46&sz=w1600" },
  { type: "photo", driveId: "1-nYOkU7YqK2cm8PWgfLWQtvpM_Tw7zoA", src: "https://drive.google.com/thumbnail?id=1-nYOkU7YqK2cm8PWgfLWQtvpM_Tw7zoA&sz=w1600" },
  { type: "photo", driveId: "1bBwem7D8tlp5857MaEGjYsaFvlN_QWWb", src: "https://drive.google.com/thumbnail?id=1bBwem7D8tlp5857MaEGjYsaFvlN_QWWb&sz=w1600" },
  { type: "video", driveId: "11fVKktxTG-29dI1MYp2KRpxqPcQoJWt8", localSrc: "momen/WhatsApp Video 2026-12-23 at 10.46.54.mp4", src: "https://drive.google.com/uc?export=download&id=11fVKktxTG-29dI1MYp2KRpxqPcQoJWt8", caption: "Video momen indah abangg & adeek emaa 🎬" },
  { type: "video", driveId: "1hZE5x4txT4ZHyFBCLfCyiio1Pp1t90op", localSrc: "momen/WhatsApp Video 2026-12-23 at 10.46.55.mp4", src: "https://drive.google.com/uc?export=download&id=1hZE5x4txT4ZHyFBCLfCyiio1Pp1t90op", caption: "Momen gemas bersama sayangg 💫" },
  { type: "photo", driveId: "1vY4TmClmd-33WCfE4OvwoinumPD9-EUk", src: "https://drive.google.com/thumbnail?id=1vY4TmClmd-33WCfE4OvwoinumPD9-EUk&sz=w1600" },
  { type: "video", driveId: "1-rgQtNrxiVlaprhtwBapZ_aZhYfmVZGC", localSrc: "momen/WhatsApp Video 2026-12-23 at 10.46.57.mp4", src: "https://drive.google.com/uc?export=download&id=1-rgQtNrxiVlaprhtwBapZ_aZhYfmVZGC", caption: "Cerita manis yang abangg simpan 🎥" },
  { type: "video", driveId: "1WdXAQHeQyZiwyyEaGzonqD0qTNFCLN49", localSrc: "momen/WhatsApp Video 2026-12-23 at 10.47.00.mp4", src: "https://drive.google.com/uc?export=download&id=1WdXAQHeQyZiwyyEaGzonqD0qTNFCLN49", caption: "Kenangan spesial untuk adeek emaa ✨" },
  { type: "photo", driveId: "1-PL_E-gxsXGlyjutnq4y4kRTF-A-mcbj", src: "https://drive.google.com/thumbnail?id=1-PL_E-gxsXGlyjutnq4y4kRTF-A-mcbj&sz=w1600" },
  { type: "photo", driveId: "1KKk-SYMkbq5ySm0J0szq-IMGcCPy47aI", src: "https://drive.google.com/thumbnail?id=1KKk-SYMkbq5ySm0J0szq-IMGcCPy47aI&sz=w1600" },
  { type: "photo", driveId: "1YHTMqGFc6KfiJ0VuPG3F_s9BAq4k9EEf", src: "https://drive.google.com/thumbnail?id=1YHTMqGFc6KfiJ0VuPG3F_s9BAq4k9EEf&sz=w1600" },
  { type: "photo", driveId: "197W4Q6z84snR7UlE9WnjgbFng6L08Nai", src: "https://drive.google.com/thumbnail?id=197W4Q6z84snR7UlE9WnjgbFng6L08Nai&sz=w1600" },
  { type: "photo", driveId: "1NCt4mBNHq_oweDELhfVqmHad9wfo5n_H", src: "https://drive.google.com/thumbnail?id=1NCt4mBNHq_oweDELhfVqmHad9wfo5n_H&sz=w1600" },
  { type: "photo", driveId: "1LA5DZCT2UjnQk6rYQDi4whnEqa0t1Dsj", src: "https://drive.google.com/thumbnail?id=1LA5DZCT2UjnQk6rYQDi4whnEqa0t1Dsj&sz=w1600" },
  { type: "photo", driveId: "1k_UuOEjaxTDDLQeCu6XarcTeAUcQPp0v", src: "https://drive.google.com/thumbnail?id=1k_UuOEjaxTDDLQeCu6XarcTeAUcQPp0v&sz=w1600" },
  { type: "photo", driveId: "1m2X30OP7Q9-6FxVkRuCUxQcUUS1H_gP7", src: "https://drive.google.com/thumbnail?id=1m2X30OP7Q9-6FxVkRuCUxQcUUS1H_gP7&sz=w1600" },
  { type: "photo", driveId: "1TNayuLTMMeScdck5xjHW4vkLAnPcNLxW", src: "https://drive.google.com/thumbnail?id=1TNayuLTMMeScdck5xjHW4vkLAnPcNLxW&sz=w1600" },
  { type: "photo", driveId: "1jbtWR2z8tyEwlaiAzQyymai6w4vcw6BQ", src: "https://drive.google.com/thumbnail?id=1jbtWR2z8tyEwlaiAzQyymai6w4vcw6BQ&sz=w1600" },
  { type: "photo", driveId: "1QfcBNy8QRnNK4tvQ_FX8m673H7gR-k6q", src: "https://drive.google.com/thumbnail?id=1QfcBNy8QRnNK4tvQ_FX8m673H7gR-k6q&sz=w1600" },
  { type: "photo", driveId: "1euF2adifvV4nnmfmzOGYdX8zFiVo1DBU", src: "https://drive.google.com/thumbnail?id=1euF2adifvV4nnmfmzOGYdX8zFiVo1DBU&sz=w1600" },
  { type: "photo", driveId: "1JmAJXRlmkFx5q0HC3dmsl1DhOJ2G8Lf2", src: "https://drive.google.com/thumbnail?id=1JmAJXRlmkFx5q0HC3dmsl1DhOJ2G8Lf2&sz=w1600" },
  { type: "photo", driveId: "1FDYTWRTTSYLk942EvHXI3-eOnPeXn1Ii", src: "https://drive.google.com/thumbnail?id=1FDYTWRTTSYLk942EvHXI3-eOnPeXn1Ii&sz=w1600" }
];

// State
let currentTrackIndex = 0;
let isPlaying = false;
let activeMediaElement = null;
let audioCtx = null;
let currentFilter = "photo";
let lightboxIndex = 0;
const snackCounts = { dubai: 0, eskrim: 0, kripik: 0, seblak: 0, hazelnut: 0, boba: 0 };

// DOM Elements
const introScreen = document.getElementById("intro-screen");
const mainContent = document.getElementById("main-content");
const btnOpen = document.getElementById("btn-open");
const hbdAudio = document.getElementById("hbd-audio");
const romanticAudio = document.getElementById("romantic-audio");
const visibleAudioMirror = document.getElementById("visible-audio-mirror");
const btnPianoBg = document.getElementById("btn-piano-bg");
const btnPlayPause = document.getElementById("btn-play-pause");
const btnMainPlay = document.getElementById("btn-main-play");
const btnSkipBlue = document.getElementById("btn-skip-blue");
const btnPrev = document.getElementById("btn-prev");
const btnNext = document.getElementById("btn-next");
const btnYtLink = document.getElementById("btn-yt-link");
const vinylDisc = document.getElementById("vinyl-disc");
const miniSongTitle = document.getElementById("mini-song-title");
const trackTitle = document.getElementById("track-title");
const trackArtist = document.getElementById("track-artist");
const trackNote = document.getElementById("track-note");
const localMp3Input = document.getElementById("local-mp3-input");
const localMp3Row = document.getElementById("local-mp3-row");
const musicVideoPlayer = document.getElementById("music-video-player");
const videoPlaybackNote = document.getElementById("video-playback-note");
const nativeAudioBar = document.getElementById("native-audio-bar");
const playlistList = document.getElementById("playlist-list");
const CUSTOM_TRACK_MEDIA = {
  "blue": {
    url: encodeURI("musik/yung kai - blue (official music video) (1).mp4") + "?v=playlist-video-assets-3",
    audioUrl: "assets/music/blue.mp3",
    posterUrl: "assets/video-posters/blue.jpg",
    isVideo: true
  },
  "anti-hero": {
    url: encodeURI("musik/Mighfar Suganda - Anti ∞ Hero (Official Lyric Video).mp4") + "?v=playlist-video-assets-3",
    audioUrl: "assets/music/anti-hero.mp3",
    posterUrl: "assets/video-posters/anti-hero.jpg",
    isVideo: true
  },
  "dimas-m": {
    url: encodeURI("musik/Sekarang Hingga Nanti Kita Tua - Dimas M.mp4") + "?v=playlist-video-assets-3",
    audioUrl: "assets/music/dimas-m.mp3",
    posterUrl: "assets/video-posters/dimas-m.jpg",
    isVideo: true
  },
  "aku-milikmu": {
    url: encodeURI("musik/Aku Milikmu - Dewa 19 (Lyrics Video).mp4") + "?v=playlist-video-assets-3",
    audioUrl: "assets/music/aku-milikmu.mp3",
    posterUrl: "assets/video-posters/aku-milikmu.jpg",
    isVideo: true
  },
  "bersamamu": {
    url: encodeURI("musik/Jaz - Bersamamu (Official Lyric Video).mp4") + "?v=playlist-video-assets-3",
    audioUrl: "assets/music/bersamamu.mp3",
    posterUrl: "assets/video-posters/bersamamu.jpg",
    isVideo: true
  },
  "vierra": {
    url: encodeURI("musik/Vierra - Semua Tentangmu (Remastered Audio).mp4") + "?v=playlist-video-assets-3",
    audioUrl: "assets/music/vierra.mp3",
    posterUrl: "assets/video-posters/vierra.jpg",
    isVideo: true
  }
};
const snackMessageBanner = document.getElementById("snack-message-banner");
const galleryGrid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("lightbox");
const lbContent = document.getElementById("lb-content");

function ensureAudioCtx() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// =========================================================
// 1. REAL HAPPY BIRTHDAY WAV + PIANO FALLBACK + YOUTUBE PLAYER
// =========================================================
let pianoBgOn = false;

function togglePianoBg(forceState = null) {
  pianoBgOn = forceState !== null ? forceState : !pianoBgOn;
  btnPianoBg.textContent = pianoBgOn ? "🎹 Piano Lembut: ON" : "🎹 Piano Lembut: OFF";
  if (pianoBgOn) {
    romanticAudio.volume = 0.65;
    romanticAudio.play().catch(() => startRomanticVideoMusic());
  } else {
    romanticAudio.pause();
    stopRomanticVideoMusic();
  }
}

btnPianoBg.addEventListener("click", () => togglePianoBg());

function advanceAfterTrackEnds(event) {
  if (event.currentTarget === activeMediaElement) {
    nextTrack();
  }
}

[hbdAudio, visibleAudioMirror, musicVideoPlayer].forEach((media) => {
  if (media) {
    media.addEventListener("ended", advanceAfterTrackEnds);
    media.addEventListener("play", syncActiveMediaState);
    media.addEventListener("pause", syncActiveMediaState);
    if (media === musicVideoPlayer) {
      media.addEventListener("playing", () => videoPlaybackNote.classList.add("hidden"));
    }
  }
});

function syncActiveMediaState(event) {
  if (event.currentTarget !== activeMediaElement) return;
  isPlaying = !event.currentTarget.paused && !event.currentTarget.ended;
  updatePlayUi();
}

function renderYouTubeEmbed(track) {
  ytPlaceholder.classList.add("hidden");
  const holder = document.getElementById("yt-player");
  if (!holder) return;
  const originParam =
    window.location.protocol.startsWith("http")
      ? `&origin=${encodeURIComponent(window.location.origin)}`
      : "";
  holder.innerHTML = `
    <iframe
      id="yt-iframe"
      width="100%"
      height="100%"
      src="https://www.youtube.com/embed/${track.ytId}?autoplay=1&rel=0&playsinline=1${originParam}"
      title="${track.title}"
      frameborder="0"
      referrerpolicy="strict-origin-when-cross-origin"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      allowfullscreen>
    </iframe>
  `;
}

async function loadMusicFilesFromPython() {
  try {
    const res = await fetch("/api/music-files", { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      Object.assign(CUSTOM_TRACK_MEDIA, data);
      updateUploadRowVisibility();
      // Jika lagu yang sedang aktif sudah punya file tersimpan permanen, langsung muat
      const activeTrack = TRACKS[currentTrackIndex];
      if (activeTrack && CUSTOM_TRACK_MEDIA[activeTrack.id]) {
        selectTrack(currentTrackIndex, isPlaying);
      }
    }
  } catch (e) {}
}

function updateUploadRowVisibility() {
  const track = TRACKS[currentTrackIndex];
  if (!localMp3Row) return;
  if (CUSTOM_TRACK_MEDIA[track.id]) {
    localMp3Row.classList.add("hidden");
  } else {
    localMp3Row.classList.remove("hidden");
  }
}

if (localMp3Input) {
  localMp3Input.addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const track = TRACKS[currentTrackIndex];
    const isVideo = file.type.startsWith("video/") || /\.(mp4|webm|mov)$/i.test(file.name);
    let mediaUrl = URL.createObjectURL(file);

    try {
      const res = await fetch(
        `/api/upload-music?trackId=${encodeURIComponent(track.id)}&filename=${encodeURIComponent(file.name)}`,
        { method: "POST", body: file }
      );
      if (res.ok) {
        const saved = await res.json();
        if (saved.url) mediaUrl = saved.url;
      }
    } catch (err) {}

    CUSTOM_TRACK_MEDIA[track.id] = { url: mediaUrl, isVideo };
    updateUploadRowVisibility();
    selectTrack(currentTrackIndex, true);
    localMp3Input.value = "";
  });
}

// =========================================================
// 2. PLAYLIST & THEME SWITCHING
// =========================================================
function applyTheme(themeName) {
  document.body.setAttribute("data-theme", themeName);
}

function renderPlaylist() {
  playlistList.innerHTML = "";
  TRACKS.forEach((track, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `playlist-item ${idx === currentTrackIndex ? "active" : ""}`;
    btn.innerHTML = `
      <div class="playlist-left">
        <div class="playlist-swatch" style="background: ${track.swatch};">${track.emoji}</div>
        <div>
          <div class="playlist-title">${track.title}</div>
          <div class="playlist-artist">${track.artist}</div>
        </div>
      </div>
    `;
    btn.addEventListener("click", () => selectTrack(idx, true));
    playlistList.appendChild(btn);
  });
}

function updatePlayUi() {
  btnPlayPause.textContent = isPlaying ? "⏸" : "▶";
  btnMainPlay.textContent = isPlaying ? "⏸ Jeda Musik" : "▶ Putar Musik";
  vinylDisc.classList.toggle("spinning", isPlaying);
}

function handleAudioPlaybackError(error) {
  isPlaying = false;
  updatePlayUi();
  trackNote.textContent = "Audio gagal diputar. Coba tekan Putar lagi atau periksa koneksi.";
  console.error("Audio playback failed:", error);
}

function handleVideoPlaybackError(error) {
  activeMediaElement = null;
  isPlaying = false;
  updatePlayUi();
  if (videoPlaybackNote) {
    videoPlaybackNote.textContent = "Video playlist tidak dapat diputar. Periksa koneksi atau file musik.";
    videoPlaybackNote.classList.remove("hidden");
  }
  console.error("Video playback failed:", error);
}

function selectTrack(index, autoPlay = true) {
  currentTrackIndex = (index + TRACKS.length) % TRACKS.length;
  const track = TRACKS[currentTrackIndex];
  const mediaForTrack = CUSTOM_TRACK_MEDIA[track.id];
  activeMediaElement = null;
  if (autoPlay && mediaForTrack && mediaForTrack.isVideo) {
    switchTab("playlist-view");
  }

  applyTheme(track.theme);
  miniSongTitle.textContent = `${track.title} - ${track.artist}`;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  trackNote.textContent = track.note;
  btnYtLink.href = track.ytUrl;

  // Arrow buttons & counter for Momen full-width slider
const momenViewport = document.getElementById("momen-viewport");
const momenPrevBtn = document.getElementById("momen-prev");
const momenNextBtn = document.getElementById("momen-next");
const momenCounterEl = document.getElementById("momen-counter");

function updateMomenCounter() {
  if (!momenViewport || !momenCounterEl) return;
  const w = momenViewport.clientWidth || 1;
  const total = Math.max(1, getFilteredMedia().length);
  const current = Math.min(total, Math.max(1, Math.round(momenViewport.scrollLeft / w) + 1));
  momenCounterEl.textContent = `${current} / ${total}`;
}

let momenDidDrag = false;

if (momenViewport) {
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let startIdx = 0;

  momenViewport.addEventListener("mousedown", (e) => {
    if (e.target.closest("video")) return;
    isDragging = true;
    momenDidDrag = false;
    startX = e.pageX;
    startScrollLeft = momenViewport.scrollLeft;
    startIdx = getCurrentMomenIdx();
    momenViewport.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 8) momenDidDrag = true;
    momenViewport.scrollLeft = startScrollLeft - dx;
  });

  window.addEventListener("mouseup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    momenViewport.classList.remove("is-dragging");
    const dx = e.pageX - startX;
    if (dx < -45) {
      goToMomenIndex(startIdx + 1);
    } else if (dx > 45) {
      goToMomenIndex(startIdx - 1);
    } else {
      goToMomenIndex(startIdx);
    }
    setTimeout(() => { momenDidDrag = false; }, 60);
  });

  momenViewport.addEventListener("scroll", updateMomenCounter);
}

function getCurrentMomenIdx() {
  if (!momenViewport) return 0;
  const w = momenViewport.clientWidth || 1;
  return Math.round(momenViewport.scrollLeft / w);
}

function goToMomenIndex(idx) {
  if (!momenViewport) return;
  const total = Math.max(1, getFilteredMedia().length);
  const clamped = Math.max(0, Math.min(total - 1, idx));
  momenViewport.scrollTo({ left: clamped * momenViewport.clientWidth, behavior: "smooth" });
  if (momenCounterEl) momenCounterEl.textContent = `${clamped + 1} / ${total}`;
}

if (momenPrevBtn && momenViewport) {
  momenPrevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    goToMomenIndex(getCurrentMomenIdx() - 1);
  });
}

if (momenNextBtn && momenViewport) {
  momenNextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    goToMomenIndex(getCurrentMomenIdx() + 1);
  });
}

// Clickable Capybaras & Zoro side companions
const charToast = document.getElementById("char-toast");
let charToastTimer = null;
document.querySelectorAll(".clickable-char").forEach((btn) => {
  btn.addEventListener("click", () => {
    const msg = btn.dataset.charMsg;
    if (!msg || !charToast) return;
    charToast.textContent = msg;
    charToast.classList.remove("hidden");
    if (charToastTimer) clearTimeout(charToastTimer);
    charToastTimer = setTimeout(() => charToast.classList.add("hidden"), 3800);
  });
});

renderPlaylist();
  updateUploadRowVisibility();

  if (autoPlay) {
    isPlaying = true;
    updatePlayUi();
    // Pastikan tidak pernah ada suara ganda (piano/synth dimatikan saat ganti lagu)
    if (romanticAudio) romanticAudio.pause();
    pianoBgOn = false;
    if (btnPianoBg) btnPianoBg.textContent = "🎹 Piano Lembut: OFF";
    stopRomanticVideoMusic();

    const custom = CUSTOM_TRACK_MEDIA[track.id];
    if (videoPlaybackNote) videoPlaybackNote.classList.add("hidden");
    if (custom && custom.isVideo && musicVideoPlayer) {
      const separateAudioUrl = custom.audioUrl;
      const hasSeparateAudio = Boolean(separateAudioUrl && visibleAudioMirror);
      if (visibleAudioMirror) visibleAudioMirror.pause();
      activeMediaElement = hasSeparateAudio ? visibleAudioMirror : musicVideoPlayer;
      if (nativeAudioBar) nativeAudioBar.classList.add("hidden");
      musicVideoPlayer.muted = hasSeparateAudio;
      musicVideoPlayer.controls = !hasSeparateAudio;
      musicVideoPlayer.autoplay = true;
      musicVideoPlayer.poster = custom.posterUrl;
      musicVideoPlayer.classList.remove("hidden");
      if (musicVideoPlayer.src !== custom.url) {
        musicVideoPlayer.src = custom.url;
      }
      musicVideoPlayer.onerror = () => {
        if (TRACKS[currentTrackIndex] === track) {
          if (hasSeparateAudio) {
            videoPlaybackNote.textContent = "Video gagal dimuat; musik tetap diputar.";
            videoPlaybackNote.classList.remove("hidden");
            console.error("Playlist video could not be loaded.");
          } else {
            handleVideoPlaybackError(new Error("Playlist video could not be loaded."));
          }
        }
      };
      musicVideoPlayer.currentTime = 0;
      const videoPlayRequest = musicVideoPlayer.play();
      if (hasSeparateAudio) {
        visibleAudioMirror.src = separateAudioUrl;
        visibleAudioMirror.loop = false;
        visibleAudioMirror.currentTime = 0;
        visibleAudioMirror.play().catch(handleAudioPlaybackError);
      }
      videoPlayRequest.catch((error) => {
        if (TRACKS[currentTrackIndex] !== track) return;
        if (hasSeparateAudio) {
          musicVideoPlayer.controls = true;
          videoPlaybackNote.textContent = "Tekan putar pada video jika browser memblokir pemutaran otomatis.";
          videoPlaybackNote.classList.remove("hidden");
          console.warn("Playlist video autoplay was blocked; manual playback is available.", error);
        } else {
          handleVideoPlaybackError(error);
        }
      });
      return;
    }

    if (musicVideoPlayer) {
      musicVideoPlayer.pause();
      musicVideoPlayer.classList.add("hidden");
      musicVideoPlayer.muted = false;
      musicVideoPlayer.controls = true;
      musicVideoPlayer.autoplay = false;
    }
    if (nativeAudioBar) nativeAudioBar.classList.remove("hidden");

    const targetSrc = custom ? custom.url : (track.id === "hbd" ? AUDIO_MEDIA.hbd : AUDIO_MEDIA.romantic);
    if (visibleAudioMirror) {
      if (!visibleAudioMirror.src.endsWith(targetSrc)) {
        visibleAudioMirror.src = targetSrc;
      }
      visibleAudioMirror.loop = false;
      visibleAudioMirror.currentTime = 0;
      activeMediaElement = visibleAudioMirror;
      visibleAudioMirror.play().catch(handleAudioPlaybackError);
    } else {
      hbdAudio.src = targetSrc;
      hbdAudio.loop = false;
      hbdAudio.currentTime = 0;
      activeMediaElement = hbdAudio;
      hbdAudio.play().catch(handleAudioPlaybackError);
    }
  }
}

function togglePlayPause() {
  const track = TRACKS[currentTrackIndex];
  const custom = CUSTOM_TRACK_MEDIA[track.id];
  const shouldPlay = !isPlaying;
  if (shouldPlay && custom && custom.isVideo) {
    switchTab("playlist-view");
  }
  isPlaying = shouldPlay;
  updatePlayUi();

  if (isPlaying) {
    if (romanticAudio) romanticAudio.pause();
    stopRomanticVideoMusic();
    if (custom && custom.isVideo && musicVideoPlayer) {
      const videoPlayRequest = musicVideoPlayer.play();
      if (custom.audioUrl && visibleAudioMirror) {
        visibleAudioMirror.play().catch(handleAudioPlaybackError);
      }
      videoPlayRequest.catch((error) => {
        if (TRACKS[currentTrackIndex] !== track || !isPlaying) return;
        if (custom.audioUrl && visibleAudioMirror) {
          musicVideoPlayer.controls = true;
          videoPlaybackNote.textContent = "Tekan putar pada video jika browser memblokir pemutaran otomatis.";
          videoPlaybackNote.classList.remove("hidden");
          console.warn("Playlist video autoplay was blocked; manual playback is available.", error);
        } else {
          handleVideoPlaybackError(error);
        }
      });
    } else if (visibleAudioMirror) {
      visibleAudioMirror.play().catch(handleAudioPlaybackError);
    } else {
      hbdAudio.play().catch(handleAudioPlaybackError);
    }
  } else {
    if (musicVideoPlayer) musicVideoPlayer.pause();
    if (visibleAudioMirror) visibleAudioMirror.pause();
    hbdAudio.pause();
    if (romanticAudio) romanticAudio.pause();
    stopRomanticVideoMusic();
  }
}

function nextTrack() { selectTrack(currentTrackIndex + 1, true); }
function prevTrack() { selectTrack(currentTrackIndex - 1, true); }

// =========================================================
// 3. CONFETTI ANIMATION
// =========================================================
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#FF8E86", "#5A82B0", "#A8D5BA", "#FFD6CE", "#E8A0BF", "#FDE49E"];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height * 0.6,
    w: 7 + Math.random() * 6,
    h: 5 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    vx: (Math.random() - 0.5) * 3,
    vy: 2.5 + Math.random() * 3.5,
    rot: Math.random() * 360,
    vrot: (Math.random() - 0.5) * 8
  }));

  let frame = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vrot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 210) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  tick();
}

// =========================================================
// 4. DUBAI & JAJANAN INTERACTION (6 SNACKS)
// =========================================================
document.querySelectorAll(".snack-card").forEach((card) => {
  card.addEventListener("click", () => {
    const key = card.dataset.snack;
    snackCounts[key] = (snackCounts[key] || 0) + 1;
    const countEl = document.getElementById(`count-${key}`);
    if (countEl) countEl.textContent = snackCounts[key];

    const msgs = SNACK_MESSAGES[key] || [];
    if (msgs.length > 0) {
      const msg = msgs[(snackCounts[key] - 1) % msgs.length];
      snackMessageBanner.textContent = msg;
    }
  });
});

// =========================================================
// 5. 3D FLIP BIG GALLERY & SILENT VIDEO WITH CALM MUSIC
// =========================================================
let videoMusicTimer = null;
let isVideoMusicPlaying = false;

const ROMANTIC_VIDEO_CHORDS = [
  [261.63, 329.63, 392.00, 493.88],
  [220.00, 261.63, 329.63, 392.00],
  [174.61, 220.00, 261.63, 349.23],
  [196.00, 246.94, 293.66, 392.00]
];

function playCalmChord(freqs) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  freqs.forEach((f, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(f, now + i * 0.14);

    gain.gain.setValueAtTime(0.0008, now + i * 0.14);
    gain.gain.exponentialRampToValueAtTime(0.055, now + i * 0.14 + 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.14 + 2.6);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.14);
    osc.stop(now + i * 0.14 + 2.7);
  });
}

function startRomanticVideoMusic() {
  if (isVideoMusicPlaying) return;
  ensureAudioCtx();
  isVideoMusicPlaying = true;
  let step = 0;
  playCalmChord(ROMANTIC_VIDEO_CHORDS[step % ROMANTIC_VIDEO_CHORDS.length]);
  videoMusicTimer = setInterval(() => {
    step++;
    playCalmChord(ROMANTIC_VIDEO_CHORDS[step % ROMANTIC_VIDEO_CHORDS.length]);
  }, 2400);
}

function stopRomanticVideoMusic() {
  isVideoMusicPlaying = false;
  if (videoMusicTimer) {
    clearInterval(videoMusicTimer);
    videoMusicTimer = null;
  }
}

function ensurePlaylistMusicOnMomentClick() {
  // Hanya putar lagu playlist jika belum ada musik yang berjalan (tidak dobel dengan piano)
  if (!isPlaying) {
    selectTrack(1, true);
  }
}

function attachSilentVideoWithMusic(videoEl) {
  videoEl.muted = true;
  videoEl.volume = 0;
  videoEl.addEventListener("volumechange", () => {
    if (!videoEl.muted || videoEl.volume > 0) {
      videoEl.muted = true;
      videoEl.volume = 0;
    }
  });
  videoEl.addEventListener("play", () => {
    ensurePlaylistMusicOnMomentClick();
  });
}

function getFilteredMedia() {
  if (currentFilter === "all") return MEDIA_ITEMS;
  return MEDIA_ITEMS.filter((item) => item.type === currentFilter);
}

function renderGallery() {
  const items = getFilteredMedia();
  galleryGrid.innerHTML = "";
  let photoMsgIdx = 0;

  items.forEach((item, idx) => {
    const src = item.localSrc ? encodeURI(item.localSrc) : item.src;

    if (item.type === "video") {
      const card = document.createElement("div");
      card.className = "polaroid";
      card.innerHTML = `
        <div class="polaroid-media">
          <video src="${src}" controls muted playsinline preload="none"></video>
        </div>
      `;
      attachSilentVideoWithMusic(card.querySelector("video"));
      galleryGrid.appendChild(card);
      return;
    }

    const romanticText = ROMANTIC_MESSAGES[photoMsgIdx % ROMANTIC_MESSAGES.length];
    photoMsgIdx++;

    const flipCard = document.createElement("div");
    flipCard.className = "flip-card";
    flipCard.innerHTML = `
      <div class="flip-card-inner">
        <div class="flip-face flip-front">
          <button class="zoom-btn" type="button" title="Perbesar foto">🔍</button>
          <div class="polaroid-media">
            <img src="${src}" alt="Momen spesial bersama adeek emaa" loading="lazy" decoding="async" />
          </div>
          <div class="flip-hint">💌 Klik foto besar ini untuk baca pesan abangg di belakangnya</div>
        </div>
        <div class="flip-face flip-back">
          <div class="flip-back-heart">💖</div>
          <p class="flip-back-msg">${romanticText}</p>
          <span class="flip-back-tap">↻ Klik lagi untuk melihat foto</span>
        </div>
      </div>
    `;

    flipCard.querySelector(".zoom-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      openLightbox(idx);
    });

    flipCard.addEventListener("click", () => {
      if (momenDidDrag) return;
      flipCard.classList.toggle("is-flipped");
      ensurePlaylistMusicOnMomentClick();
    });

    galleryGrid.appendChild(flipCard);
  });
  updateMomenCounter();
}

function openLightbox(idx) {
  const items = getFilteredMedia();
  lightboxIndex = (idx + items.length) % items.length;
  const item = items[lightboxIndex];
  const src = item.localSrc ? encodeURI(item.localSrc) : item.src;

  if (item.type === "video") {
    lbContent.innerHTML = `<video src="${src}" controls muted autoplay playsinline></video>`;
    attachSilentVideoWithMusic(lbContent.querySelector("video"));
    startRomanticVideoMusic();
  } else {
    lbContent.innerHTML = `<img src="${src}" alt="Momen bersama adeek emaa" />`;
  }

  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  stopRomanticVideoMusic();
  lightbox.classList.add("hidden");
  lbContent.innerHTML = "";
}

document.getElementById("lb-close").addEventListener("click", closeLightbox);
document.getElementById("lb-prev").addEventListener("click", () => openLightbox(lightboxIndex - 1));
document.getElementById("lb-next").addEventListener("click", () => openLightbox(lightboxIndex + 1));
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", (e) => {
  if (lightbox.classList.contains("hidden")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") openLightbox(lightboxIndex - 1);
  if (e.key === "ArrowRight") openLightbox(lightboxIndex + 1);
});

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderGallery();
    if (momenViewport) momenViewport.scrollTo({ left: 0, behavior: "auto" });
    updateMomenCounter();
  });
});

document.querySelectorAll("[data-theme-pick]").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.themePick));
});

// =========================================================
// 6. NAVBAR TAB SWITCHING (5 MENU SENDIRI)
// =========================================================
function switchTab(viewId) {
  document.querySelectorAll(".nav-tab").forEach((t) => {
    t.classList.toggle("active", t.dataset.view === viewId);
  });
  document.querySelectorAll(".view-panel").forEach((panel) => {
    panel.classList.toggle("hidden", panel.id !== viewId);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-tab").forEach((tab) => {
  tab.addEventListener("click", () => switchTab(tab.dataset.view));
});

document.querySelectorAll(".go-tab").forEach((btn) => {
  btn.addEventListener("click", () => switchTab(btn.dataset.go));
});

// =========================================================
// 7. PHOTOBOOTH STUDIO
// =========================================================
const pbVideo = document.getElementById("pb-video");
const pbCanvas = document.getElementById("pb-canvas");
const pbCtx = pbCanvas.getContext("2d");
const pbStartCam = document.getElementById("pb-start-cam");
const pbCapture = document.getElementById("pb-capture");
const pbMirror = document.getElementById("pb-mirror");
const pbReset = document.getElementById("pb-reset");
const pbDownload = document.getElementById("pb-download");
const pbCountdown = document.getElementById("pb-countdown");
const pbFlash = document.getElementById("pb-flash");
const pbCameraOff = document.getElementById("pb-camera-off");

let pbStream = null;
let pbMirrored = true;
let pbShotCount = 3;
let pbFilter = "none";
let pbFrameTheme = "peach-denim";
let pbPhotos = [];
let pbActiveSticker = "🦫";
let pbPlacedStickers = []; // [{ emoji, x, y }]

const PB_FILTERS = {
  none: "none",
  peach: "brightness(1.06) saturate(1.12) sepia(0.14)",
  pastel: "brightness(1.1) contrast(0.92) saturate(1.18)",
  vintage: "sepia(0.35) contrast(1.05) brightness(0.98)",
  bw: "grayscale(1) contrast(1.08)"
};

const PB_FRAMES = {
  "peach-denim": { bg: "#FFC4B8", border: "#5A82B0", text: "#3D3442", badge: "#C5DAF0" },
  "soft-green": { bg: "#D8F3DC", border: "#689F84", text: "#2D4C3E", badge: "#B7E4C7" },
  lavender: { bg: "#E8DCF9", border: "#9C7DC7", text: "#4A3B5C", badge: "#FADADD" },
  cotton: { bg: "#FAD2E1", border: "#D47FA0", text: "#5C3A4A", badge: "#EFE3F5" }
};

// Custom cute SVG sticker variants (Zoro berambut runcing + banyak pose Zoro & Capybara!)
const ZORO_VARIANTS = [
  // 1. Zoro Chibi Cool (Rambut runcing, bandana, 3 katana)
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110"><line x1="16" y1="36" x2="94" y2="74" stroke="#3D405B" stroke-width="4" stroke-linecap="round"/><line x1="14" y1="52" x2="96" y2="66" stroke="#2B2D42" stroke-width="4" stroke-linecap="round"/><line x1="18" y1="68" x2="92" y2="62" stroke="#4A4E69" stroke-width="4" stroke-linecap="round"/><path d="M34 62 Q55 56 76 62 L80 96 Q55 101 30 96 Z" fill="#2D6A4F"/><rect x="35" y="76" width="40" height="12" rx="4" fill="#52B788"/><path d="M36 77 Q55 81 74 77" stroke="#E63946" stroke-width="2.5" fill="none"/><ellipse cx="55" cy="42" rx="22" ry="20" fill="#FDE2C8"/><path d="M29 40 L26 26 L36 28 L38 14 L48 24 L55 10 L62 24 L72 14 L74 28 L84 26 L81 40 Q55 30 29 40 Z" fill="#3B945E"/><path d="M33 34 Q55 28 77 34 L76 39 Q55 33 34 39 Z" fill="#22223B"/><line x1="44" y1="37" x2="44" y2="51" stroke="#B56576" stroke-width="2"/><path d="M39 44 Q44 47 49 44" stroke="#22223B" stroke-width="2.2" fill="none"/><circle cx="65" cy="44" r="3" fill="#22223B"/><circle cx="66" cy="43" r="1" fill="#FFF"/><path d="M50 53 Q55 57 61 52" stroke="#6D4C3D" stroke-width="2" fill="none"/><circle cx="32" cy="46" r="1.6" fill="#F4D35E"/><circle cx="32" cy="49.5" r="1.6" fill="#F4D35E"/></svg>`,
  // 2. Zoro Senyum Tanpa Bandana (Rambut hijau lebat runcing)
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110"><line x1="20" y1="78" x2="90" y2="38" stroke="#3D405B" stroke-width="4.5" stroke-linecap="round"/><line x1="20" y1="38" x2="90" y2="78" stroke="#2B2D42" stroke-width="4.5" stroke-linecap="round"/><path d="M34 62 Q55 56 76 62 L80 96 Q55 101 30 96 Z" fill="#2D6A4F"/><rect x="35" y="76" width="40" height="12" rx="4" fill="#52B788"/><ellipse cx="55" cy="43" rx="22" ry="20" fill="#FDE2C8"/><path d="M28 42 L24 25 L35 27 L38 11 L48 22 L55 8 L63 22 L73 11 L76 27 L86 25 L82 42 L74 34 L66 39 L55 31 L44 39 L36 34 Z" fill="#40916C"/><line x1="44" y1="37" x2="44" y2="51" stroke="#B56576" stroke-width="2"/><path d="M39 44 Q44 47 49 44" stroke="#22223B" stroke-width="2.2" fill="none"/><path d="M60 44 Q65 40 70 44" stroke="#22223B" stroke-width="2.2" fill="none"/><ellipse cx="38" cy="49" rx="3.5" ry="2" fill="#FF9AA2"/><ellipse cx="72" cy="49" rx="3.5" ry="2" fill="#FF9AA2"/><path d="M49 52 Q55 58 61 52" stroke="#6D4C3D" stroke-width="2.2" fill="none"/></svg>`,
  // 3. Zoro Peluk Hati + Rambut Runcing
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110"><path d="M34 62 Q55 56 76 62 L80 96 Q55 101 30 96 Z" fill="#2D6A4F"/><ellipse cx="55" cy="43" rx="22" ry="20" fill="#FDE2C8"/><path d="M28 42 L24 25 L35 27 L38 11 L48 22 L55 8 L63 22 L73 11 L76 27 L86 25 L82 42 L74 34 L66 39 L55 31 L44 39 L36 34 Z" fill="#40916C"/><line x1="44" y1="37" x2="44" y2="51" stroke="#B56576" stroke-width="2"/><path d="M39 44 Q44 47 49 44" stroke="#22223B" stroke-width="2.2" fill="none"/><circle cx="65" cy="44" r="3" fill="#22223B"/><circle cx="66" cy="43" r="1" fill="#FFF"/><ellipse cx="38" cy="49" rx="3.5" ry="2" fill="#FF9AA2"/><ellipse cx="72" cy="49" rx="3.5" ry="2" fill="#FF9AA2"/><path d="M55 88 C55 88 42 78 42 70 C42 65 46 62 50 62 C53 62 55 65 55 65 C55 65 57 62 60 62 C64 62 68 65 68 70 C68 78 55 88 55 88 Z" fill="#FF6B8B"/></svg>`,
  // 4. Zoro Chibi Santai Pegang Katana
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 110 110"><path d="M34 62 Q55 56 76 62 L80 96 Q55 101 30 96 Z" fill="#2D6A4F"/><rect x="35" y="76" width="40" height="12" rx="4" fill="#52B788"/><ellipse cx="55" cy="43" rx="22" ry="20" fill="#FDE2C8"/><path d="M28 42 L24 25 L35 27 L38 11 L48 22 L55 8 L63 22 L73 11 L76 27 L86 25 L82 42 L74 34 L66 39 L55 31 L44 39 L36 34 Z" fill="#52B788"/><line x1="44" y1="37" x2="44" y2="51" stroke="#B56576" stroke-width="2"/><path d="M39 44 Q44 47 49 44" stroke="#22223B" stroke-width="2.2" fill="none"/><circle cx="65" cy="44" r="3" fill="#22223B"/><line x1="20" y1="80" x2="90" y2="66" stroke="#22223B" stroke-width="4.5" stroke-linecap="round"/><line x1="82" y1="67" x2="92" y2="65" stroke="#F4D35E" stroke-width="5.5" stroke-linecap="round"/></svg>`
];

const CAPY_VARIANTS = [
  // 1. Capybara Yuzu
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="64" rx="30" ry="24" fill="#C99A72"/><ellipse cx="50" cy="38" rx="24" ry="19" fill="#C99A72"/><ellipse cx="30" cy="24" rx="6" ry="8" transform="rotate(-20 30 24)" fill="#A97C56"/><ellipse cx="30" cy="25" rx="3" ry="4.5" transform="rotate(-20 30 25)" fill="#F2B5A7"/><ellipse cx="70" cy="24" rx="6" ry="8" transform="rotate(20 70 24)" fill="#A97C56"/><ellipse cx="70" cy="25" rx="3" ry="4.5" transform="rotate(20 70 25)" fill="#F2B5A7"/><ellipse cx="50" cy="43" rx="12" ry="9" fill="#B5835A"/><ellipse cx="50" cy="39" rx="4" ry="2.5" fill="#4A3222"/><circle cx="38" cy="35" r="2.5" fill="#3B2618"/><circle cx="62" cy="35" r="2.5" fill="#3B2618"/><ellipse cx="33" cy="41" rx="4" ry="2.5" fill="#FF9AA2"/><ellipse cx="67" cy="41" rx="4" ry="2.5" fill="#FF9AA2"/><circle cx="50" cy="17" r="7" fill="#FF9F43"/></svg>`,
  // 2. Capybara Peluk Hati
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="64" rx="30" ry="24" fill="#C99A72"/><ellipse cx="50" cy="38" rx="24" ry="19" fill="#C99A72"/><ellipse cx="30" cy="24" rx="6" ry="8" transform="rotate(-20 30 24)" fill="#A97C56"/><ellipse cx="70" cy="24" rx="6" ry="8" transform="rotate(20 70 24)" fill="#A97C56"/><ellipse cx="50" cy="43" rx="12" ry="9" fill="#B5835A"/><ellipse cx="50" cy="39" rx="4" ry="2.5" fill="#4A3222"/><circle cx="38" cy="35" r="2.5" fill="#3B2618"/><circle cx="62" cy="35" r="2.5" fill="#3B2618"/><ellipse cx="33" cy="41" rx="4" ry="2.5" fill="#FF9AA2"/><ellipse cx="67" cy="41" rx="4" ry="2.5" fill="#FF9AA2"/><path d="M50 82 C50 82 36 72 36 63 C36 58 40 55 44 55 C47 55 50 58 50 58 C50 58 53 55 56 55 C60 55 64 58 64 63 C64 72 50 82 50 82 Z" fill="#FF6B8B"/></svg>`,
  // 3. Capybara Minum Boba
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="64" rx="30" ry="24" fill="#C99A72"/><ellipse cx="50" cy="38" rx="24" ry="19" fill="#C99A72"/><ellipse cx="30" cy="24" rx="6" ry="8" transform="rotate(-20 30 24)" fill="#A97C56"/><ellipse cx="70" cy="24" rx="6" ry="8" transform="rotate(20 70 24)" fill="#A97C56"/><ellipse cx="50" cy="43" rx="12" ry="9" fill="#B5835A"/><circle cx="38" cy="35" r="2.5" fill="#3B2618"/><circle cx="62" cy="35" r="2.5" fill="#3B2618"/><rect x="58" y="54" width="18" height="24" rx="4" fill="#F3D5B5" stroke="#FFF" stroke-width="1.5"/><line x1="67" y1="45" x2="67" y2="55" stroke="#22223B" stroke-width="2.5"/><circle cx="64" cy="72" r="2" fill="#3D2B1F"/><circle cx="70" cy="73" r="2" fill="#3D2B1F"/></svg>`,
  // 4. Capybara Kacamata Cool
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="64" rx="30" ry="24" fill="#C99A72"/><ellipse cx="50" cy="38" rx="24" ry="19" fill="#C99A72"/><ellipse cx="30" cy="24" rx="6" ry="8" transform="rotate(-20 30 24)" fill="#A97C56"/><ellipse cx="70" cy="24" rx="6" ry="8" transform="rotate(20 70 24)" fill="#A97C56"/><ellipse cx="50" cy="43" rx="12" ry="9" fill="#B5835A"/><rect x="31" y="30" width="16" height="9" rx="3" fill="#22223B"/><rect x="53" y="30" width="16" height="9" rx="3" fill="#22223B"/><line x1="47" y1="34" x2="53" y2="34" stroke="#22223B" stroke-width="2"/></svg>`,
  // 5. Capybara Lagi Tidur / Golek
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="44" cy="62" rx="34" ry="18" fill="#C99A72"/><ellipse cx="74" cy="50" rx="20" ry="16" fill="#C99A72"/><ellipse cx="64" cy="36" rx="5" ry="6" transform="rotate(-15 64 36)" fill="#A97C56"/><ellipse cx="84" cy="37" rx="5" ry="6" transform="rotate(20 84 37)" fill="#A97C56"/><path d="M67 48 Q71 45 75 48" stroke="#3B2618" stroke-width="2" fill="none"/><ellipse cx="68" cy="54" rx="4" ry="2.2" fill="#FF9AA2"/><text x="82" y="30" font-size="12" font-weight="800" fill="#4b719e">zZ</text></svg>`
];

const STICKER_SVG_MAP = {
  "🍪": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="74" rx="30" ry="15" fill="#6F4E37" stroke="#3D2B1F" stroke-width="2"/><path d="M24 44 C24 22 38 14 50 14 C64 14 78 24 76 44 C76 56 64 60 50 60 C34 60 24 56 24 44 Z" fill="#6F4E37" stroke="#3D2B1F" stroke-width="2"/><path d="M32 43 C32 28 40 22 50 22 C62 22 70 30 70 43 C70 52 60 55 50 55 C38 55 32 52 32 43 Z" fill="#8CD765" stroke="#3D2B1F" stroke-width="1.8"/><circle cx="43" cy="39" r="2.6" fill="#22223B"/><circle cx="57" cy="39" r="2.6" fill="#22223B"/><ellipse cx="38" cy="44" rx="3" ry="1.8" fill="#FF8FA3"/><ellipse cx="62" cy="44" rx="3" ry="1.8" fill="#FF8FA3"/><circle cx="50" cy="44" r="2.2" fill="#E63946"/></svg>`,
  "🐊": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M12 68 Q35 56 60 58 Q82 60 92 68 Q86 78 50 78 Q18 78 12 68 Z" fill="#6BCB77"/><circle cx="76" cy="58" r="5" fill="#6BCB77"/><circle cx="77" cy="57" r="2.5" fill="#FFF"/><circle cx="77.5" cy="57" r="1.2" fill="#222"/><ellipse cx="46" cy="46" rx="18" ry="13" fill="#C99A72"/><ellipse cx="56" cy="34" rx="13" ry="10" fill="#C99A72"/><circle cx="56" cy="21" r="4" fill="#FF9F43"/></svg>`
};

function makeStickerImg(svg) {
  const img = new Image();
  img.src = "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  img.onload = () => { if (pbPlacedStickers.length > 0) drawPhotostrip(); };
  return img;
}

const ZORO_IMGS = ZORO_VARIANTS.map(makeStickerImg);
const CAPY_IMGS = CAPY_VARIANTS.map(makeStickerImg);
const STICKER_IMG_CACHE = {};
Object.entries(STICKER_SVG_MAP).forEach(([k, svg]) => {
  STICKER_IMG_CACHE[k] = makeStickerImg(svg);
});

let zoroClickIdx = 0;
let capyClickIdx = 0;

function drawPhotostrip() {
  const theme = PB_FRAMES[pbFrameTheme];
  const pad = 22;
  const slotW = 336;
  const slotH = 220;
  const gap = 14;
  const footerH = 82;
  const totalH = pad * 2 + pbShotCount * slotH + (pbShotCount - 1) * gap + footerH;

  pbCanvas.width = 380;
  pbCanvas.height = totalH;

  pbCtx.fillStyle = theme.bg;
  pbCtx.fillRect(0, 0, pbCanvas.width, pbCanvas.height);

  pbCtx.strokeStyle = theme.border;
  pbCtx.lineWidth = 6;
  pbCtx.strokeRect(8, 8, pbCanvas.width - 16, pbCanvas.height - 16);

  for (let i = 0; i < pbShotCount; i++) {
    const y = pad + i * (slotH + gap);
    pbCtx.fillStyle = "#FFF4F2";
    pbCtx.fillRect(pad - 4, y - 4, slotW + 8, slotH + 8);

    if (pbPhotos[i]) {
      pbCtx.drawImage(pbPhotos[i], pad, y, slotW, slotH);
    } else {
      pbCtx.fillStyle = theme.badge;
      pbCtx.fillRect(pad, y, slotW, slotH);
      pbCtx.fillStyle = theme.text;
      pbCtx.font = "bold 18px Quicksand, sans-serif";
      pbCtx.textAlign = "center";
      pbCtx.fillText(`Foto #${i + 1}`, pbCanvas.width / 2, y + slotH / 2 + 6);
    }
  }

  const footY = pad + pbShotCount * slotH + (pbShotCount - 1) * gap + 42;
  pbCtx.fillStyle = theme.text;
  pbCtx.font = "bold 20px Quicksand, sans-serif";
  pbCtx.textAlign = "center";
  pbCtx.fillText("✨ Happy Birthday Adeek Emaa ✨", pbCanvas.width / 2, footY);

  pbCtx.font = "600 13px Quicksand, sans-serif";
  pbCtx.fillText("🦫 💖 🍪  Abangg & Sayangg", pbCanvas.width / 2, footY + 24);

  // Draw manually placed stickers (multi-variant Zoro & Capybara + custom SVGs)
  if (pbPlacedStickers.length > 0) {
    pbPlacedStickers.forEach((item) => {
      let customImg = STICKER_IMG_CACHE[item.emoji];
      if (item.emoji === "⚔️") {
        customImg = ZORO_IMGS[item.variant % ZORO_IMGS.length];
      } else if (item.emoji === "🦫") {
        customImg = CAPY_IMGS[item.variant % CAPY_IMGS.length];
      }

      if (customImg && customImg.complete) {
        pbCtx.drawImage(customImg, item.x - 30, item.y - 30, 60, 60);
      } else {
        pbCtx.font = "36px Segoe UI Emoji, Apple Color Emoji, sans-serif";
        pbCtx.textAlign = "center";
        pbCtx.textBaseline = "middle";
        pbCtx.fillText(item.emoji, item.x, item.y);
      }
    });
  }
}

pbStartCam.addEventListener("click", async () => {
  try {
    pbStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
    pbVideo.srcObject = pbStream;
    pbCameraOff.classList.add("hidden");
    pbCapture.disabled = false;
    pbStartCam.textContent = "📷 Kamera Aktif";
  } catch (err) {
    alert("Kamera tidak dapat diakses. Pastikan izin kamera diizinkan di browser ya sayangg!");
  }
});

pbMirror.addEventListener("click", () => {
  pbMirrored = !pbMirrored;
  pbVideo.classList.toggle("mirrored", pbMirrored);
  pbMirror.textContent = pbMirrored ? "🪞 Mirror: ON" : "🪞 Mirror: OFF";
});

function snapOneFrame() {
  const targetW = 672;
  const targetH = 440;
  const off = document.createElement("canvas");
  off.width = targetW;
  off.height = targetH;
  const octx = off.getContext("2d");
  octx.filter = PB_FILTERS[pbFilter] || "none";

  // Draw full uncropped camera frame proportionally (tidak dipotong & tidak gepeng)
  const vw = pbVideo.videoWidth || 640;
  const vh = pbVideo.videoHeight || 480;
  const scale = Math.min(targetW / vw, targetH / vh);
  const drawW = vw * scale;
  const drawH = vh * scale;
  const dx = (targetW - drawW) / 2;
  const dy = (targetH - drawH) / 2;

  octx.fillStyle = "#ffe5df";
  octx.fillRect(0, 0, targetW, targetH);

  if (pbMirrored) {
    octx.translate(targetW, 0);
    octx.scale(-1, 1);
  }

  octx.drawImage(pbVideo, 0, 0, vw, vh, dx, dy, drawW, drawH);
  return off;
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }

pbCapture.addEventListener("click", async () => {
  if (!pbStream) return;
  pbPhotos = [];
  pbCapture.disabled = true;
  pbDownload.disabled = true;
  drawPhotostrip();

  for (let i = 0; i < pbShotCount; i++) {
    pbCountdown.classList.remove("hidden");
    for (let c = 3; c >= 1; c--) {
      pbCountdown.textContent = c;
      await sleep(750);
    }
    pbCountdown.classList.add("hidden");

    pbFlash.classList.add("active");
    pbPhotos.push(snapOneFrame());
    drawPhotostrip();
    await sleep(160);
    pbFlash.classList.remove("active");
    await sleep(350);
  }

  pbCapture.disabled = false;
  pbDownload.disabled = false;
});

pbReset.addEventListener("click", () => {
  pbPhotos = [];
  pbPlacedStickers = [];
  pbDownload.disabled = true;
  drawPhotostrip();
});

pbDownload.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "photobooth-adeek-emaa.png";
  link.href = pbCanvas.toDataURL("image/png");
  link.click();
});

document.querySelectorAll("#pb-count-pills .pb-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#pb-count-pills .pb-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    pbShotCount = parseInt(btn.dataset.shots, 10);
    pbPhotos = [];
    pbDownload.disabled = true;
    drawPhotostrip();
  });
});

document.querySelectorAll("#pb-filter-pills .pb-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#pb-filter-pills .pb-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    pbFilter = btn.dataset.pbfilter;
    pbVideo.style.filter = PB_FILTERS[pbFilter] || "none";
  });
});

document.querySelectorAll("#pb-frame-pills .pb-pill").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#pb-frame-pills .pb-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    pbFrameTheme = btn.dataset.frame;
    drawPhotostrip();
  });
});

document.querySelectorAll("#pb-sticker-pills .pb-sticker-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#pb-sticker-pills .pb-sticker-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    pbActiveSticker = btn.dataset.sticker;
  });
});

const pbUndoSticker = document.getElementById("pb-undo-sticker");
if (pbUndoSticker) {
  pbUndoSticker.addEventListener("click", () => {
    pbPlacedStickers.pop();
    drawPhotostrip();
  });
}

// Click anywhere on photostrip canvas to place the selected sticker manually!
pbCanvas.addEventListener("click", (e) => {
  const rect = pbCanvas.getBoundingClientRect();
  const scaleX = pbCanvas.width / rect.width;
  const scaleY = pbCanvas.height / rect.height;
  const x = (e.clientX - rect.left) * scaleX;
  const y = (e.clientY - rect.top) * scaleY;
  let variant = 0;
  if (pbActiveSticker === "⚔️") variant = zoroClickIdx++;
  if (pbActiveSticker === "🦫") variant = capyClickIdx++;
  pbPlacedStickers.push({ emoji: pbActiveSticker, x, y, variant });
  drawPhotostrip();
});

// =========================================================
// 8. INIT & OPEN BUTTON
// =========================================================
async function loadMomenFromPython() {
  try {
    const res = await fetch("/api/momen");
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        MEDIA_ITEMS.length = 0;
        MEDIA_ITEMS.push(...data);
      }
    }
  } catch (e) {}
  renderGallery();
}

btnOpen.addEventListener("click", () => {
  introScreen.classList.add("hidden");
  mainContent.classList.remove("hidden");
  launchConfetti();
  selectTrack(0, true); // Memutar ulang tahun lalu melanjutkan playlist saat selesai
});

btnPlayPause.addEventListener("click", togglePlayPause);
btnMainPlay.addEventListener("click", togglePlayPause);
btnSkipBlue.addEventListener("click", () => selectTrack(1, true));
btnNext.addEventListener("click", nextTrack);
btnPrev.addEventListener("click", prevTrack);

// Arrow buttons & counter for Momen full-width slider
const momenViewport = document.getElementById("momen-viewport");
const momenPrevBtn = document.getElementById("momen-prev");
const momenNextBtn = document.getElementById("momen-next");
const momenCounterEl = document.getElementById("momen-counter");

function updateMomenCounter() {
  if (!momenViewport || !momenCounterEl) return;
  const w = momenViewport.clientWidth || 1;
  const total = Math.max(1, getFilteredMedia().length);
  const current = Math.min(total, Math.max(1, Math.round(momenViewport.scrollLeft / w) + 1));
  momenCounterEl.textContent = `${current} / ${total}`;
}

let momenDidDrag = false;

if (momenViewport) {
  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;
  let startIdx = 0;

  momenViewport.addEventListener("mousedown", (e) => {
    if (e.target.closest("video")) return;
    isDragging = true;
    momenDidDrag = false;
    startX = e.pageX;
    startScrollLeft = momenViewport.scrollLeft;
    startIdx = getCurrentMomenIdx();
    momenViewport.classList.add("is-dragging");
  });

  window.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    const dx = e.pageX - startX;
    if (Math.abs(dx) > 8) momenDidDrag = true;
    momenViewport.scrollLeft = startScrollLeft - dx;
  });

  window.addEventListener("mouseup", (e) => {
    if (!isDragging) return;
    isDragging = false;
    momenViewport.classList.remove("is-dragging");
    const dx = e.pageX - startX;
    if (dx < -45) {
      goToMomenIndex(startIdx + 1);
    } else if (dx > 45) {
      goToMomenIndex(startIdx - 1);
    } else {
      goToMomenIndex(startIdx);
    }
    setTimeout(() => { momenDidDrag = false; }, 60);
  });

  momenViewport.addEventListener("scroll", updateMomenCounter);
}

function getCurrentMomenIdx() {
  if (!momenViewport) return 0;
  const w = momenViewport.clientWidth || 1;
  return Math.round(momenViewport.scrollLeft / w);
}

function goToMomenIndex(idx) {
  if (!momenViewport) return;
  const total = Math.max(1, getFilteredMedia().length);
  const clamped = Math.max(0, Math.min(total - 1, idx));
  momenViewport.scrollTo({ left: clamped * momenViewport.clientWidth, behavior: "smooth" });
  if (momenCounterEl) momenCounterEl.textContent = `${clamped + 1} / ${total}`;
}

if (momenPrevBtn && momenViewport) {
  momenPrevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    goToMomenIndex(getCurrentMomenIdx() - 1);
  });
}

if (momenNextBtn && momenViewport) {
  momenNextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    goToMomenIndex(getCurrentMomenIdx() + 1);
  });
}

// Clickable Capybaras & Zoro side companions
const charToast = document.getElementById("char-toast");
let charToastTimer = null;
document.querySelectorAll(".clickable-char").forEach((btn) => {
  btn.addEventListener("click", () => {
    const msg = btn.dataset.charMsg;
    if (!msg || !charToast) return;
    charToast.textContent = msg;
    charToast.classList.remove("hidden");
    if (charToastTimer) clearTimeout(charToastTimer);
    charToastTimer = setTimeout(() => charToast.classList.add("hidden"), 3800);
  });
});

// Google Drive media sudah langsung terpasang di MEDIA_ITEMS & CUSTOM_TRACK_MEDIA
renderPlaylist();
renderGallery();
drawPhotostrip();
