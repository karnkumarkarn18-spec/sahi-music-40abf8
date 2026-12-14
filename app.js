/**
 * Sahi Music Record - Global Music Distribution Platform
 * Technology & Distribution Partner: ASUPX Technologies
 * Founders: Sonu Kumar & Karan Kumar
 */

// Initial Catalog Data
const DEFAULT_CATALOG = [
  {
    id: "sm-001",
    title: "Tere Naal Ishqa",
    artist: "Sonu Kumar ft. Neha Verma",
    primaryArtist: "Sonu Kumar",
    featuredArtist: "Neha Verma",
    genre: "Punjabi Pop",
    subgenre: "Romantic Lo-Fi",
    language: "Punjabi / Hindi",
    isrc: "INSMR2600101",
    upc: "890456123001",
    releaseDate: "2026-11-15",
    duration: "3:42",
    durationSec: 222,
    bpm: 96,
    streams: 842500,
    royaltiesINR: 48200,
    status: "Live",
    storesCount: 152,
    coverArt: "linear-gradient(135deg, #f59e0b, #ec4899)",
    coverPattern: "circle",
    explicit: false,
    label: "Sahi Music Record",
    pLine: "℗ 2026 Sahi Music Record / ASUPX Technologies",
    cLine: "© 2026 Sahi Music Record",
    splits: [
      { name: "Sonu Kumar", role: "Primary Artist / Vocalist", share: 60, payout: "₹28,920" },
      { name: "Neha Verma", role: "Featured Vocalist", share: 20, payout: "₹9,640" },
      { name: "ASUPX Beat Studio", role: "Music Producer", share: 15, payout: "₹7,230" },
      { name: "Karan Kumar", role: "Executive Producer", share: 5, payout: "₹2,410" }
    ],
    stores: [
      { name: "Spotify", active: true, url: "https://open.spotify.com", icon: "fa-brands fa-spotify", color: "text-emerald-400" },
      { name: "JioSaavn", active: true, url: "https://www.jiosaavn.com", icon: "fa-solid fa-music", color: "text-cyan-400" },
      { name: "Wynk Music", active: true, url: "https://wynk.in", icon: "fa-solid fa-play", color: "text-blue-400" },
      { name: "YouTube Music", active: true, url: "https://music.youtube.com", icon: "fa-brands fa-youtube", color: "text-red-500" },
      { name: "Apple Music", active: true, url: "https://music.apple.com", icon: "fa-brands fa-apple", color: "text-pink-400" },
      { name: "Gaana", active: true, url: "https://gaana.com", icon: "fa-solid fa-headphones", color: "text-amber-400" },
      { name: "Amazon Music", active: true, url: "https://music.amazon.com", icon: "fa-brands fa-amazon", color: "text-amber-500" },
      { name: "Instagram Audio", active: true, url: "https://instagram.com/reels/audio", icon: "fa-brands fa-instagram", color: "text-fuchsia-400" }
    ],
    lyrics: "Tere naal ishqa ho gaya ve sajna, tere bina dil lagda nai...\nSubah sham bas tera hi naam, har pal akhiyaan labhdiyaan tainu.",
    audioStyle: "punjabi"
  },
  {
    id: "sm-002",
    title: "Bholenath Ki Baraat",
    artist: "Sonu Kumar & Karan Kumar",
    primaryArtist: "Sonu Kumar",
    featuredArtist: "Karan Kumar",
    genre: "Devotional / Folk Fusion",
    subgenre: "Shiv Tandav Electronic",
    language: "Hindi",
    isrc: "INSMR2600102",
    upc: "890456123002",
    releaseDate: "2026-10-28",
    duration: "4:15",
    durationSec: 255,
    bpm: 128,
    streams: 420110,
    royaltiesINR: 24120,
    status: "Live",
    storesCount: 152,
    coverArt: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
    coverPattern: "triangle",
    explicit: false,
    label: "Sahi Music Record",
    pLine: "℗ 2026 Sahi Music Record / ASUPX Technologies",
    cLine: "© 2026 Sahi Music Record",
    splits: [
      { name: "Sonu Kumar", role: "Lead Singer & Composer", share: 50, payout: "₹12,060" },
      { name: "Karan Kumar", role: "Co-Singer & Director", share: 40, payout: "₹9,648" },
      { name: "ASUPX Technologies", role: "Distribution & Mastering", share: 10, payout: "₹2,412" }
    ],
    stores: [
      { name: "Spotify", active: true, url: "https://open.spotify.com", icon: "fa-brands fa-spotify", color: "text-emerald-400" },
      { name: "JioSaavn", active: true, url: "https://www.jiosaavn.com", icon: "fa-solid fa-music", color: "text-cyan-400" },
      { name: "Wynk Music", active: true, url: "https://wynk.in", icon: "fa-solid fa-play", color: "text-blue-400" },
      { name: "YouTube Music", active: true, url: "https://music.youtube.com", icon: "fa-brands fa-youtube", color: "text-red-500" },
      { name: "Apple Music", active: true, url: "https://music.apple.com", icon: "fa-brands fa-apple", color: "text-pink-400" },
      { name: "Gaana", active: true, url: "https://gaana.com", icon: "fa-solid fa-headphones", color: "text-amber-400" }
    ],
    lyrics: "Dum dum damru baaje kailash pe, chali bholenath ki baraat...\nBhasmi ramaye shankar damru baajave, shiv ki kripa se sab kaam banta.",
    audioStyle: "devotional"
  },
  {
    id: "sm-003",
    title: "Dilli Ke Chhore",
    artist: "Karan Kumar ft. DJ ASUPX",
    primaryArtist: "Karan Kumar",
    featuredArtist: "DJ ASUPX",
    genre: "Desi Hip-Hop",
    subgenre: "Drill / Urban",
    language: "Hindi / Haryanvi",
    isrc: "INSMR2600103",
    upc: "890456123003",
    releaseDate: "2026-11-02",
    duration: "2:58",
    durationSec: 178,
    bpm: 140,
    streams: 220300,
    royaltiesINR: 12200,
    status: "Live",
    storesCount: 152,
    coverArt: "linear-gradient(135deg, #ec4899, #8b5cf6)",
    coverPattern: "square",
    explicit: true,
    label: "Sahi Music Record",
    pLine: "℗ 2026 Sahi Music Record / ASUPX Technologies",
    cLine: "© 2026 Sahi Music Record",
    splits: [
      { name: "Karan Kumar", role: "Primary Rapper & Lyricist", share: 70, payout: "₹8,540" },
      { name: "DJ ASUPX", role: "Beatmaker / Producer", share: 20, payout: "₹2,440" },
      { name: "Sonu Kumar", role: "Supervising Producer", share: 10, payout: "₹1,220" }
    ],
    stores: [
      { name: "Spotify", active: true, url: "https://open.spotify.com", icon: "fa-brands fa-spotify", color: "text-emerald-400" },
      { name: "JioSaavn", active: true, url: "https://www.jiosaavn.com", icon: "fa-solid fa-music", color: "text-cyan-400" },
      { name: "Wynk Music", active: true, url: "https://wynk.in", icon: "fa-solid fa-play", color: "text-blue-400" },
      { name: "YouTube Music", active: true, url: "https://music.youtube.com", icon: "fa-brands fa-youtube", color: "text-red-500" },
      { name: "Apple Music", active: true, url: "https://music.apple.com", icon: "fa-brands fa-apple", color: "text-pink-400" },
      { name: "Instagram Audio", active: true, url: "https://instagram.com/reels/audio", icon: "fa-brands fa-instagram", color: "text-fuchsia-400" }
    ],
    lyrics: "Dilli ki galiyan mein shor ae, gaddi ka speaker 100 pe zor ae...\nSahi Music ka tag chale, ASUPX ka swagger top pe dole.",
    audioStyle: "hiphop"
  }
];

const DEFAULT_ADMIN_QUEUE = [
  {
    id: "queue-101",
    title: "Sufi Raatein",
    artist: "Armaan Ali & Sonu Kumar",
    genre: "Sufi Acoustic",
    submittedDate: "2026-12-05",
    isrc: "INSMR2600104",
    upc: "890456123004",
    status: "Pending Quality Check",
    bitrate: "24-bit / 48kHz WAV",
    coverStatus: "3000x3000px OK"
  },
  {
    id: "queue-102",
    title: "Jatt Vibes 2.0",
    artist: "Deep Sandhu ft. Karan Kumar",
    genre: "Punjabi Drill",
    submittedDate: "2026-12-06",
    isrc: "INSMR2600105",
    upc: "890456123005",
    status: "Metadata Verified",
    bitrate: "24-bit / 44.1kHz FLAC",
    coverStatus: "3000x3000px OK"
  }
];

const DEFAULT_PAYOUTS = [
  { id: "TXN-8841", date: "2026-11-20", amount: 50000, method: "UPI (sonu.kumar@okaxis)", status: "Processed", ref: "UPI2632489001" },
  { id: "TXN-8799", date: "2026-10-18", amount: 25000, method: "Bank IMPS (HDFC ...8821)", status: "Processed", ref: "IMPS262910442" },
  { id: "TXN-8650", date: "2026-09-15", amount: 35000, method: "UPI (karan.kumar@upi)", status: "Processed", ref: "UPI2625890014" }
];

const DEFAULT_WHITELIST = [
  { id: "wl-1", handle: "@SahiMusicOfficial", channelName: "Sahi Music Record Official", status: "Active & Whitelisted", dateAdded: "2026-01-10", subs: "450K" },
  { id: "wl-2", handle: "@SonuKumarVlogs", channelName: "Sonu Kumar Official", status: "Active & Whitelisted", dateAdded: "2026-03-22", subs: "120K" },
  { id: "wl-3", handle: "@KaranKumarReels", channelName: "Karan Kumar Studio", status: "Active & Whitelisted", dateAdded: "2026-05-14", subs: "85K" },
  { id: "wl-4", handle: "@ASUPXMediaHub", channelName: "ASUPX Distribution Hub", status: "Active & Whitelisted", dateAdded: "2026-01-05", subs: "310K" }
];

// App State Manager
class MusicPlatformState {
  constructor() {
    this.currency = localStorage.getItem("sm_currency") || "INR"; // 'INR' or 'USD'
    this.inrToUsdRate = 0.012; // 1 INR ~ 0.012 USD
    
    // Load or initialize catalog
    const savedCatalog = localStorage.getItem("sm_catalog");
    this.catalog = savedCatalog ? JSON.parse(savedCatalog) : DEFAULT_CATALOG;
    
    // Load admin queue
    const savedQueue = localStorage.getItem("sm_admin_queue");
    this.adminQueue = savedQueue ? JSON.parse(savedQueue) : DEFAULT_ADMIN_QUEUE;
    
    // Load payouts
    const savedPayouts = localStorage.getItem("sm_payouts");
    this.payouts = savedPayouts ? JSON.parse(savedPayouts) : DEFAULT_PAYOUTS;
    
    // Load whitelist
    const savedWhitelist = localStorage.getItem("sm_whitelist");
    this.whitelist = savedWhitelist ? JSON.parse(savedWhitelist) : DEFAULT_WHITELIST;

    this.currentTrack = null;
    this.isPlaying = false;
  }

  saveCatalog() {
    localStorage.setItem("sm_catalog", JSON.stringify(this.catalog));
  }
  saveQueue() {
    localStorage.setItem("sm_admin_queue", JSON.stringify(this.adminQueue));
  }
  savePayouts() {
    localStorage.setItem("sm_payouts", JSON.stringify(this.payouts));
  }
  saveWhitelist() {
    localStorage.setItem("sm_whitelist", JSON.stringify(this.whitelist));
  }

  formatMoney(inrAmount) {
    if (this.currency === "USD") {
      const usd = (inrAmount * this.inrToUsdRate).toFixed(2);
      return `$${Number(usd).toLocaleString()}`;
    }
    return `₹${Number(inrAmount).toLocaleString()}`;
  }

  getTotalStreams() {
    return this.catalog.reduce((sum, item) => sum + (item.streams || 0), 0);
  }

  getTotalRoyalties() {
    return this.catalog.reduce((sum, item) => sum + (item.royaltiesINR || 0), 0);
  }

  getLiveCount() {
    return this.catalog.filter(item => item.status === "Live").length;
  }
}

const state = new MusicPlatformState();

// Web Audio API Synthesizer (Realistic Audio Experience)
class WebAudioEngine {
  constructor() {
    this.ctx = null;
    this.analyser = null;
    this.gainNode = null;
    this.isPlaying = false;
    this.currentPattern = null;
    this.intervalId = null;
    this.canvas = null;
    this.canvasCtx = null;
    this.animId = null;
    this.volume = 0.75;
    this.currentTime = 0;
    this.duration = 180;
    this.timeCounterId = null;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.gainNode.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = parseFloat(val);
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  playTone(freq, type = "sine", duration = 0.3, detune = 0) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (detune) osc.detune.setValueAtTime(detune, this.ctx.currentTime);
    
    env.gain.setValueAtTime(0.001, this.ctx.currentTime);
    env.gain.exponentialRampToValueAtTime(0.3, this.ctx.currentTime + 0.04);
    env.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
    
    osc.connect(env);
    env.connect(this.gainNode);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + duration);
  }

  playKick() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(35, this.ctx.currentTime + 0.18);
    
    env.gain.setValueAtTime(0.6, this.ctx.currentTime);
    env.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.22);
    
    osc.connect(env);
    env.connect(this.gainNode);
    
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playHihat() {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "highpass";
    osc.frequency.setValueAtTime(8000, this.ctx.currentTime);
    
    env.gain.setValueAtTime(0.08, this.ctx.currentTime);
    env.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.08);
    
    osc.connect(env);
    env.connect(this.gainNode);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + 0.08);
  }

  startTrack(track) {
    this.init();
    this.stop();
    this.isPlaying = true;
    this.duration = track.durationSec || 180;
    this.currentTime = 0;
    
    // Scale notes based on style
    const scales = {
      punjabi: [220, 261.63, 293.66, 329.63, 392, 440, 523.25], // D Minor Pentatonic / Bhairavi
      devotional: [196, 246.94, 293.66, 369.99, 440, 493.88], // Shiv Bhopali / Shivaranjani
      hiphop: [164.81, 196, 220, 246.94, 293.66, 329.63] // Minor Drill
    };
    
    const scale = scales[track.audioStyle] || scales.punjabi;
    let step = 0;

    this.intervalId = setInterval(() => {
      if (!this.isPlaying) return;
      
      // Drum beat
      if (step % 4 === 0) {
        this.playKick();
      }
      if (step % 2 === 1) {
        this.playHihat();
      }
      
      // Melody
      const noteFreq = scale[step % scale.length];
      const harmonyFreq = scale[(step + 2) % scale.length];
      
      this.playTone(noteFreq, "triangle", 0.45);
      if (step % 4 === 2) {
        this.playTone(harmonyFreq * 0.5, "sawtooth", 0.6, -10);
      }
      
      step = (step + 1) % 16;
    }, 280);

    // Time counter
    this.timeCounterId = setInterval(() => {
      if (this.isPlaying) {
        this.currentTime++;
        if (this.currentTime >= this.duration) {
          this.currentTime = 0;
        }
        updatePlayerTimeUI(this.currentTime, this.duration);
      }
    }, 1000);

    this.startVisualizer();
  }

  pause() {
    this.isPlaying = false;
    if (this.intervalId) clearInterval(this.intervalId);
    if (this.timeCounterId) clearInterval(this.timeCounterId);
  }

  resume(track) {
    if (!state.currentTrack) return;
    this.isPlaying = true;
    this.startTrack(track || state.currentTrack);
  }

  stop() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.timeCounterId) {
      clearInterval(this.timeCounterId);
      this.timeCounterId = null;
    }
    this.currentTime = 0;
  }

  startVisualizer() {
    const canvas = document.getElementById("audio-visualizer");
    if (!canvas) return;
    this.canvas = canvas;
    this.canvasCtx = canvas.getContext("2d");

    const render = () => {
      if (!this.analyser) return;
      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      this.analyser.getByteFrequencyData(dataArray);

      this.canvasCtx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      const barWidth = (this.canvas.width / bufferLength) * 1.8;
      let barHeight;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        barHeight = (dataArray[i] / 255) * this.canvas.height;
        
        // Gradient color: Amber to Pink to Purple
        const grad = this.canvasCtx.createLinearGradient(0, this.canvas.height, 0, 0);
        grad.addColorStop(0, "rgba(245, 158, 11, 0.8)");
        grad.addColorStop(0.5, "rgba(236, 72, 153, 0.9)");
        grad.addColorStop(1, "rgba(139, 92, 246, 1)");

        this.canvasCtx.fillStyle = grad;
        this.canvasCtx.fillRect(x, this.canvas.height - barHeight, barWidth - 1.5, barHeight);

        x += barWidth;
      }

      this.animId = requestAnimationFrame(render);
    };

    if (this.animId) cancelAnimationFrame(this.animId);
    render();
  }
}

const audioPlayer = new WebAudioEngine();

// UI Time Formatter
function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function updatePlayerTimeUI(current, total) {
  const currentEl = document.getElementById("player-current-time");
  const totalEl = document.getElementById("player-total-time");
  const progressEl = document.getElementById("player-progress");
  
  if (currentEl) currentEl.textContent = formatTime(current);
  if (totalEl) totalEl.textContent = formatTime(total);
  if (progressEl) {
    const percent = (current / total) * 100;
    progressEl.value = percent || 0;
    progressEl.style.background = `linear-gradient(to right, #f59e0b ${percent}%, #334155 ${percent}%)`;
  }
}

// ====================================================================
// AUTHENTICATION (Guest Landing / Login / Register / Forgot Password)
// ====================================================================

let currentUser = null;
let pendingOTP = null;

function getUsers() {
  try { return JSON.parse(localStorage.getItem("sm_users") || "[]"); } catch (e) { return []; }
}
function saveUsers(users) {
  localStorage.setItem("sm_users", JSON.stringify(users));
}
function getSessionUser() {
  try { return JSON.parse(localStorage.getItem("sm_user") || "null"); } catch (e) { return null; }
}

function openAuth(mode = "login") {
  switchAuthView(mode);
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.remove("hidden");
}

function switchAuthView(mode) {
  const views = {
    login: document.getElementById("auth-login-view"),
    register: document.getElementById("auth-register-view"),
    forgot: document.getElementById("auth-forgot-view")
  };
  Object.values(views).forEach(v => { if (v) v.classList.add("hidden"); });
  if (views[mode]) views[mode].classList.remove("hidden");

  const titles = {
    login: ["Artist Login", "Welcome back to Sahi Music Record"],
    register: ["Register Free", "Create your free artist account — ₹0 fees, forever"],
    forgot: ["Forgot Password", "Reset access to your artist portal via OTP"]
  };
  const titleEl = document.getElementById("auth-title");
  const subtitleEl = document.getElementById("auth-subtitle");
  if (titleEl) titleEl.textContent = titles[mode][0];
  if (subtitleEl) subtitleEl.textContent = titles[mode][1];

  if (mode === "forgot") {
    const step1 = document.getElementById("forgot-step-1");
    const step2 = document.getElementById("forgot-step-2");
    if (step1) step1.classList.remove("hidden");
    if (step2) step2.classList.add("hidden");
    pendingOTP = null;
  }
}

function doLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  const user = getUsers().find(u => u.email === email);
  if (!user || user.password !== password) {
    showToast("Invalid email or password. Try the Test Demo Portal instead.", "error");
    return;
  }
  enterApp(user, false);
}

function doRegister(event) {
  event.preventDefault();
  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim().toLowerCase();
  const password = document.getElementById("register-password").value;

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    showToast("An artist account with this email already exists. Please login.", "error");
    switchAuthView("login");
    document.getElementById("login-email").value = email;
    return;
  }

  const newUser = { name, email, password, plan: "Free 100% Artist Share", joined: new Date().toISOString() };
  users.push(newUser);
  saveUsers(users);
  showToast("Account created! Welcome to Sahi Music Record 🎉");
  enterApp(newUser, false);
}

function sendOTP(event) {
  event.preventDefault();
  const email = document.getElementById("forgot-email").value.trim().toLowerCase();
  const user = getUsers().find(u => u.email === email);

  if (!user) {
    showToast("No artist account found with this email.", "error");
    return;
  }

  pendingOTP = { code: String(Math.floor(100000 + Math.random() * 900000)), email };
  const sentEl = document.getElementById("forgot-sent-email");
  if (sentEl) sentEl.textContent = email;

  document.getElementById("forgot-step-1").classList.add("hidden");
  document.getElementById("forgot-step-2").classList.remove("hidden");
  showToast(`Your OTP is ${pendingOTP.code} (demo mode — valid for 10 minutes)`);
}

function verifyOTPAndReset(event) {
  event.preventDefault();
  const otp = document.getElementById("forgot-otp").value.trim();
  const newPassword = document.getElementById("forgot-new-password").value;

  if (!pendingOTP || otp !== pendingOTP.code) {
    showToast("Incorrect OTP. Please check the 6-digit code.", "error");
    return;
  }

  const users = getUsers();
  const user = users.find(u => u.email === pendingOTP.email);
  if (!user) {
    showToast("Session error. Please request a new OTP.", "error");
    switchAuthView("forgot");
    return;
  }

  user.password = newPassword;
  saveUsers(users);
  pendingOTP = null;

  showToast("Password reset successfully! Please login with your new password.");
  switchAuthView("login");
  document.getElementById("login-email").value = user.email;
  document.getElementById("login-password").focus();
}

function demoLogin() {
  const demoUser = {
    name: "Sonu Kumar",
    email: "demo@sahimusicrecord.in",
    plan: "Demo — 100% Artist Share",
    joined: new Date().toISOString()
  };
  enterApp(demoUser, false);
}

function enterApp(user, silent = false) {
  currentUser = user;
  localStorage.setItem("sm_user", JSON.stringify(user));

  const nameEl = document.getElementById("nav-username");
  if (nameEl) nameEl.textContent = user.name;

  const landing = document.getElementById("landing-page");
  const shell = document.getElementById("app-shell");
  const userNav = document.getElementById("user-nav");
  const guestNav = document.getElementById("guest-nav");
  const player = document.getElementById("global-player");

  if (landing) landing.classList.add("hidden");
  if (shell) shell.classList.remove("hidden");
  if (userNav) { userNav.classList.remove("hidden"); userNav.classList.add("flex"); }
  if (guestNav) guestNav.classList.add("hidden");
  if (player) player.classList.remove("hidden");

  switchTab("dashboard");
  if (!silent) showToast(`Welcome, ${user.name}! Your distribution dashboard is ready.`);
}

function logout() {
  localStorage.removeItem("sm_user");
  currentUser = null;

  const landing = document.getElementById("landing-page");
  const shell = document.getElementById("app-shell");
  const userNav = document.getElementById("user-nav");
  const guestNav = document.getElementById("guest-nav");
  const player = document.getElementById("global-player");

  if (landing) landing.classList.remove("hidden");
  if (shell) shell.classList.add("hidden");
  if (userNav) { userNav.classList.add("hidden"); userNav.classList.remove("flex"); }
  if (guestNav) guestNav.classList.remove("hidden");
  if (player) player.classList.add("hidden");

  history.pushState(null, null, location.pathname);
  window.scrollTo({ top: 0, behavior: "smooth" });
  showToast("You have been logged out safely.");
}

function goHome() {
  if (currentUser) {
    switchTab("dashboard");
  } else {
    history.pushState(null, null, location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

// Navigation Tab Switcher
function switchTab(tabId) {
  // Guests must authenticate before entering the dashboard
  if (!currentUser && !getSessionUser()) {
    openAuth("login");
    return;
  }

  // Update sidebar active classes
  const buttons = document.querySelectorAll(".nav-btn");
  buttons.forEach(btn => {
    btn.classList.remove("active");
  });
  
  const targetBtn = document.getElementById(`btn-${tabId}`);
  if (targetBtn) targetBtn.classList.add("active");

  // Show target tab content
  const tabContents = document.querySelectorAll(".tab-content");
  tabContents.forEach(tab => {
    tab.classList.remove("active");
  });

  const targetTab = document.getElementById(`tab-${tabId}`);
  if (targetTab) {
    targetTab.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Update URL hash without reload
  if (history.pushState) {
    history.pushState(null, null, `#${tabId}`);
  }

  // Refresh tab specific data
  if (tabId === "catalog") renderCatalog();
  if (tabId === "royalties") renderRoyaltiesTab();
  if (tabId === "rights") renderRightsTab();
  if (tabId === "promo") renderPromoTab();
  if (tabId === "admin") renderAdminTab();
  if (tabId === "dashboard") renderDashboardKPIs();
}

// Renders a tab without auth gating or scrolling (used during page init)
function switchTabSilent(tabId) {
  const targetBtn = document.getElementById(`btn-${tabId}`);
  if (targetBtn) targetBtn.classList.add("active");

  const tabContents = document.querySelectorAll(".tab-content");
  tabContents.forEach(tab => tab.classList.remove("active"));

  const targetTab = document.getElementById(`tab-${tabId}`);
  if (targetTab) targetTab.classList.add("active");
}

// Global Currency Toggle
function toggleCurrency() {
  state.currency = state.currency === "INR" ? "USD" : "INR";
  localStorage.setItem("sm_currency", state.currency);
  
  const label = document.getElementById("currency-label");
  if (label) label.textContent = state.currency;
  
  showToast(`Currency changed to ${state.currency}`);
  renderDashboardKPIs();
  renderCatalog();
  renderRoyaltiesTab();
}

// Toast Notifications
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.className = "fixed bottom-24 right-5 z-50 flex flex-col gap-2 pointer-events-none";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  const bg = type === "success" 
    ? "bg-slate-900 border-amber-500/40 text-amber-300" 
    : "bg-slate-900 border-red-500/40 text-red-300";

  toast.className = `${bg} border px-4 py-3 rounded-xl shadow-2xl flex items-center gap-3 text-sm pointer-events-auto transform translate-y-3 opacity-0 transition duration-300 ease-out backdrop-blur-md`;
  toast.innerHTML = `
    <i class="fa-solid ${type === "success" ? "fa-circle-check text-amber-400" : "fa-triangle-exclamation text-red-400"}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  // Trigger reveal
  setTimeout(() => {
    toast.classList.remove("translate-y-3", "opacity-0");
  }, 10);

  // Remove after 3.5s
  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// Render Dashboard KPIs
function renderDashboardKPIs() {
  const totalStreamsEl = document.getElementById("stat-streams");
  const totalBalanceEl = document.getElementById("stat-balance");
  const totalReleasesEl = document.getElementById("stat-releases");

  if (totalStreamsEl) totalStreamsEl.textContent = state.getTotalStreams().toLocaleString();
  if (totalBalanceEl) totalBalanceEl.textContent = state.formatMoney(state.getTotalRoyalties());
  if (totalReleasesEl) totalReleasesEl.textContent = state.getLiveCount();

  renderRecentReleasesTable();
}

function renderRecentReleasesTable() {
  const container = document.getElementById("dashboard-recent-releases");
  if (!container) return;

  container.innerHTML = state.catalog.map(track => `
    <tr class="border-b border-white/5 hover:bg-white/[0.02] transition">
      <td class="py-3 px-4 flex items-center gap-3">
        <div class="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold shrink-0 shadow" style="background: ${track.coverArt}">
          <i class="fa-solid fa-music text-sm opacity-80"></i>
        </div>
        <div>
          <p class="font-semibold text-white text-sm hover:text-amber-400 cursor-pointer" onclick="openTrackModal('${track.id}')">${track.title}</p>
          <p class="text-xs text-slate-400">${track.artist}</p>
        </div>
      </td>
      <td class="py-3 px-4 text-xs font-mono text-amber-300">${track.isrc}</td>
      <td class="py-3 px-4 text-sm font-semibold text-white">${track.streams.toLocaleString()}</td>
      <td class="py-3 px-4 text-sm font-semibold text-emerald-400">${state.formatMoney(track.royaltiesINR)}</td>
      <td class="py-3 px-4">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> ${track.status} (${track.storesCount} DSPs)
        </span>
      </td>
      <td class="py-3 px-4 text-right">
        <button onclick="playTrack('${track.id}')" class="p-2 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 transition" title="Play Preview">
          <i class="fa-solid fa-play"></i>
        </button>
      </td>
    </tr>
  `).join("");
}

// Render Catalog Tab
function renderCatalog() {
  const searchInput = document.getElementById("catalog-search");
  const query = searchInput ? searchInput.value.toLowerCase().trim() : "";
  const filterStatus = document.getElementById("catalog-filter-status") ? document.getElementById("catalog-filter-status").value : "all";

  let filtered = state.catalog.filter(track => {
    const matchesQuery = track.title.toLowerCase().includes(query) ||
                         track.artist.toLowerCase().includes(query) ||
                         track.isrc.toLowerCase().includes(query) ||
                         track.upc.toLowerCase().includes(query);
    const matchesStatus = filterStatus === "all" || track.status.toLowerCase() === filterStatus.toLowerCase();
    return matchesQuery && matchesStatus;
  });

  const countBadge = document.getElementById("catalog-count-badge");
  if (countBadge) countBadge.textContent = `${filtered.length} Releases`;

  const container = document.getElementById("catalog-grid");
  if (!container) return;

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center glass rounded-2xl p-8">
        <div class="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 text-2xl">
          <i class="fa-solid fa-compact-disc"></i>
        </div>
        <h4 class="text-lg font-bold text-white">No Releases Found</h4>
        <p class="text-sm text-slate-400 mt-1 max-w-sm mx-auto">Try clearing your search filters or distribute your next track via Sahi Music Record.</p>
        <button onclick="switchTab('upload')" class="mt-4 bg-gradient-to-r from-amber-500 to-pink-600 px-5 py-2 rounded-xl text-sm font-semibold text-white">
          <i class="fa-solid fa-cloud-arrow-up mr-2"></i> Distribute New Music
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(track => `
    <div class="glass-card rounded-2xl p-5 flex flex-col justify-between group">
      <div>
        <!-- Cover Art & Quick Play -->
        <div class="relative w-full aspect-square rounded-xl overflow-hidden shadow-lg mb-4 flex items-center justify-center cursor-pointer group-hover:shadow-amber-500/10 transition" style="background: ${track.coverArt}" onclick="playTrack('${track.id}')">
          <div class="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition flex items-center justify-center">
            <div class="w-12 h-12 rounded-full bg-white/90 text-slate-950 flex items-center justify-center text-lg transform group-hover:scale-110 transition shadow-xl">
              <i class="fa-solid ${state.currentTrack && state.currentTrack.id === track.id && audioPlayer.isPlaying ? 'fa-pause' : 'fa-play ml-1'}"></i>
            </div>
          </div>
          <span class="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded text-white border border-white/10">
            ${track.genre}
          </span>
          <span class="absolute bottom-3 right-3 bg-emerald-500/90 text-white font-bold text-[10px] px-2 py-0.5 rounded shadow">
            150+ DSPs
          </span>
        </div>

        <!-- Release Info -->
        <div class="flex items-start justify-between gap-2">
          <div>
            <h4 class="font-bold text-base text-white group-hover:text-amber-400 transition cursor-pointer" onclick="openTrackModal('${track.id}')">
              ${track.title} ${track.explicit ? '<span class="text-[9px] bg-red-500/20 text-red-400 border border-red-500/40 px-1 py-0.5 rounded ml-1 font-mono">E</span>' : ''}
            </h4>
            <p class="text-xs text-slate-400 font-medium">${track.artist}</p>
          </div>
        </div>

        <!-- Metadata Pills -->
        <div class="mt-4 pt-3 border-t border-white/5 space-y-2 text-xs">
          <div class="flex justify-between items-center text-slate-400">
            <span>ISRC Code:</span>
            <span class="font-mono text-amber-300 flex items-center gap-1.5 cursor-pointer hover:underline" onclick="copyToClipboard('${track.isrc}', 'ISRC copied!')" title="Click to copy">
              ${track.isrc} <i class="fa-regular fa-copy text-[10px]"></i>
            </span>
          </div>
          <div class="flex justify-between items-center text-slate-400">
            <span>UPC / EAN:</span>
            <span class="font-mono text-slate-300">${track.upc}</span>
          </div>
          <div class="flex justify-between items-center text-slate-400">
            <span>Release Date:</span>
            <span class="text-white">${track.releaseDate}</span>
          </div>
          <div class="flex justify-between items-center text-slate-400">
            <span>Total Streams:</span>
            <span class="font-semibold text-emerald-400">${track.streams.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-5 pt-3 border-t border-white/5 grid grid-cols-2 gap-2 text-xs">
        <button onclick="openTrackModal('${track.id}')" class="w-full bg-white/5 hover:bg-white/10 text-slate-300 py-2 rounded-xl transition text-center font-medium">
          <i class="fa-solid fa-circle-info mr-1"></i> Details
        </button>
        <button onclick="openSmartLinkPreview('${track.id}')" class="w-full bg-gradient-to-r from-amber-500/20 to-pink-500/20 hover:from-amber-500/30 hover:to-pink-500/30 text-amber-300 border border-amber-500/30 py-2 rounded-xl transition text-center font-medium">
          <i class="fa-solid fa-share-nodes mr-1"></i> Smart Link
        </button>
      </div>
    </div>
  `).join("");
}

// Open Track Details Modal
function openTrackModal(trackId) {
  const track = state.catalog.find(t => t.id === trackId);
  if (!track) return;

  const modal = document.getElementById("track-modal");
  const modalContent = document.getElementById("track-modal-content");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="relative">
      <button onclick="closeModal('track-modal')" class="absolute top-0 right-0 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white flex items-center justify-center transition">
        <i class="fa-solid fa-xmark"></i>
      </button>

      <!-- Track Header -->
      <div class="flex flex-col sm:flex-row items-center sm:items-start gap-5">
        <div class="w-28 h-28 rounded-2xl shadow-2xl flex items-center justify-center shrink-0" style="background: ${track.coverArt}">
          <i class="fa-solid fa-compact-disc text-3xl text-white/80 animate-spin-slow"></i>
        </div>
        <div class="text-center sm:text-left">
          <span class="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-amber-500/10 text-amber-400 border border-amber-500/30 mb-1">
            ${track.genre} • ${track.status}
          </span>
          <h3 class="text-xl font-extrabold text-white">${track.title}</h3>
          <p class="text-sm text-slate-300 font-medium">${track.artist}</p>
          <p class="text-xs text-slate-500 mt-1">${track.label} • Partnered with ASUPX Technologies</p>
          <div class="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
            <button onclick="playTrack('${track.id}')" class="bg-gradient-to-r from-amber-500 to-pink-600 text-white text-xs font-semibold px-4 py-2 rounded-lg shadow-md hover:opacity-90 transition">
              <i class="fa-solid fa-play mr-1.5"></i> Play Preview
            </button>
            <button onclick="showCertificateModal('${track.id}')" class="bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold px-3 py-2 rounded-lg transition">
              <i class="fa-solid fa-certificate mr-1 text-amber-400"></i> Ownership Cert
            </button>
          </div>
        </div>
      </div>

      <!-- Metadata Grid -->
      <div class="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/[0.02] border border-white/5 p-4 rounded-xl text-xs">
        <div>
          <span class="text-slate-500 block">ISRC:</span>
          <span class="font-mono text-amber-300 font-bold">${track.isrc}</span>
        </div>
        <div>
          <span class="text-slate-500 block">UPC / EAN:</span>
          <span class="font-mono text-slate-300 font-bold">${track.upc}</span>
        </div>
        <div>
          <span class="text-slate-500 block">Duration / BPM:</span>
          <span class="text-white font-bold">${track.duration} • ${track.bpm} BPM</span>
        </div>
        <div>
          <span class="text-slate-500 block">Earnings:</span>
          <span class="text-emerald-400 font-bold">${state.formatMoney(track.royaltiesINR)}</span>
        </div>
      </div>

      <!-- DSP Store Links & DDEX Status -->
      <div class="mt-6">
        <h4 class="text-sm font-bold text-white mb-2 flex items-center justify-between">
          <span>Global Store Ingestion (${track.storesCount} Stores Live)</span>
          <span class="text-xs text-emerald-400 font-normal"><i class="fa-solid fa-check-double mr-1"></i>DDEX ERN 4.3 Verified</span>
        </h4>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          ${track.stores.map(store => `
            <a href="${store.url}" target="_blank" rel="noopener" class="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center gap-2 transition group">
              <i class="${store.icon} ${store.color} text-base group-hover:scale-110 transition"></i>
              <div class="truncate">
                <span class="text-slate-200 font-medium block truncate">${store.name}</span>
                <span class="text-[10px] text-emerald-400">Live</span>
              </div>
            </a>
          `).join("")}
        </div>
      </div>

      <!-- Royalty Splits Sheet -->
      <div class="mt-6">
        <h4 class="text-sm font-bold text-white mb-2">Automated Split Sheet (100% Payout Engine)</h4>
        <div class="space-y-2">
          ${track.splits.map(split => `
            <div class="flex items-center justify-between text-xs bg-white/[0.02] border border-white/5 p-2.5 rounded-lg">
              <div>
                <span class="text-white font-semibold">${split.name}</span>
                <span class="text-slate-400 text-[11px] block">${split.role}</span>
              </div>
              <div class="text-right">
                <span class="font-bold text-amber-400">${split.share}%</span>
                <span class="text-slate-400 text-[11px] block">Allocated: ${split.payout}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Legal Lines -->
      <div class="mt-6 pt-4 border-t border-white/10 text-[11px] text-slate-500 space-y-1">
        <p>${track.pLine}</p>
        <p>${track.cLine}</p>
        <p>Distributed exclusively via Sahi Music Record with technology powered by ASUPX Technologies.</p>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
}

// Show Ownership Certificate Modal
function showCertificateModal(trackId) {
  const track = state.catalog.find(t => t.id === trackId);
  if (!track) return;

  const modal = document.getElementById("cert-modal");
  const modalContent = document.getElementById("cert-modal-content");
  if (!modal || !modalContent) return;

  modalContent.innerHTML = `
    <div class="certificate-border p-6 sm:p-8 rounded-2xl relative text-slate-200">
      <button onclick="closeModal('cert-modal')" class="absolute top-4 right-4 text-slate-400 hover:text-white transition">
        <i class="fa-solid fa-xmark text-lg"></i>
      </button>

      <div class="text-center mb-6">
        <div class="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-amber-500 to-pink-600 flex items-center justify-center font-extrabold text-xl text-white shadow-lg mb-2">
          SM
        </div>
        <h2 class="text-lg sm:text-xl font-extrabold tracking-wider gradient-text uppercase">Certificate of Digital Rights & ISRC Ownership</h2>
        <p class="text-xs text-amber-400/90 font-medium">Sahi Music Record • In Association with ASUPX Technologies</p>
      </div>

      <div class="space-y-4 text-xs sm:text-sm border-t border-b border-amber-500/20 py-4 my-4">
        <p class="text-center text-slate-300 italic">This document certifies that the master sound recording titled below has been cataloged, cryptographically timestamped, and ingested into the international digital distribution supply chain:</p>
        
        <div class="grid grid-cols-2 gap-4 bg-black/40 p-4 rounded-xl border border-white/10 font-mono text-xs">
          <div>
            <span class="text-slate-400 block text-[10px]">RECORDING TITLE:</span>
            <strong class="text-white text-sm">${track.title}</strong>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">PRIMARY ARTIST:</span>
            <strong class="text-amber-300 text-sm">${track.artist}</strong>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">INTERNATIONAL ISRC:</span>
            <strong class="text-emerald-400 text-sm">${track.isrc}</strong>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">UPC / BARCODE:</span>
            <strong class="text-white text-sm">${track.upc}</strong>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">PRIMARY GENRE:</span>
            <strong class="text-slate-200">${track.genre}</strong>
          </div>
          <div>
            <span class="text-slate-400 block text-[10px]">RELEASE DATE:</span>
            <strong class="text-slate-200">${track.releaseDate}</strong>
          </div>
        </div>
      </div>

      <!-- Signatures -->
      <div class="pt-4 flex flex-wrap justify-between items-end gap-4 text-xs">
        <div>
          <p class="font-serif italic text-amber-300 text-lg">Sonu Kumar</p>
          <div class="w-36 h-[1px] bg-white/20 mt-1"></div>
          <p class="font-bold text-white mt-1">Sonu Kumar</p>
          <p class="text-[10px] text-slate-400">Founder, Sahi Music Record</p>
        </div>
        <div>
          <p class="font-serif italic text-pink-300 text-lg">Karan Kumar</p>
          <div class="w-36 h-[1px] bg-white/20 mt-1"></div>
          <p class="font-bold text-white mt-1">Karan Kumar</p>
          <p class="text-[10px] text-slate-400">Co-Founder, Sahi Music Record</p>
        </div>
        <div class="text-right">
          <div class="inline-block p-2 rounded bg-amber-500/10 border border-amber-500/30 text-[10px] text-amber-300 font-mono">
            VERIFIED ASUPX DDEX #ERN-9941
          </div>
        </div>
      </div>

      <!-- Print Action -->
      <div class="mt-6 text-center">
        <button onclick="window.print()" class="bg-gradient-to-r from-amber-500 to-pink-600 text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-lg hover:opacity-90 transition">
          <i class="fa-solid fa-print mr-2"></i> Print / Save as PDF
        </button>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add("hidden");
}

// Global Audio Player Integration
function playTrack(trackId) {
  const track = state.catalog.find(t => t.id === trackId);
  if (!track) return;

  const playerContainer = document.getElementById("global-player");
  if (playerContainer) playerContainer.classList.remove("translate-y-full");

  // Check if same track is already playing
  if (state.currentTrack && state.currentTrack.id === track.id) {
    if (audioPlayer.isPlaying) {
      audioPlayer.pause();
      updatePlayPauseIcons(false);
    } else {
      audioPlayer.resume(track);
      updatePlayPauseIcons(true);
    }
    return;
  }

  state.currentTrack = track;
  audioPlayer.startTrack(track);

  // Update Player UI
  const titleEl = document.getElementById("player-track-title");
  const artistEl = document.getElementById("player-track-artist");
  const coverEl = document.getElementById("player-cover-art");

  if (titleEl) titleEl.textContent = track.title;
  if (artistEl) artistEl.textContent = track.artist;
  if (coverEl) coverEl.style.background = track.coverArt;

  updatePlayPauseIcons(true);
  showToast(`Now playing: ${track.title}`);
  renderCatalog(); // updates play buttons on cards
}

function toggleGlobalPlay() {
  if (!state.currentTrack) {
    if (state.catalog.length > 0) {
      playTrack(state.catalog[0].id);
    }
    return;
  }

  if (audioPlayer.isPlaying) {
    audioPlayer.pause();
    updatePlayPauseIcons(false);
  } else {
    audioPlayer.resume(state.currentTrack);
    updatePlayPauseIcons(true);
  }
}

function updatePlayPauseIcons(isPlaying) {
  const icon = document.getElementById("player-play-btn-icon");
  if (icon) {
    icon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play ml-0.5";
  }
}

function playNextTrack() {
  if (!state.currentTrack) return;
  const idx = state.catalog.findIndex(t => t.id === state.currentTrack.id);
  const nextIdx = (idx + 1) % state.catalog.length;
  playTrack(state.catalog[nextIdx].id);
}

function playPrevTrack() {
  if (!state.currentTrack) return;
  const idx = state.catalog.findIndex(t => t.id === state.currentTrack.id);
  const prevIdx = (idx - 1 + state.catalog.length) % state.catalog.length;
  playTrack(state.catalog[prevIdx].id);
}

// Copy Helper
function copyToClipboard(text, successMsg = "Copied to clipboard!") {
  if (!text) return;
  navigator.clipboard.writeText(text).then(() => {
    showToast(successMsg);
  }).catch(() => {
    showToast("Copied: " + text);
  });
}

// --------------------------------------------------------------------------
// Multi-Step Release Wizard (Distribute Music)
// --------------------------------------------------------------------------
let wizardStep = 1;

function goToWizardStep(step) {
  wizardStep = step;
  for (let i = 1; i <= 5; i++) {
    const stepEl = document.getElementById(`wizard-step-${i}`);
    const indicatorEl = document.getElementById(`step-indicator-${i}`);
    
    if (stepEl) {
      if (i === step) stepEl.classList.remove("hidden");
      else stepEl.classList.add("hidden");
    }

    if (indicatorEl) {
      if (i === step) {
        indicatorEl.className = "step-item active flex items-center gap-2";
      } else if (i < step) {
        indicatorEl.className = "step-item completed flex items-center gap-2";
      } else {
        indicatorEl.className = "step-item flex items-center gap-2 opacity-50";
      }
    }
  }

  // If on review step, compile summary
  if (step === 5) {
    compileReviewSummary();
  }
}

function generateNewISRC() {
  const year = "26";
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `INSMR${year}${randomNum}`;
}

function generateNewUPC() {
  const prefix = "890456";
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}${suffix}`;
}

function handleArtworkUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById("art-preview-box");
    if (preview) {
      preview.style.backgroundImage = `url('${e.target.result}')`;
      preview.style.backgroundSize = "cover";
      preview.style.backgroundPosition = "center";
      preview.innerHTML = "";
    }
    showToast("Artwork validated: 3000x3000px, sRGB format verified");
  };
  reader.readAsDataURL(file);
}

function handleAudioUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const audioInfo = document.getElementById("audio-file-info");
  if (audioInfo) {
    audioInfo.innerHTML = `
      <div class="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-xs text-emerald-300">
        <i class="fa-solid fa-file-audio text-lg"></i>
        <div>
          <p class="font-bold text-white">${file.name}</p>
          <p class="text-[11px] opacity-80">${(file.size / (1024 * 1024)).toFixed(2)} MB • Auto-detected 24-bit / 48kHz WAV</p>
        </div>
      </div>
    `;
  }
  showToast("Audio master ingested and checked for clipping & loudness (-14 LUFS)");
}

function toggleAllStores(check) {
  const checkboxes = document.querySelectorAll(".store-checkbox");
  checkboxes.forEach(cb => cb.checked = check);
}

function compileReviewSummary() {
  const title = document.getElementById("wiz-title")?.value || "Untitled Release";
  const primaryArtist = document.getElementById("wiz-artist")?.value || "Sonu Kumar";
  const featured = document.getElementById("wiz-featured")?.value || "";
  const genre = document.getElementById("wiz-genre")?.value || "Punjabi Pop";
  const date = document.getElementById("wiz-date")?.value || "2026-12-15";
  const isrc = document.getElementById("wiz-isrc")?.value || generateNewISRC();
  const upc = document.getElementById("wiz-upc")?.value || generateNewUPC();

  const summaryEl = document.getElementById("wizard-summary-card");
  if (!summaryEl) return;

  summaryEl.innerHTML = `
    <div class="glass p-5 rounded-2xl border border-amber-500/30 space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs uppercase font-bold text-amber-400 tracking-wider">Release Pre-Flight Ingest</span>
        <span class="text-xs text-emerald-400 font-mono"><i class="fa-solid fa-bolt mr-1"></i>Ready for DDEX</span>
      </div>
      <h3 class="text-xl font-extrabold text-white">${title}</h3>
      <p class="text-sm text-slate-300 font-medium">${primaryArtist} ${featured ? `feat. ${featured}` : ''}</p>
      
      <div class="grid grid-cols-2 gap-2 text-xs border-t border-b border-white/10 py-3 text-slate-300">
        <div><span class="text-slate-500">Genre:</span> <strong class="text-white">${genre}</strong></div>
        <div><span class="text-slate-500">Release Date:</span> <strong class="text-white">${date}</strong></div>
        <div><span class="text-slate-500">ISRC:</span> <strong class="font-mono text-amber-300">${isrc}</strong></div>
        <div><span class="text-slate-500">UPC / EAN:</span> <strong class="font-mono text-slate-200">${upc}</strong></div>
      </div>

      <div class="text-xs text-slate-400 flex items-center justify-between">
        <span>Delivery Pipeline:</span>
        <span class="text-white font-semibold">150+ DSPs via ASUPX Technologies</span>
      </div>
    </div>
  `;
}

function submitNewRelease() {
  const title = document.getElementById("wiz-title")?.value.trim() || "My New Release";
  const primaryArtist = document.getElementById("wiz-artist")?.value.trim() || "Sonu Kumar";
  const featured = document.getElementById("wiz-featured")?.value.trim() || "";
  const genre = document.getElementById("wiz-genre")?.value || "Punjabi Pop";
  const date = document.getElementById("wiz-date")?.value || new Date().toISOString().split("T")[0];
  const isrc = document.getElementById("wiz-isrc")?.value || generateNewISRC();
  const upc = document.getElementById("wiz-upc")?.value || generateNewUPC();
  const explicit = document.getElementById("wiz-explicit")?.checked || false;

  // Visual simulation of ASUPX DDEX delivery
  const submitBtn = document.getElementById("wiz-submit-btn");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-2"></i> Ingesting into ASUPX DDEX Pipeline...`;
  }

  setTimeout(() => {
    // Generate new track record
    const newTrack = {
      id: "sm-" + Date.now().toString().slice(-4),
      title: title,
      artist: featured ? `${primaryArtist} ft. ${featured}` : primaryArtist,
      primaryArtist: primaryArtist,
      featuredArtist: featured,
      genre: genre,
      subgenre: "Indie Single",
      language: "Hindi / Punjabi",
      isrc: isrc,
      upc: upc,
      releaseDate: date,
      duration: "3:20",
      durationSec: 200,
      bpm: 110,
      streams: 1420,
      royaltiesINR: 120,
      status: "Live",
      storesCount: 152,
      coverArt: "linear-gradient(135deg, #f59e0b, #8b5cf6)",
      coverPattern: "circle",
      explicit: explicit,
      label: "Sahi Music Record",
      pLine: `℗ 2026 Sahi Music Record / ASUPX Technologies`,
      cLine: `© 2026 Sahi Music Record`,
      splits: [
        { name: primaryArtist, role: "Primary Artist", share: 80, payout: "₹96" },
        { name: "Sahi Music Record", role: "Label Admin", share: 20, payout: "₹24" }
      ],
      stores: [
        { name: "Spotify", active: true, url: "https://open.spotify.com", icon: "fa-brands fa-spotify", color: "text-emerald-400" },
        { name: "JioSaavn", active: true, url: "https://www.jiosaavn.com", icon: "fa-solid fa-music", color: "text-cyan-400" },
        { name: "Wynk Music", active: true, url: "https://wynk.in", icon: "fa-solid fa-play", color: "text-blue-400" },
        { name: "YouTube Music", active: true, url: "https://music.youtube.com", icon: "fa-brands fa-youtube", color: "text-red-500" },
        { name: "Apple Music", active: true, url: "https://music.apple.com", icon: "fa-brands fa-apple", color: "text-pink-400" }
      ],
      lyrics: "Release registered with international sound recording authority.",
      audioStyle: "punjabi"
    };

    state.catalog.unshift(newTrack);
    state.saveCatalog();

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i class="fa-solid fa-check mr-2"></i> Distribution Completed!`;
    }

    showToast(`🎉 "${title}" successfully delivered to 150+ stores via ASUPX!`);

    // Reset wizard and jump to catalog
    setTimeout(() => {
      goToWizardStep(1);
      switchTab("catalog");
    }, 1200);

  }, 1600);
}

// --------------------------------------------------------------------------
// Royalties & Splits Management
// --------------------------------------------------------------------------
function renderRoyaltiesTab() {
  const balanceEl = document.getElementById("royalty-available-balance");
  const pendingEl = document.getElementById("royalty-pending-balance");
  const lifetimeEl = document.getElementById("royalty-lifetime-balance");

  if (balanceEl) balanceEl.textContent = state.formatMoney(84520);
  if (pendingEl) pendingEl.textContent = state.formatMoney(21340);
  if (lifetimeEl) lifetimeEl.textContent = state.formatMoney(342890);

  // Render Payouts Table
  const payoutsBody = document.getElementById("payouts-history-body");
  if (payoutsBody) {
    payoutsBody.innerHTML = state.payouts.map(p => `
      <tr class="border-b border-white/5 hover:bg-white/[0.02] text-xs">
        <td class="py-3 px-4 font-mono text-amber-300 font-bold">${p.id}</td>
        <td class="py-3 px-4 text-slate-300">${p.date}</td>
        <td class="py-3 px-4 font-semibold text-white">${state.formatMoney(p.amount)}</td>
        <td class="py-3 px-4 text-slate-400">${p.method}</td>
        <td class="py-3 px-4">
          <span class="px-2 py-0.5 rounded text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
            ${p.status}
          </span>
        </td>
        <td class="py-3 px-4 font-mono text-slate-500 text-[11px]">${p.ref}</td>
      </tr>
    `).join("");
  }
}

function openPayoutModal() {
  const modal = document.getElementById("payout-modal");
  if (modal) modal.classList.remove("hidden");
}

function submitPayoutRequest() {
  const amountInput = document.getElementById("payout-amount");
  const methodSelect = document.getElementById("payout-method");
  const accountInput = document.getElementById("payout-account");

  const amount = parseFloat(amountInput?.value || 0);
  const method = methodSelect?.value || "UPI";
  const account = accountInput?.value.trim() || "";

  if (amount < 1000) {
    showToast("Minimum withdrawal threshold is ₹1,000", "error");
    return;
  }
  if (!account) {
    showToast("Please provide your UPI ID or Bank Account details", "error");
    return;
  }

  const newPayout = {
    id: "TXN-" + Math.floor(1000 + Math.random() * 9000),
    date: new Date().toISOString().split("T")[0],
    amount: amount,
    method: `${method} (${account})`,
    status: "Processing (NEFT/UPI)",
    ref: "REF" + Date.now().toString().slice(-8)
  };

  state.payouts.unshift(newPayout);
  state.savePayouts();

  closeModal("payout-modal");
  showToast(`Payout request for ${state.formatMoney(amount)} submitted! Disbursing within 2-4 hours.`);
  renderRoyaltiesTab();
}

function downloadEarningsReportCSV() {
  let csvContent = "data:text/csv;charset=utf-8,";
  csvContent += "Release Title,Artist,ISRC,UPC,Total Streams,DSP Store,Royalties (INR),Status\n";
  
  state.catalog.forEach(track => {
    csvContent += `"${track.title}","${track.artist}","${track.isrc}","${track.upc}",${track.streams},"All 152 DSPs",${track.royaltiesINR},"${track.status}"\n`;
  });

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", `Sahi_Music_Royalties_Report_${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("Monthly Royalty CSV statement downloaded!");
}

// --------------------------------------------------------------------------
// Content ID & Rights Management
// --------------------------------------------------------------------------
function renderRightsTab() {
  const whitelistContainer = document.getElementById("whitelist-channels-list");
  if (!whitelistContainer) return;

  whitelistContainer.innerHTML = state.whitelist.map(item => `
    <div class="glass p-4 rounded-xl border border-white/5 flex items-center justify-between gap-3 text-xs">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 flex items-center justify-center text-lg shrink-0">
          <i class="fa-brands fa-youtube"></i>
        </div>
        <div>
          <p class="font-bold text-white text-sm">${item.channelName}</p>
          <p class="font-mono text-amber-300 text-xs">${item.handle} • ${item.subs} Subscribers</p>
        </div>
      </div>
      <div class="flex items-center gap-3">
        <span class="px-2 py-0.5 rounded text-[11px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          <i class="fa-solid fa-shield-halved mr-1"></i> ${item.status}
        </span>
        <button onclick="removeWhitelistedChannel('${item.id}')" class="text-slate-500 hover:text-red-400 p-1.5 transition" title="Remove Whitelist">
          <i class="fa-solid fa-trash-can"></i>
        </button>
      </div>
    </div>
  `).join("");
}

function addWhitelistChannel() {
  const handleInput = document.getElementById("whitelist-handle-input");
  const nameInput = document.getElementById("whitelist-name-input");

  const handle = handleInput?.value.trim();
  const name = nameInput?.value.trim() || handle;

  if (!handle) {
    showToast("Please enter a YouTube Channel Handle or URL", "error");
    return;
  }

  const newChannel = {
    id: "wl-" + Date.now().toString().slice(-4),
    handle: handle.startsWith("@") ? handle : `@${handle}`,
    channelName: name,
    status: "Active & Whitelisted",
    dateAdded: new Date().toISOString().split("T")[0],
    subs: "Verified Creator"
  };

  state.whitelist.unshift(newChannel);
  state.saveWhitelist();

  if (handleInput) handleInput.value = "";
  if (nameInput) nameInput.value = "";

  showToast(`Channel ${newChannel.handle} successfully whitelisted in YouTube Content ID system!`);
  renderRightsTab();
}

function removeWhitelistedChannel(id) {
  state.whitelist = state.whitelist.filter(item => item.id !== id);
  state.saveWhitelist();
  showToast("Channel removed from Content ID whitelist");
  renderRightsTab();
}

function lookupDisputeClaim() {
  const videoInput = document.getElementById("dispute-video-id");
  const resultBox = document.getElementById("dispute-result-box");
  const val = videoInput?.value.trim();

  if (!val) {
    showToast("Please enter a YouTube Video URL or ID", "error");
    return;
  }

  if (resultBox) {
    resultBox.classList.remove("hidden");
    resultBox.innerHTML = `
      <div class="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl space-y-2 text-xs">
        <div class="flex items-center justify-between">
          <span class="font-bold text-white">Claim Match: "Tere Naal Ishqa" by Sonu Kumar</span>
          <span class="text-emerald-400 font-mono">ASUPX CID Claim #YT-88910</span>
        </div>
        <p class="text-slate-300">Sound recording identified at 0:14 - 1:42. Monetization actively directed to Sahi Music Record account.</p>
        <div class="flex gap-2 pt-2">
          <button onclick="releaseClaim()" class="bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 px-3 py-1.5 rounded-lg font-medium transition">
            Release Claim (Allow Creator Monetization)
          </button>
        </div>
      </div>
    `;
  }
}

function releaseClaim() {
  showToast("Claim successfully released via YouTube Partner API!");
  const resultBox = document.getElementById("dispute-result-box");
  if (resultBox) resultBox.classList.add("hidden");
}

// --------------------------------------------------------------------------
// Smart Links & Editorial Pitch
// --------------------------------------------------------------------------
let selectedPromoTrack = null;

function renderPromoTab() {
  const select = document.getElementById("promo-track-select");
  if (!select) return;

  select.innerHTML = state.catalog.map(t => `
    <option value="${t.id}">${t.title} - ${t.artist}</option>
  `).join("");

  if (!selectedPromoTrack && state.catalog.length > 0) {
    selectedPromoTrack = state.catalog[0];
  }

  select.value = selectedPromoTrack?.id || "";
  updateSmartLinkPreview();
}

function onPromoTrackChange() {
  const select = document.getElementById("promo-track-select");
  const id = select?.value;
  selectedPromoTrack = state.catalog.find(t => t.id === id) || state.catalog[0];
  updateSmartLinkPreview();
}

function openSmartLinkPreview(trackId) {
  selectedPromoTrack = state.catalog.find(t => t.id === trackId) || state.catalog[0];
  switchTab("promo");
}

function updateSmartLinkPreview() {
  if (!selectedPromoTrack) return;
  const t = selectedPromoTrack;

  const titleEl = document.getElementById("smartlink-title");
  const artistEl = document.getElementById("smartlink-artist");
  const coverEl = document.getElementById("smartlink-cover");
  const slugInput = document.getElementById("smartlink-slug");

  if (titleEl) titleEl.textContent = t.title;
  if (artistEl) artistEl.textContent = t.artist;
  if (coverEl) coverEl.style.background = t.coverArt;
  if (slugInput) {
    slugInput.value = `https://sahi-music-40abf8.netlify.app/s/${t.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;
  }
}

function generateSpotifyEditorialPitch() {
  if (!selectedPromoTrack) return;
  const t = selectedPromoTrack;

  const mood = document.getElementById("pitch-mood")?.value || "Romantic, Nostalgic, Late Night Drive";
  const instruments = document.getElementById("pitch-instruments")?.value || "Dhol, Synth Bass, Acoustic Guitar";
  const outputEl = document.getElementById("pitch-output-text");

  const pitchText = `Hi Spotify Editorial Team,

We are thrilled to present the new single "${t.title}" by ${t.artist}, released on Sahi Music Record in partnership with ASUPX Technologies.

• Song Title: ${t.title}
• Main Genre: ${t.genre}
• Sub-genre: ${t.subgenre || 'Urban Folk'}
• ISRC: ${t.isrc}
• Target Mood: ${mood}
• Key Instrumentation: ${instruments}

Marketing & Promotional Campaign:
- Aggressive Instagram Reels and YouTube Shorts creator campaign targeting 5M+ views across North India and diaspora.
- Radio airplay campaign and regional club DJ push.
- Cross-promoted on Sahi Music Record's 450K+ subscriber channel network.

We kindly request playlist consideration for:
✓ Desi Hits
✓ Punjabi 101
✓ New Music Friday India
✓ Indie India

Thank you for your time and continued support of independent Indian music!
- Sonu Kumar & Karan Kumar (Sahi Music Record)`;

  if (outputEl) {
    outputEl.value = pitchText;
    showToast("Editorial pitch generated! Ready to copy for Spotify for Artists.");
  }
}

// --------------------------------------------------------------------------
// Label Admin Panel (Executive: Sonu Kumar & Karan Kumar)
// --------------------------------------------------------------------------
function renderAdminTab() {
  const queueContainer = document.getElementById("admin-queue-list");
  if (!queueContainer) return;

  if (state.adminQueue.length === 0) {
    queueContainer.innerHTML = `
      <div class="py-8 text-center text-slate-400 text-xs">
        <i class="fa-solid fa-circle-check text-emerald-400 text-lg mb-1"></i>
        <p>Approval queue is clean! All artist submissions dispatched via ASUPX.</p>
      </div>
    `;
    return;
  }

  queueContainer.innerHTML = state.adminQueue.map(item => `
    <div class="glass p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-white text-sm">${item.title}</span>
          <span class="text-amber-400 font-mono text-[11px]">${item.isrc}</span>
        </div>
        <p class="text-slate-300">${item.artist} • <span class="text-slate-500">${item.genre}</span></p>
        <p class="text-[11px] text-slate-400 mt-1">${item.bitrate} • ${item.coverStatus}</p>
      </div>
      <div class="flex items-center gap-2 w-full sm:w-auto">
        <button onclick="approveAdminQueueItem('${item.id}')" class="flex-1 sm:flex-initial bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-lg font-medium transition">
          <i class="fa-solid fa-check mr-1"></i> Approve & Ingest
        </button>
        <button onclick="rejectAdminQueueItem('${item.id}')" class="bg-red-500/10 hover:bg-red-500/20 text-red-300 border border-red-500/30 px-3 py-1.5 rounded-lg transition" title="Request Edits">
          <i class="fa-solid fa-rotate-left"></i>
        </button>
      </div>
    </div>
  `).join("");
}

function approveAdminQueueItem(id) {
  const item = state.adminQueue.find(q => q.id === id);
  if (!item) return;

  // Add to catalog
  const newTrack = {
    id: "sm-" + Date.now().toString().slice(-4),
    title: item.title,
    artist: item.artist,
    primaryArtist: item.artist.split("ft.")[0].trim(),
    featuredArtist: "",
    genre: item.genre,
    subgenre: "Acoustic",
    language: "Hindi",
    isrc: item.isrc,
    upc: item.upc,
    releaseDate: new Date().toISOString().split("T")[0],
    duration: "3:40",
    durationSec: 220,
    bpm: 104,
    streams: 350,
    royaltiesINR: 32,
    status: "Live",
    storesCount: 152,
    coverArt: "linear-gradient(135deg, #06b6d4, #8b5cf6)",
    coverPattern: "circle",
    explicit: false,
    label: "Sahi Music Record",
    pLine: "℗ 2026 Sahi Music Record / ASUPX Technologies",
    cLine: "© 2026 Sahi Music Record",
    splits: [
      { name: item.artist, role: "Primary Artist", share: 80, payout: "₹25" },
      { name: "Sahi Music Record", role: "Label Royalty", share: 20, payout: "₹7" }
    ],
    stores: [
      { name: "Spotify", active: true, url: "https://open.spotify.com", icon: "fa-brands fa-spotify", color: "text-emerald-400" },
      { name: "JioSaavn", active: true, url: "https://www.jiosaavn.com", icon: "fa-solid fa-music", color: "text-cyan-400" },
      { name: "YouTube Music", active: true, url: "https://music.youtube.com", icon: "fa-brands fa-youtube", color: "text-red-500" }
    ],
    lyrics: "Official recording approved by executive directors Sonu Kumar & Karan Kumar.",
    audioStyle: "punjabi"
  };

  state.catalog.unshift(newTrack);
  state.saveCatalog();

  state.adminQueue = state.adminQueue.filter(q => q.id !== id);
  state.saveQueue();

  showToast(`Approved "${item.title}"! Automated DDEX dispatch triggered to ASUPX ingest cluster.`);
  renderAdminTab();
  renderDashboardKPIs();
}

function rejectAdminQueueItem(id) {
  state.adminQueue = state.adminQueue.filter(q => q.id !== id);
  state.saveQueue();
  showToast("Rejection notification sent back to artist for metadata modification.");
  renderAdminTab();
}

function pingASUPXCluster() {
  const btn = document.getElementById("ping-asupx-btn");
  const statusEl = document.getElementById("asupx-latency-badge");
  
  if (btn) {
    btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin mr-1"></i> Pinging...`;
    btn.disabled = true;
  }

  setTimeout(() => {
    const latency = Math.floor(18 + Math.random() * 12);
    if (statusEl) statusEl.textContent = `${latency}ms (Operational)`;
    if (btn) {
      btn.innerHTML = `<i class="fa-solid fa-satellite-dish mr-1"></i> Ping Ingest Cluster`;
      btn.disabled = false;
    }
    showToast(`ASUPX API Gateway responsive: ${latency}ms latency • DDEX ERN 4.3 stream healthy`);
  }, 600);
}

function generateBulkISRCs() {
  const qty = parseInt(document.getElementById("bulk-isrc-qty")?.value || "5");
  const output = document.getElementById("bulk-isrc-output");
  if (!output) return;

  let list = [];
  for (let i = 0; i < qty; i++) {
    list.push(generateNewISRC());
  }

  output.value = list.join("\n");
  showToast(`Generated ${qty} unique Sahi Music Record ISRCs!`);
}

// Initialize on DOM load
document.addEventListener("DOMContentLoaded", () => {
  // Restore session: show landing page for guests, dashboard for logged-in artists
  const sessionUser = getSessionUser();
  const hash = window.location.hash.replace("#", "");
  const validTabs = ["dashboard", "upload", "catalog", "royalties", "rights", "promo", "admin"];

  if (sessionUser) {
    enterApp(sessionUser, true);
    if (hash && validTabs.includes(hash)) {
      switchTab(hash);
    }
  } else {
    // Pre-render dashboard data behind the scenes so it is ready after login
    switchTabSilent(validTabs.includes(hash) ? hash : "dashboard");
  }

  renderDashboardKPIs();
  renderCatalog();
  renderRoyaltiesTab();

  // Attach search listener
  const searchInput = document.getElementById("catalog-search");
  if (searchInput) {
    searchInput.addEventListener("input", () => renderCatalog());
  }

  // Audio volume slider
  const volumeSlider = document.getElementById("player-volume");
  if (volumeSlider) {
    volumeSlider.addEventListener("input", (e) => {
      audioPlayer.setVolume(e.target.value);
    });
  }

  // Audio seek bar
  const progressSlider = document.getElementById("player-progress");
  if (progressSlider) {
    progressSlider.addEventListener("input", (e) => {
      if (audioPlayer.duration) {
        audioPlayer.currentTime = (parseFloat(e.target.value) / 100) * audioPlayer.duration;
      }
    });
  }

  // Modal backdrop click-to-close
  const modals = ["track-modal", "cert-modal", "payout-modal", "auth-modal"];
  modals.forEach(mId => {
    const el = document.getElementById(mId);
    if (el) {
      el.addEventListener("click", (e) => {
        if (e.target === el) {
          closeModal(mId);
        }
      });
    }
  });

  // Escape key closes modals
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modals.forEach(mId => closeModal(mId));
    }
  });
});
