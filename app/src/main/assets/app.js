// @ts-nocheck
/* ============================================
   اپ دانشمند — v9.0.0 (پروفایل آبی + فروشگاه متصل)
   ============================================ */


const CATEGORIES = [
    { id: "general",     title: "🧠 اطلاعات عمومی",      file: "general.json"      },
    { id: "football",    title: "⚽ فوتبال",              file: "football.json"     },
    { id: "sports-hall", title: "🏀 بسکتبال و والیبال",   file: "sports-hall.json"  },
    { id: "geography",   title: "🌍 جغرافیا",            file: "geograghy.json"    },
    { id: "history",     title: "📜 تاریخ",               file: "history.json"      },
    { id: "computer",    title: "💻 کامپیوتر و فناوری",   file: "computer.json"     },
    { id: "games",       title: "🎮 بازی‌های ویدئویی",   file: "games.json"        },
    { id: "cinema-tv",   title: "🎬 سینما و تلویزیون",    file: "cinema-tv.json"    },
    { id: "music",       title: "🎵 موسیقی",              file: "music.json"        },
    { id: "literature",  title: "📚 ادبیات",              file: "literature.json"   },
    { id: "islamic",     title: "🕌 معارف اسلامی",        file: "islamic.json"      },
    { id: "puzzle",      title: "🧩 معما و هوش",          file: "puzzle.json"       }
];

const AVATARS = [
    "👨", "👨🏻", "👨🏼", "👨🏽", "🧔", "🧔🏻",
    "👨‍🦰", "👨‍🦱", "👱‍♂️", "👨‍🦳", "🧑‍💼", "🧑‍🎓",
    "👩", "👩🏻", "👩🏼", "👩🏽", "👩‍🦰", "👩‍🦱",
    "👱‍♀️", "👩‍🦳", "👩‍💼", "👩‍🎓", "🧕", "👸"
];

const VIP_AVATARS = [
    { id: "vip1", url: "images/avatars/avatar1.png", price: 500, category: "🌟 ویژه" },
    { id: "vip2", url: "images/avatars/avatar2.png", price: 800, category: "🌟 ویژه" }
];

const XP_PER_CORRECT = 10;
const XP_PER_LEVEL = 100;
const COINS_PER_CORRECT = 3;
const TOTAL_QUESTIONS = 10;

const MAX_HEARTS = 5;
const HEART_MAX = 5;
const HEART_REGEN_MINUTES = 30;
const HEART_BUY_COST = 200;
const DAILY_HEARTS_REWARD = 5;
const USERNAME_CHANGE_COST = 500;

const COINS_PERFECT_BONUS = 80;
const COINS_MASTER_BONUS = 150;

const QUESTION_TIME = 15;
const ONLINE_UNLOCK_LEVEL = 5;

const SIGNING_KEY = "SCIENTIST_APP_2026_SECRET_v4";

/* 🔌 API */
const API_BASE = "https://daneshmand-app.ir";
const LEAGUE_API_MODE = "online";
const LEAGUE_API_BASE = "/league";
const PVP_API_BASE = "/pvp";
/* 🏁 Speed League Config */
const SPEED_LEAGUE_API_BASE = "/speed-league";
const SPEED_LEAGUE_ENTRY_COST = 150;
const SPEED_LEAGUE_MIN_PLAYERS = 5;
const SPEED_LEAGUE_MAX_PLAYERS = 10;
const SPEED_LEAGUE_QUESTION_SECONDS = 20;
const SPEED_LEAGUE_TOTAL_MINUTES = 60;
const SPEED_LEAGUE_LOCK_BEFORE_START_MS = 2 * 60 * 1000; // 2 دقیقه

/* 🎮 PvP Config */
const PVP_TOPIC_TIME = 10;
const PVP_QUESTION_TIME = 15;
const PVP_MAX_WAIT = 30;
const PVP_QUESTIONS_PER_SET = 5;
const PVP_TOTAL_SETS = 2;

/* 🏆 League Config */
const LEAGUE_MIN_LEVEL = 10;
const LEAGUE_QUESTION_SECONDS = 15;
const LEAGUE_FRIDAY = 5;
const LEAGUE_THURSDAY = 4;

const LEAGUE_SETTINGS = {
    MIN_PLAYERS_TO_START: 60,
    MIN_GROUP_SIZE: 5,
    MAX_GROUP_SIZE: 10,
    DEV_MIN_PLAYERS: 2
};

const LEAGUES = {
    division3: {
        id: "division3", name: "لیگ دسته ۳", emoji: "🥉", color: "#cd7f32",
        groupSize: 10, promote: 1, relegate: 0, entryFee: 100,
        rewards: { 1: 500 }
    },
    division2: {
        id: "division2", name: "لیگ دسته ۲", emoji: "🥈", color: "#94a3b8",
        groupSize: 10, promote: 1, relegate: 1, entryFee: 200,
        rewards: { 1: 800 }
    },
    division1: {
        id: "division1", name: "لیگ دسته ۱", emoji: "🥇", color: "#fbbf24",
        groupSize: 10, promote: 1, relegate: 1, entryFee: 300,
        rewards: { 1: 1200 }
    },
    premier: {
        id: "premier", name: "لیگ برتر", emoji: "👑", color: "#a855f7",
        groupSize: 10, promote: 0, relegate: 1, entryFee: 500,
        rewards: { 1: 2500 }
    }
};

const LEAGUE_ORDER = ["division3", "division2", "division1", "premier"];

/* 🔑 JWT Token */
const Auth = {
    setToken(token) {
        if (token) localStorage.setItem("auth_token", token);
    },
    getToken() {
        return localStorage.getItem("auth_token");
    },
    clear() {
        localStorage.removeItem("auth_token");
    }
};

async function supabaseFetch(path, options = {}) {
    const token = Auth.getToken();
    const url = API_BASE + "/" + path;
    
    const method = options.method || "POST";
    const isGet = method === "GET";
    
    const headers = {
        "Content-Type": "application/json",
        ...(token ? { "Authorization": "Bearer " + token } : {}),
        ...(options.headers || {})
    };
    
    const fetchOptions = { method: method, headers: headers };
    
    if (!isGet && options.body) {
        fetchOptions.body = options.body;
    }
    try {
    const response = await fetch(url, fetchOptions);
    const text = await response.text();
    
    // 🔥 جلوگیری از نمایش کدهای HTML (این بخش را حتما اضافه کن)
    if (text.trim().startsWith("<") || text.trim().startsWith("<!DOCTYPE")) {
        return { ok: false, error: "سرور در دسترس نیست یا خطای 404 داد." };
    }

    let data;
    try { data = JSON.parse(text); } catch (_) { data = { ok: false, error: "پاسخ نامعتبر از سرور" }; }
    
    if (data.token) Auth.setToken(data.token);
    
    return data;
} catch (err) {
    console.error("API Error:", err);
    return { ok: false, error: "خطای اتصال به اینترنت" };
}

const DIFFICULTY_MIX = {
    easy:    { easy: 0.7,  medium: 0.3,  hard: 0.0  },
    medium:  { easy: 0.2,  medium: 0.5,  hard: 0.3  },
    hard:    { easy: 0.0,  medium: 0.3,  hard: 0.7  },
    random:  { easy: 0.33, medium: 0.34, hard: 0.33 }
};

const BANNED_ROOTS = [
    "کوس", "کیر", "کس", "کش", "جنده", "حروم", "خارکسه",
    "مادرجنده", "پدرسگ", "بیشرف", "دیوث", "قرمساق",
    "لخت", "سکسی", "پورن", "شهوانی", "فحش",
    "fuck", "fuk", "fck", "shit", "bitch", "ass",
    "dick", "pussy", "cock", "sex", "porn", "xxx",
    "nude", "naked", "rape", "kill", "hate", "die",
    "anal", "boob", "tits", "penis", "vagina",
    "18plus", "adult", "adult18", "sexy", "hotgirl", "hotboy"
];

const RESERVED_USERNAMES = ["admin", "system", "bot", "demo", "moderator", "support"];

let categoriesDiv = document.getElementById("categories");
let isExitingApp = false;

/* ============================================
   🔐 امنیت
   ============================================ */

function escapeHtml(text) {
    if (text === null || text === undefined) return "";
    return String(text)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;")
        .replace(/>/g, "&gt;").replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function hasCryptoSupport() {
    return !!(window.crypto && window.crypto.subtle && window.crypto.getRandomValues);
}

async function signData(data) {
    if (!hasCryptoSupport()) return "";
    const key = await crypto.subtle.importKey(
        "raw", new TextEncoder().encode(SIGNING_KEY),
        { name: "HMAC", hash: "SHA-256" }, false, ["sign"]
    );
    const signature = await crypto.subtle.sign(
        "HMAC", key, new TextEncoder().encode(JSON.stringify(data))
    );
    return Array.from(new Uint8Array(signature))
        .map(b => b.toString(16).padStart(2, "0")).join("");
}

function generateId() {
    if (hasCryptoSupport()) {
        const arr = crypto.getRandomValues(new Uint8Array(16));
        return Array.from(arr).map(b => b.toString(16).padStart(2, "0")).join("");
    }
    return "id_" + Date.now() + "_" + Math.random().toString(36).slice(2, 10);
}

/* ============================================
   🎲 تصادفی‌سازی
   ============================================ */

function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function shuffleQuestion(q) {
    if (!q || !Array.isArray(q.answers) || q.answers.length === 0) return q;
    let correctIdx = q.correct;
    if (typeof correctIdx !== "number" || correctIdx < 0 || correctIdx >= q.answers.length) {
        correctIdx = 0;
    }
    const indices = q.answers.map((_, i) => i);
    const shuffledIndices = shuffleArray(indices);
    const newAnswers = shuffledIndices.map(i => q.answers[i]);
    const newCorrect = shuffledIndices.indexOf(correctIdx);
    return {
        question: q.question,
        answers: newAnswers,
        correct: newCorrect === -1 ? 0 : newCorrect,
        difficulty: q.difficulty
    };
}

/* ============================================
   🛡️ اعتبارسنجی نام کاربری
   ============================================ */

function aggressiveNormalize(str) {
    if (!str) return "";
    let s = String(str).toLowerCase();
    s = s.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
         .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    s = s.replace(/ي/g, "ی").replace(/ك/g, "ک")
         .replace(/ة/g, "ه").replace(/ۀ/g, "ه");
    s = s.replace(/[\u064B-\u065F\u0670]/g, "");
    s = s.replace(/[\u200B-\u200F\u202A-\u202E\u2060-\u206F]/g, "");
    const leet = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "9": "g", "@": "a", "$": "s", "!": "i", "|": "i" };
    s = s.replace(/[01345789@$!|]/g, ch => leet[ch] || ch);
    s = s.replace(/[\s\.\_\-\*\#\+\/\u200c\u200d]/g, "");
    s = s.replace(/(.)\1+/g, "$1");
    return s;
}

const NORMALIZED_BANNED_ROOTS = BANNED_ROOTS.map(function(root) {
    return { raw: root.toLowerCase(), normalized: aggressiveNormalize(root) };
}).filter(function(r) { return r.normalized && r.normalized.length >= 2; });

function levenshtein(a, b) {
    if (a === b) return 0;
    if (a.length === 0) return b.length;
    if (b.length === 0) return a.length;
    const matrix = [];
    for (let i = 0; i <= b.length; i++) matrix[i] = [i];
    for (let j = 0; j <= a.length; j++) matrix[0][j] = j;
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }
    return matrix[b.length][a.length];
}

function isWhitelisted(name) {
    if (!name) return { ok: false, error: "نام کاربری خالیه" };
    if (typeof name !== "string") return { ok: false, error: "نامعتبر" };
    const trimmed = name.trim();
    if (trimmed.length < 3) return { ok: false, error: "حداقل ۳ کاراکتر" };
    if (trimmed.length > 15) return { ok: false, error: "حداکثر ۱۵ کاراکتر" };
    if (!/^[a-zA-Z0-9_\u0600-\u06FF\u200c]+$/.test(trimmed)) {
        return { ok: false, error: "فقط حروف، عدد و _" };
    }
    if (/\s/.test(trimmed)) return { ok: false, error: "فاصله مجاز نیست" };
    const letters = trimmed.match(/[a-zA-Z\u0600-\u06FF]/g) || [];
    if (letters.length < 2) return { ok: false, error: "حداقل ۲ حرف لازمه" };
    const digits = trimmed.match(/[0-9]/g) || [];
    if (digits.length > trimmed.length * 0.5) {
        return { ok: false, error: "عدد زیاد مجاز نیست" };
    }
    if (/^[0-9_]+$/.test(trimmed)) return { ok: false, error: "فقط عدد مجاز نیست" };
    return { ok: true };
}

function hasSuspiciousPattern(name) {
    const n = name.toLowerCase();
    if (/^(.)\1{2,}$/.test(n)) return true;
    if (/^(.{2,4})\1{2,}$/.test(n)) return true;
    if (/(.)\1{3,}/.test(n)) return true;
    if (/18\s*\+?|adult|sex|xxx|porn/i.test(n)) return true;
    if (/^[0-9_]+$/.test(n)) return true;
    if (/^[bcdfghjklmnpqrstvwxyz]{4,}$/i.test(n)) return true;
    return false;
}

function containsBannedRoot(name) {
    const normalized = aggressiveNormalize(name);
    if (normalized.length < 2) return false;
    const raw = name.toLowerCase().replace(/[\s\.\_\-\u200c]/g, "");
    for (let i = 0; i < NORMALIZED_BANNED_ROOTS.length; i++) {
        const root = NORMALIZED_BANNED_ROOTS[i];
        if (normalized.includes(root.normalized)) return true;
        if (raw.includes(root.raw)) return true;
        const maxDist = root.normalized.length <= 3 ? 1 : 2;
        const words = [normalized].concat(normalized.split(/[\s_]+/));
        for (let w = 0; w < words.length; w++) {
            const word = words[w];
            if (word.length < 2) continue;
            if (levenshtein(word, root.normalized) <= maxDist) return true;
        }
    }
    return false;
}

function isReservedUsername(username) {
    if (!username) return true;
    const lower = String(username).toLowerCase().trim();
    if (lower.startsWith("🤖")) return true;
    if (RESERVED_USERNAMES.indexOf(lower) !== -1) return true;
    return false;
}

const UsernameAttempts = {
    KEY: "username_attempts_v1",
    MAX_PER_HOUR: 10,
    _load() { return Storage.load(this.KEY, { count: 0, resetAt: Date.now() + 3600000 }); },
    _save(data) { Storage.save(this.KEY, data); },
    canAttempt() {
        const d = this._load();
        if (Date.now() > d.resetAt) {
            this._save({ count: 0, resetAt: Date.now() + 3600000 });
            return { ok: true };
        }
        if (d.count >= this.MAX_PER_HOUR) {
            const minutesLeft = Math.ceil((d.resetAt - Date.now()) / 60000);
            return { ok: false, error: "تلاش زیاد. " + toPersianNumber(minutesLeft) + " دقیقه صبر کن" };
        }
        return { ok: true };
    },
    record() {
        const d = this._load();
        d.count = (d.count || 0) + 1;
        this._save(d);
    }
};

function checkUsernameLive(username) {
    if (typeof username !== "string") return { ok: false, error: "نامعتبر" };
    const wl = isWhitelisted(username);
    if (!wl.ok) return wl;
    if (hasSuspiciousPattern(username)) return { ok: false, error: "این نام کاربری مجاز نیست" };
    if (containsBannedRoot(username)) return { ok: false, error: "این نام کاربری مجاز نیست" };
    if (isReservedUsername(username)) return { ok: false, error: "این نام کاربری رزرو شده" };
    return { ok: true };
}

function isValidUsername(username) {
    const rl = UsernameAttempts.canAttempt();
    if (!rl.ok) return rl;
    const check = checkUsernameLive(username);
    if (!check.ok) return check;
    UsernameAttempts.record();
    return { ok: true };
}

/* ============================================
   اعتبارسنجی شماره
   ============================================ */

function normalizePhone(phone) {
    if (!phone) return "";
    let p = String(phone).trim();
    p = p.replace(/[\s\-\(\)]/g, "");
    p = p.replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
         .replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    if (p.startsWith("+98")) p = "0" + p.slice(3);
    if (p.startsWith("0098")) p = "0" + p.slice(4);
    if (p.startsWith("98") && p.length === 12) p = "0" + p.slice(2);
    return p;
}

function isValidIranianPhone(phone) {
    return /^09\d{9}$/.test(normalizePhone(phone));
}

/* ============================================
   💾 Storage
   ============================================ */

const Storage = {
    save(key, value) {
        try {
            if (!key || typeof key !== "string") return false;
            if (value === undefined) return false;
            const serialized = JSON.stringify(value);
            if (serialized.length > 4 * 1024 * 1024) return false;
            localStorage.setItem(key, serialized);
            return true;
        } catch (e) {
            console.error("❌ Storage.save خطا:", key, e.message);
            return false;
        }
    },
    load(key, defaultValue = null) {
        try {
            if (!key || typeof key !== "string") return defaultValue;
            const raw = localStorage.getItem(key);
            if (!raw) return defaultValue;
            const parsed = JSON.parse(raw);
            return parsed !== null && parsed !== undefined ? parsed : defaultValue;
        } catch (e) {
            return defaultValue;
        }
    },
    remove(key) {
        try {
            if (!key) return;
            localStorage.removeItem(key);
        } catch (e) {}
    }
};

/* ============================================
   کاربران
   ============================================ */

const Users = {
    _cache: null,

    loadAll() {
        if (this._cache) return this._cache;
        const data = Storage.load("users_v2", {});
        this._cache = (data && typeof data === "object") ? data : {};
        return this._cache;
    },
    saveAll(users) {
        if (!users || typeof users !== "object") return false;
        this._cache = users;
        return Storage.save("users_v2", users);
    },
    invalidateCache() { this._cache = null; },

    _backup(user) {
        if (!user || !user.phone) return;
        try {
            Storage.save("user_backup_" + user.phone, { user: user, timestamp: Date.now() });
            Storage.save("stats_backup_" + user.phone, {
                xp: user.xp || 0,
                level: user.level || 1,
                coins: user.coins || 0,
                timestamp: Date.now()
            });
            if (Array.isArray(user.vipAvatars) && user.vipAvatars.length > 0) {
                const vipBackupKey = "vip_owned_" + user.phone;
                const existing = Storage.load(vipBackupKey, []);
                const merged = Array.from(new Set(existing.concat(user.vipAvatars).filter(Boolean)));
                Storage.save(vipBackupKey, merged);
            }
        } catch (e) {}
    },

    findByUsername(username) {
        const users = this.loadAll();
        if (!username) return null;
        const lower = String(username).trim().toLowerCase();
        for (const phone in users) {
            if (users[phone] && users[phone].username &&
                users[phone].username.toLowerCase() === lower) {
                return users[phone];
            }
        }
        return null;
    },

    _mergeWithLocal(serverUser) {
        if (!serverUser || !serverUser.phone) return serverUser;
        if (serverUser.vip_avatars) serverUser.vipAvatars = serverUser.vip_avatars;
if (serverUser.league_id) serverUser.leagueId = serverUser.league_id;
if (serverUser.league_joined !== undefined) serverUser.leagueJoined = serverUser.league_joined;
if (serverUser.weekly_league_points !== undefined) serverUser.weeklyLeaguePoints = serverUser.weekly_league_points;

        const phone = serverUser.phone;
        const local = Storage.load("user_" + phone, null);
        const backupWrap = Storage.load("user_backup_" + phone, null);
        const backupUser = backupWrap && backupWrap.user ? backupWrap.user : null;
        const statsBackup = Storage.load("stats_backup_" + phone, null);
        const vipBackup = Storage.load("vip_owned_" + phone, []);

        const sources = [];
        if (local && typeof local === "object") sources.push(local);
        if (backupUser && typeof backupUser === "object") sources.push(backupUser);

        const pickMaxNum = function (key, base) {
            let best = (typeof base === "number" && isFinite(base)) ? base : 0;
            for (let i = 0; i < sources.length; i++) {
                const v = sources[i][key];
                if (typeof v === "number" && isFinite(v) && v > best) best = v;
            }
            if (statsBackup && (key === "xp" || key === "level" || key === "coins")) {
                const v = statsBackup[key];
                if (typeof v === "number" && isFinite(v) && v > best) best = v;
            }
            return best;
        };

        const pickBestAvatar = function (base) {
    const candidates = [];
    if (base && typeof base === "string" && base.trim()) candidates.push(base.trim());
    for (let i = 0; i < sources.length; i++) {
        const a = sources[i].avatar;
        if (a && typeof a === "string" && a.trim()) candidates.push(a.trim());
    }
    // اولویت اول: آواتار ویژه
    for (let i = 0; i < candidates.length; i++) {
        const a = candidates[i];
        if (a.indexOf("vip") === 0 || a.indexOf("images/") !== -1) return a;
    }
    // اولویت دوم: آواتار عادی
    for (let i = 0; i < candidates.length; i++) {
        const a = candidates[i];
        if (AVATARS.indexOf(a) !== -1) return a;
    }
    return candidates[0] || base || null;
};

        const pickBestUsername = function (base) {
            if (base && String(base).trim()) return String(base).trim();
            for (let i = 0; i < sources.length; i++) {
                if (sources[i].username && String(sources[i].username).trim()) {
                    return String(sources[i].username).trim();
                }
            }
            return base || null;
        };

        const merged = Object.assign({}, local || {}, serverUser);

        merged.xp = pickMaxNum("xp", serverUser.xp);
        merged.level = Math.max(
            pickMaxNum("level", serverUser.level || 1),
            Math.floor((merged.xp || 0) / XP_PER_LEVEL) + 1
        );
        if (merged.level < 1) merged.level = 1;
        merged.coins = pickMaxNum("coins", serverUser.coins);
        merged.gamesPlayed = pickMaxNum("gamesPlayed", serverUser.gamesPlayed);
        merged.correctAnswers = pickMaxNum("correctAnswers", serverUser.correctAnswers);
        merged.wrongAnswers = pickMaxNum("wrongAnswers", serverUser.wrongAnswers);
        merged.bestScore = pickMaxNum("bestScore", serverUser.bestScore);
        merged.leagueWins = pickMaxNum("leagueWins", serverUser.leagueWins);
        merged.onlineWins = pickMaxNum("onlineWins", serverUser.onlineWins);
        merged.onlineGames = pickMaxNum("onlineGames", serverUser.onlineGames);
        merged.onlineBestScore = pickMaxNum("onlineBestScore", serverUser.onlineBestScore);

        const bestAvatar = pickBestAvatar(serverUser.avatar);
        if (bestAvatar) merged.avatar = bestAvatar;

        const bestUsername = pickBestUsername(serverUser.username);
        if (bestUsername) merged.username = bestUsername;

        let vip = Array.isArray(serverUser.vipAvatars) ? serverUser.vipAvatars.slice() : [];
        for (let i = 0; i < sources.length; i++) {
            if (Array.isArray(sources[i].vipAvatars)) {
                vip = vip.concat(sources[i].vipAvatars);
            }
        }
        if (Array.isArray(vipBackup)) vip = vip.concat(vipBackup);
        merged.vipAvatars = Array.from(new Set(vip.filter(Boolean)));

        // ✅ ادغام items (آیتم‌های فروشگاه)
        let items = Object.assign({ removeTwo: 0, extraTime: 0, rename: 0 }, serverUser.items || {});
        for (let i = 0; i < sources.length; i++) {
            if (sources[i].items && typeof sources[i].items === "object") {
                const si = sources[i].items;
                for (const k in si) {
                    if (!si.hasOwnProperty(k)) continue;
                    items[k] = Math.max(items[k] || 0, si[k] || 0);
                }
            }
        }
        merged.items = items;

        let cat = Object.assign({}, serverUser.categoryStats || {});
        for (let i = 0; i < sources.length; i++) {
            if (sources[i].categoryStats && typeof sources[i].categoryStats === "object") {
                const cs = sources[i].categoryStats;
                for (const k in cs) {
                    if (!cs.hasOwnProperty(k)) continue;
                    if (!cat[k]) cat[k] = { correct: 0, total: 0 };
                    cat[k].correct = Math.max(cat[k].correct || 0, cs[k].correct || 0);
                    cat[k].total = Math.max(cat[k].total || 0, cs[k].total || 0);
                }
            }
        }
        merged.categoryStats = cat;

        let bestSubUntil = serverUser.subscriptionUntil || 0;
        let bestSubType = serverUser.subscriptionType || null;
        for (let i = 0; i < sources.length; i++) {
            if ((sources[i].subscriptionUntil || 0) > bestSubUntil) {
                bestSubUntil = sources[i].subscriptionUntil;
                bestSubType = sources[i].subscriptionType || bestSubType;
            }
        }
        if (bestSubUntil) {
            merged.subscriptionUntil = bestSubUntil;
            merged.subscriptionType = bestSubType;
        }

        let bestTx = Array.isArray(serverUser.transactions) ? serverUser.transactions : [];
        for (let i = 0; i < sources.length; i++) {
            if (Array.isArray(sources[i].transactions) && sources[i].transactions.length > bestTx.length) {
                bestTx = sources[i].transactions;
            }
        }
        merged.transactions = bestTx;

        if (Array.isArray(serverUser.honors)) merged.honors = serverUser.honors;
        else if (!Array.isArray(merged.honors)) merged.honors = [];

        return merged;
    },
async register(phone, username, password) {
    const sendRes = await window.sendSmsCode(normalizePhone(phone));
    if (!sendRes.ok) { alert("❌ خطا در ارسال پیامک: " + sendRes.error); return { ok: false, error: sendRes.error }; }
    
    let smsCode = await new Promise((resolve) => {
    const modal = document.createElement('div');
    modal.style.cssText = 'position:fixed; inset:0; z-index:99999; background:rgba(15,23,42,0.9); display:flex; align-items:center; justify-content:center; padding:20px; direction:rtl;';
    modal.innerHTML = '<div style="background:white; border-radius:20px; padding:20px; width:100%; max-width:350px; text-align:center; font-family:inherit;"><h3 style="margin-bottom:10px; color:#1e293b;">کد پیامک شده را وارد کنید</h3><p style="font-size:12px; color:#64748b; margin-bottom:15px;">کد ۵ رقمی به شماره شما ارسال شد</p><input type="tel" id="sms_custom_input" maxlength="5" style="width:100%; padding:12px; border:2px solid #3b82f6; border-radius:12px; font-size:20px; text-align:center; letter-spacing:5px; outline:none; margin-bottom:15px; box-sizing:border-box;"><button id="sms_custom_submit" style="width:100%; padding:12px; background:#22c55e; color:white; border:none; border-radius:12px; font-size:15px; font-weight:bold; cursor:pointer; margin-bottom:10px;">تایید</button><button id="sms_custom_cancel" style="width:100%; padding:10px; background:#e2e8f0; color:#64748b; border:none; border-radius:12px; font-size:13px; font-weight:bold; cursor:pointer;">انصراف</button></div>';
    document.body.appendChild(modal);
    const input = document.getElementById('sms_custom_input');
    input.focus();
    document.getElementById('sms_custom_submit').onclick = () => { const val = input.value.trim(); modal.remove(); resolve(val); };
    document.getElementById('sms_custom_cancel').onclick = () => { modal.remove(); resolve(null); };
});

if (!smsCode) { alert("❌ شما کد را وارد نکردید!"); return { ok: false, error: "کد وارد نشد" }; }
    const checkData = await window.verifySmsCode(normalizePhone(phone), smsCode.trim(), "register_sms", username, password);
    if (!checkData.ok) { alert("❌ خطا: " + checkData.error); return { ok: false, error: checkData.error }; }
    
    Auth.setToken(checkData.token);
    const user = this._mergeWithLocal(checkData.user);
    Storage.save("currentUser_v2", user.phone);
    Storage.save("user_" + user.phone, user);
    this._backup(user);
    return { ok: true, user: user };
},

    async login(phoneOrUsername, password) {
        if (!hasCryptoSupport()) {
            return { ok: false, error: "مرورگر شما از امنیت لازم پشتیبانی نمی‌کند" };
        }
        if (!phoneOrUsername || !password)
            return { ok: false, error: "نام کاربری/شماره و رمز را وارد کن" };

        const input = String(phoneOrUsername).trim();
        const normalizedPhone = normalizePhone(input);

        let phone = normalizedPhone;
        if (!isValidIranianPhone(normalizedPhone)) {
            const localUsers = this.loadAll();
            let foundPhone = null;
            for (const p in localUsers) {
                if (localUsers[p].username &&
                    localUsers[p].username.toLowerCase() === input.toLowerCase()) {
                    foundPhone = p;
                    break;
                }
            }
            if (foundPhone) {
                phone = foundPhone;
            } else {
                return { ok: false, error: "شماره موبایل معتبر وارد کن" };
            }
        }

        try {
            const data = await supabaseFetch("auth/login", {
                method: "POST",
                body: JSON.stringify({
                    phone: phone,
                    password: password
                })
            });

            if (!data.ok) {
                return { ok: false, error: data.error || "ورود ناموفق" };
            }

            if (data.token) Auth.setToken(data.token);

            const user = this._mergeWithLocal(data.user);
            Storage.save("currentUser_v2", user.phone);
            Storage.save("user_" + user.phone, user);
            this._backup(user);

            return { ok: true, user: user };
        } catch (err) {
            console.error("Login error:", err);
            return { ok: false, error: "خطای اتصال. دوباره امتحان کن" };
        }
    },

    saveCurrent(user) {
        if (!user || !user.phone) return false;
        this._backup(user);
        const r1 = Storage.save("currentUser_v2", user.phone);
        const r2 = Storage.save("user_" + user.phone, user);
        this._cache = null;
        return r1 && r2;
    },

    loadCurrent() {
        const phone = Storage.load("currentUser_v2", null);
        if (!phone) return null;

        let user = Storage.load("user_" + phone, null);

        if (!user) {
            const backupWrap = Storage.load("user_backup_" + phone, null);
            if (backupWrap && backupWrap.user) {
                user = backupWrap.user;
                Storage.save("user_" + phone, user);
            } else {
                return null;
            }
        }

        const vipBackup = Storage.load("vip_owned_" + phone, []);
        const existingVip = Array.isArray(user.vipAvatars) ? user.vipAvatars : [];
        user.vipAvatars = Array.from(new Set(existingVip.concat(vipBackup).filter(Boolean)));

        if (!user.avatar) {
            const bw = Storage.load("user_backup_" + phone, null);
            if (bw && bw.user && bw.user.avatar) user.avatar = bw.user.avatar;
        }

        if (!Array.isArray(user.transactions)) user.transactions = [];
        if (!Array.isArray(user.bazaarConsumedTokens)) {
    user.bazaarConsumedTokens = [];
}
        if (!Array.isArray(user.honors)) user.honors = [];
        if (!user.categoryStats || typeof user.categoryStats !== "object") {
            user.categoryStats = {};
        }

        // ✅ مقداردهی اولیه items
        if (!user.items || typeof user.items !== "object") {
            user.items = { removeTwo: 0, extraTime: 0, rename: 0 };
        }
        if (typeof user.items.removeTwo !== "number") user.items.removeTwo = 0;
        if (typeof user.items.extraTime !== "number") user.items.extraTime = 0;
        if (typeof user.items.rename !== "number") user.items.rename = 0;

        const level = (typeof user.level === "number" && isFinite(user.level) && user.level >= 1)
            ? user.level : 1;
        const xp = (typeof user.xp === "number" && isFinite(user.xp) && user.xp >= 0)
            ? user.xp : 0;

        const minXPForLevel = (level - 1) * XP_PER_LEVEL;
        const maxXPForLevel = level * XP_PER_LEVEL;

        let correctedLevel = level;
        let correctedXP = xp;
        let needsFix = false;

        if (xp < minXPForLevel) {
            correctedLevel = Math.floor(xp / XP_PER_LEVEL) + 1;
            if (correctedLevel < 1) correctedLevel = 1;
            correctedXP = Math.max(xp, (correctedLevel - 1) * XP_PER_LEVEL);
            needsFix = true;
        } else if (xp >= maxXPForLevel) {
            correctedLevel = Math.floor(xp / XP_PER_LEVEL) + 1;
            needsFix = true;
        }

        if (needsFix) {
            user.level = correctedLevel;
            user.xp = correctedXP;
            Storage.save("user_" + phone, user);
        }

        return user;
    },

    async updateCurrent(partial) {
        if (!partial || typeof partial !== "object") return null;
        const user = this.loadCurrent();
        if (!user) return null;

        const allowedKeys = [
            "avatar", "xp", "level", "coins",
            "gamesPlayed", "correctAnswers", "wrongAnswers", "bestScore",
            "leagueWins", "onlineWins", "onlineGames", "onlineBestScore",
            "categoryStats",
            "items", "vipAvatars",
            "subscriptionUntil", "subscriptionType",
            "lastDailyHeartClaim",
            "adsWatchedToday", "adsResetTime",
            "transactions", "honors",
            "leagueId", "leaguePaidWeek" ,
            "leagueJoined",
            "weeklyLeaguePoints",
        
            "bazaarConsumedTokens",
              "leaguePaidAmount"
        ];

        const safeUpdates = {};
        for (const key of Object.keys(partial)) {
            if (allowedKeys.indexOf(key) === -1) continue;
            const val = partial[key];
            if (val === undefined || val === null) continue;

            if (key === "xp") {
                if (typeof val !== "number" || !isFinite(val) || val < 0) continue;
                if (partial.level === undefined) {
                    const newLevel = Math.floor(val / XP_PER_LEVEL) + 1;
                    if (newLevel >= 1 && newLevel !== user.level) {
                        safeUpdates.level = newLevel;
                    }
                }
            }
            if (key === "level") {
                if (typeof val !== "number" || !isFinite(val) || val < 1) continue;
            }
            if (key === "coins") {
                if (typeof val !== "number" || !isFinite(val) || val < 0) continue;
            }
            if (key === "vipAvatars" || key === "transactions" || key === "honors") {
                if (!Array.isArray(val)) continue;
            }
            if (key === "bazaarConsumedTokens" && !Array.isArray(val)) {
    continue;
}
            if (key === "avatar") {
                if (typeof val !== "string" || val.length === 0) continue;
            }

            safeUpdates[key] = val;
        }

        if (Object.keys(safeUpdates).length === 0) return user;

        if (safeUpdates.vipAvatars && Array.isArray(safeUpdates.vipAvatars)) {
            const existing = Array.isArray(user.vipAvatars) ? user.vipAvatars : [];
            safeUpdates.vipAvatars = Array.from(new Set(existing.concat(safeUpdates.vipAvatars).filter(Boolean)));
        }
        if (safeUpdates.transactions && Array.isArray(safeUpdates.transactions)) {
    const existing = Array.isArray(user.transactions) ? user.transactions : [];
    
    const merged = new Map();
    
    // ۱. تراکنش‌های قبلی را در نقشه ذخیره می‌کنیم
    for (const tx of existing) {
        if (tx && tx.id) {
            merged.set(tx.id, tx);
        }
    }
    
    // ۲. تراکنش‌های جدید را با تراکنش‌های قبلی ادغام می‌کنیم (آپدیت وضعیت pending به completed)
    for (const tx of safeUpdates.transactions) {
        if (!tx || !tx.id) continue;
        
        const previous = merged.get(tx.id);
        
        merged.set(
            tx.id,
            previous ? { ...previous, ...tx } : tx
        );
    }
    
    // ۳. تبدیل به آرایه و محدود کردن به ۱۰۰ تراکنش آخر
    safeUpdates.transactions = Array.from(merged.values()).slice(-100);
}

        Object.assign(user, safeUpdates);

        const saved = this.saveCurrent(user);
        if (!saved) return null;

        const users = this.loadAll();
        users[user.phone] = user;
        this.saveAll(users);

        await this._syncToAPI(user.phone, safeUpdates);

        return user;
    },

    async _syncToAPI(phone, updates) {
    if (!phone) return;
    const apiUpdates = {};
    const map = {
        gamesPlayed: "games_played", correctAnswers: "correct_answers",
        wrongAnswers: "wrong_answers", bestScore: "best_score",
        leagueWins: "league_wins", onlineWins: "online_wins",
        onlineGames: "online_games", onlineBestScore: "online_best_score",
        leagueId: "league_id", vipAvatars: "vip_avatars",
        categoryStats: "category_stats", lastDailyHeartClaim: "last_daily_heart_claim",
        subscriptionUntil: "subscription_until", subscriptionType: "subscription_type",
        items: "items", leagueJoined: "league_joined", weeklyLeaguePoints: "weekly_league_points"
    };
    for (const key in updates) {
        const apiKey = map[key] || key;
        apiUpdates[apiKey] = updates[key];
    }
    
    // 👇 اینجا await گذاشتیم تا اپلیکیشن منتظر تایید سرور بمونه
    try {
        const res = await supabaseFetch("user/update", {
            method: "POST",
            body: JSON.stringify({ updates: apiUpdates })
        });
        return res;
    } catch (err) {
        console.warn("API sync failed:", err);
        return { ok: false };
    }
},

    repairUsernameIfMissing() {
        const user = this.loadCurrent();
        if (!user) return false;
        if (user.username && user.username.trim().length > 0) return false;

        const allUsers = this.loadAll();
        if (allUsers[user.phone] && allUsers[user.phone].username) {
            user.username = allUsers[user.phone].username;
            this.saveCurrent(user);
            return true;
        }
        return false;
    },

    setUsername(newUsername) {
        const user = this.loadCurrent();
        if (!user) return { ok: false, error: "کاربر وارد نشده" };
        const check = checkUsernameLive(newUsername);
        if (!check.ok) return check;

        const existing = this.findByUsername(newUsername);
        if (existing && existing.phone !== user.phone) {
            return { ok: false, error: "این نام کاربری قبلاً گرفته شده" };
        }

        user.username = newUsername.trim();
        this.saveCurrent(user);

        this._syncToAPI(user.phone, { username: newUsername.trim() });

        const users = this.loadAll();
        users[user.phone] = user;
        this.saveAll(users);

        return { ok: true, username: user.username };
    },

    logout() {
        Storage.remove("currentUser_v2");
        Auth.clear();
        this._cache = null;
    }
};

/* ============================================
   فروشگاه
   ============================================ */

const Shop = {
    async logTransaction(user, type, amount, item = null) {
        if (!user || !user.phone) return null;
        const tx = {
            id: generateId(), type, amount, item,
            timestamp: Date.now(), phone: user.phone
        };
        tx.signature = await signData({
            id: tx.id, type: tx.type, amount: tx.amount,
            item: tx.item, timestamp: tx.timestamp, phone: tx.phone
        });

        const currentUser = Users.loadCurrent();
        if (!currentUser) return tx;

        const transactions = Array.isArray(currentUser.transactions)
            ? currentUser.transactions.slice() : [];
        transactions.push(tx);
        if (transactions.length > 100) {
            transactions.splice(0, transactions.length - 100);
        }
        Users.updateCurrent({ transactions });
        return tx;
    },

async addCoins(amount, reason, bazaarToken = null) {
    if (
        typeof amount !== "number" ||
        !Number.isFinite(amount) ||
        amount === 0
    ) {
        return false;
    }

    // خرید کافه‌بازار باید مبلغ مثبت و توکن معتبر داشته باشد.
    if (bazaarToken && amount < 0) {
        return false;
    }

    const user = Users.loadCurrent();
    if (!user) return false;

    const tokens = Array.isArray(user.bazaarConsumedTokens)
        ? user.bazaarConsumedTokens
        : [];

    // جلوگیری از دریافت دوبارهٔ سکه برای یک خرید بازار
    if (bazaarToken && tokens.includes(bazaarToken)) {
        console.warn("خرید تکراری شناسایی شد:", bazaarToken);
        return true;
    }

    const oldCoins =
        typeof user.coins === "number" &&
        Number.isFinite(user.coins)
            ? user.coins
            : 0;

    const newCoins = Math.max(
        0,
        Math.min(999999, oldCoins + amount)
    );

    const updates = {
        coins: newCoins
    };

    // موجودی و توکن خرید بازار را با هم ذخیره می‌کنیم.
    if (bazaarToken) {
        updates.bazaarConsumedTokens = [
            ...tokens,
            bazaarToken
        ];
    }

    const result = await Users.updateCurrent(updates);

    if (!result) return false;

    try {
        await this.logTransaction(
            user,
            amount < 0 ? "coin_spend" : "coin_earn",
            Math.abs(amount),
            reason
        );
    } catch (error) {
        console.error("خطا در ثبت سابقهٔ سکه:", error);
    }

    return true;
},
    async addItem(itemId, amount = 1) {
        const user = Users.loadCurrent();
        if (!user) return false;
        const items = Object.assign({ removeTwo: 0, extraTime: 0, rename: 0 }, user.items || {});
        items[itemId] = (items[itemId] || 0) + amount;
        Users.updateCurrent({ items: items });
        return true;
    }
}; // 👈 این آکولاد برای بستن کل آبجکت Shop حیاتی است!

/* ============================================
   ❤️ قلب
   ============================================ */

/* ============================================
   ❤️ قلب
   ============================================ */

const Hearts = {
    getUserKey() {
        const user = Users.loadCurrent();
        return user ? "hearts_v2_" + user.phone : null;
    },
    _load() {
        const key = this.getUserKey();
        const fallback = { count: HEART_MAX, lastRegen: Date.now() };
        if (!key) return fallback;

        let data = Storage.load(key, fallback);
        if (!data || typeof data !== "object") return fallback;
        if (typeof data.count !== "number" || !isFinite(data.count) || data.count < 0) {
            data.count = HEART_MAX;
        }
        if (data.count > HEART_MAX) data.count = HEART_MAX;
        if (typeof data.lastRegen !== "number" || !isFinite(data.lastRegen)) {
            data.lastRegen = Date.now();
        }
        if (data.lastRegen > Date.now()) data.lastRegen = Date.now();
        return data;
    },
    _save(data) {
        const key = this.getUserKey();
        if (key) Storage.save(key, data);
    },

    peek() {
        const data = this._load();
        if (data.count >= HEART_MAX) return HEART_MAX;
        const elapsed = Date.now() - data.lastRegen;
        const regen = Math.floor(elapsed / (HEART_REGEN_MINUTES * 60000));
        return Math.min(HEART_MAX, data.count + regen);
    },

    sync() {
        const data = this._load();
        const now = Date.now();
        const elapsed = now - data.lastRegen;
        const regenCount = Math.floor(elapsed / (HEART_REGEN_MINUTES * 60000));

        if (regenCount > 0 && data.count < HEART_MAX) {
            const newCount = Math.min(HEART_MAX, data.count + regenCount);
            if (newCount >= HEART_MAX) data.lastRegen = now;
            else data.lastRegen += regenCount * HEART_REGEN_MINUTES * 60000;
            data.count = newCount;
            this._save(data);
        }
        return data.count;
    },

    get() { return this.sync(); },

    use(amount = 1) {
        const data = this._load();
        const now = Date.now();
        const elapsed = now - data.lastRegen;
        const regenCount = Math.floor(elapsed / (HEART_REGEN_MINUTES * 60000));

        if (regenCount > 0 && data.count < HEART_MAX) {
            const newCount = Math.min(HEART_MAX, data.count + regenCount);
            if (newCount >= HEART_MAX) data.lastRegen = now;
            else data.lastRegen += regenCount * HEART_REGEN_MINUTES * 60000;
            data.count = newCount;
        }

        if (data.count <= 0) {
            this._save(data);
            this.updateDisplay();
            return false;
        }
        data.count = Math.max(0, data.count - amount);
        this._save(data);
        this.updateDisplay();
        return true;
    },

    add(amount = 1) {
        const data = this._load();
        const oldCount = data.count;
        data.count = Math.min(HEART_MAX, data.count + amount);
        if (data.count >= HEART_MAX || oldCount === 0) {
            data.lastRegen = Date.now();
        }
        this._save(data);
        this.updateDisplay();
        return data.count;
    },

    claimDailyHearts() {
        const user = Users.loadCurrent();
        if (!user) return { ok: false, error: "ابتدا وارد شو" };

        const now = Date.now();
        const lastClaim = user.lastDailyHeartClaim || 0;
        const HOURS_24 = 24 * 60 * 60 * 1000;

        if (now - lastClaim < HOURS_24) {
            const remaining = HOURS_24 - (now - lastClaim);
            const hours = Math.floor(remaining / 3600000);
            const minutes = Math.floor((remaining % 3600000) / 60000);
            return {
                ok: false,
                error: "قلب رایگان بعدی تا " + toPersianNumber(hours) +
                       " ساعت و " + toPersianNumber(minutes) + " دقیقه دیگه"
            };
        }

        this.add(DAILY_HEARTS_REWARD);
        Users.updateCurrent({ lastDailyHeartClaim: now });
        return { ok: true, amount: DAILY_HEARTS_REWARD };
    },

    hasDailyReward() {
        const user = Users.loadCurrent();
        if (!user) return false;
        const lastClaim = user.lastDailyHeartClaim || 0;
        return (Date.now() - lastClaim) >= (24 * 60 * 60 * 1000);
    },

    async buy() {
        const user = Users.loadCurrent();
        if (!user) return { ok: false, error: "ابتدا وارد شو" };
        if (user.coins < HEART_BUY_COST) return { ok: false, error: "سکه کافی نداری" };
        if (this.peek() >= HEART_MAX) return { ok: false, error: "قلب‌هات پره" };

        const snapshot = this._load();
        this.add(1);
        const ok = await Shop.addCoins(-HEART_BUY_COST, "heart_buy");
        if (!ok) {
            this._save(snapshot);
            this.updateDisplay();
            return { ok: false, error: "خطا در خرید — دوباره امتحان کن" };
        }
        return { ok: true };
    },

  updateDisplay() {
    let el = document.getElementById("heartsMiniDisplay");
    
    // اگه المنت نبود، خودش می‌سازد
    if (!el) {
        const topBar = document.getElementById("topBar");
        if (!topBar) {
            // اگه topBar هم نبود، یه نمایشگر شناور بالای صفحه می‌سازیم
            el = document.createElement("div");
            el.id = "heartsMiniDisplay";
            el.style.cssText = 
                "position:fixed;top:60px;left:50%;transform:translateX(-50%);z-index:9998;" +
                "display:flex;flex-direction:row!important;flex-wrap:nowrap!important;gap:4px;align-items:center;justify-content:center;width:max-content;" +
                "background:rgba(15,23,42,0.85);padding:8px 14px;border-radius:16px;" +
                "box-shadow:0 4px 15px rgba(0,0,0,0.3);";
            document.body.appendChild(el);
        } else {
            el = document.createElement("div");
            el.id = "heartsMiniDisplay";
            el.style.cssText = 
                "display:inline-flex;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center;gap:3px;width:max-content;" +
                "padding:4px 10px;background:rgba(255,255,255,0.15);" +
                "border-radius:14px;margin-right:6px;";
            topBar.appendChild(el);
        }
    }
    
    const count = this.peek();
    
    // ساخت ۵ قلب به صورت اینلاین (مستقل از CSS)
    let html = "";
    for (let i = 0; i < HEART_MAX; i++) {
        const filled = i < count;
        html += '<span style="' +
                'font-size:18px;' +
                'line-height:1;' +
                'display:inline-block;' +
                'margin:0 1px;' +
                (filled ? '' : 'opacity:0.3;filter:grayscale(100%);') +
                '">' +
                (filled ? "❤️" : "🤍") +
                '</span>';
    }
    
    // شمارنده «۳/۵» در کنار قلب‌ها
    html += '<span style="' +
            'font-size:11px;' +
            'font-weight:900;' +
            'color:#fff;' +
            'margin-right:6px;' +
            'text-shadow:0 1px 2px rgba(0,0,0,0.5);' +
            '">' +
            toPersianNumber(count) + '/' + toPersianNumber(HEART_MAX) +
            '</span>';
    
    el.innerHTML = html;
    
    // افکت قرمز وقتی قلبی نمونده
    if (count === 0) {
        el.style.animation = "pulse 1s infinite";
    } else {
        el.style.animation = "none";
    }
}  
};

/* ============================================
   🎫 اشتراک
   ============================================ */

const SUBSCRIPTIONS = {
    daily: {
        id: "daily", title: "اشتراک نامحدود", emoji: "🎫",
        price: 500, durationMs: 24 * 60 * 60 * 1000,
        color: "#10b981", shadow: "#047857",
        desc: "۲۴ ساعت بازی بدون محدودیت"
    },
    weekly: {
        id: "weekly", title: "عضویت ویژه", emoji: "💎",
        price: 2000, durationMs: 7 * 24 * 60 * 60 * 1000,
        color: "#8b5cf6", shadow: "#5b21b6",
        desc: "۷ روز بازی بدون محدودیت + ۲۰٪ تخفیف",
        badge: "محبوب‌ترین"
    },
    monthly: {
        id: "monthly", title: "VIP", emoji: "👑",
        price: 6000, durationMs: 30 * 24 * 60 * 60 * 1000,
        color: "#f59e0b", shadow: "#b45309",
        desc: "۳۰ روز بازی بدون محدودیت + ۳۳٪ تخفیف",
        badge: "بهترین ارزش"
    }
};

const Subscription = {
    isActive() {
        const user = Users.loadCurrent();
        if (!user) return false;
        return (user.subscriptionUntil || 0) > Date.now();
    },
    remainingMs() {
        const user = Users.loadCurrent();
        if (!user) return 0;
        const rem = (user.subscriptionUntil || 0) - Date.now();
        return rem > 0 ? rem : 0;
    },
    activeType() {
        const user = Users.loadCurrent();
        if (!user) return null;
        if (!this.isActive()) return null;
        return user.subscriptionType || null;
    },
    cleanup() {
        const user = Users.loadCurrent();
        if (!user) return;
        const until = user.subscriptionUntil || 0;
        if (until === 0) return;
        const GRACE_PERIOD = 60 * 60 * 1000;
        if (until + GRACE_PERIOD < Date.now() && user.subscriptionType) {
            Users.updateCurrent({ subscriptionType: null });
        }
    },
    formatRemaining() {
        const ms = this.remainingMs();
        if (ms <= 0) return "";
        const totalMin = Math.floor(ms / 60000);
        const days = Math.floor(totalMin / (60 * 24));
        const hours = Math.floor((totalMin % (60 * 24)) / 60);
        const minutes = totalMin % 60;
        if (days > 0) return toPersianNumber(days) + " روز و " + toPersianNumber(hours) + " ساعت";
        if (hours > 0) return toPersianNumber(hours) + " ساعت و " + toPersianNumber(minutes) + " دقیقه";
        return toPersianNumber(minutes) + " دقیقه";
    },
    async buy(subId) {
        const sub = SUBSCRIPTIONS[subId];
        if (!sub) return { ok: false, error: "اشتراک نامعتبر" };
        const user = Users.loadCurrent();
        if (!user) return { ok: false, error: "ابتدا وارد شو" };
        if (user.coins < sub.price) return { ok: false, error: "سکه کافی نداری" };

        const ok = await Shop.addCoins(-sub.price, "sub_" + subId);
        if (!ok) return { ok: false, error: "خطا در ثبت تراکنش" };

        const now = Date.now();
        const currentUntil = user.subscriptionUntil || 0;
        const baseTime = currentUntil > now ? currentUntil : now;
        const newUntil = baseTime + sub.durationMs;

        Users.updateCurrent({
            subscriptionUntil: newUntil,
            subscriptionType: subId
        });
        return { ok: true };
    }
};

/* ============================================
   User
   ============================================ */

let _topBarTimer = null;

const User = {
    get() { return Users.loadCurrent(); },

    async addXP(amount) {
        const user = this.get();
        if (!user) return null;
        if (typeof amount !== "number" || !isFinite(amount)) return null;
        if (Math.abs(amount) > 5000) return null;
        if (amount < 0) return null;

        const oldLevel = (typeof user.level === "number" && user.level >= 1) ? user.level : 1;
        let oldXP = (typeof user.xp === "number" && isFinite(user.xp)) ? user.xp : 0;
        const minXPForLevel = (oldLevel - 1) * XP_PER_LEVEL;
        if (oldXP < minXPForLevel) oldXP = minXPForLevel;

        let newXP = oldXP + amount;
        if (newXP < minXPForLevel) newXP = minXPForLevel;
        if (newXP > 999999) newXP = 999999;

        const newLevel = Math.floor(newXP / XP_PER_LEVEL) + 1;

        const r = Users.updateCurrent({ xp: newXP, level: newLevel });
        if (!r) return null;

        this.scheduleTopBarUpdate();
        return { leveledUp: newLevel > oldLevel, newLevel: newLevel };
    },

    async addCoins(amount) {
        if (typeof amount !== "number" || !isFinite(amount)) return;
        if (Math.abs(amount) > 100000) return;
        await Shop.addCoins(amount, "system");
        this.scheduleTopBarUpdate();
    },

    scheduleTopBarUpdate() {
        if (_topBarTimer) clearTimeout(_topBarTimer);
        _topBarTimer = setTimeout(() => {
            _topBarTimer = null;
            this.updateTopBar();
        }, 150);
    },

    updateTopBar() {
        const user = this.get();
        if (!user) return;
        const topBar = document.getElementById("topBar");
        if (topBar) topBar.style.display = "flex";
        const coinsEl = document.getElementById("coinsDisplay");
        if (coinsEl) {
            const coins = (typeof user.coins === "number" && isFinite(user.coins)) ? user.coins : 0;
            coinsEl.textContent = toPersianNumber(coins);
        }
        Hearts.updateDisplay();
    },

    hideTopBar() {
        const topBar = document.getElementById("topBar");
        if (topBar) topBar.style.display = "none";
        const bottomBar = document.getElementById("bottomBar");
        if (bottomBar) bottomBar.style.display = "none";
    },
    showBottomBar() {
        const bottomBar = document.getElementById("bottomBar");
        if (bottomBar) bottomBar.style.display = "flex";
    },
    hideBottomBar() {
        const bottomBar = document.getElementById("bottomBar");
        if (bottomBar) bottomBar.style.display = "none";
    }
};

/* ============================================
   کمکی
   ============================================ */

function toPersianNumber(num) {
    const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return String(num).replace(/\d/g, d => persian[d]).replace(/,/g, "٬");
}

function getDisplayName(user) {
    if (!user) return "کاربر";
    if (user.username && user.username.trim().length > 0) return user.username;
    if (user.phone && user.phone.length >= 4) return "کاربر " + toPersianNumber(user.phone.slice(-4));
    return "کاربر";
}

function cleanQuestionText(text) {
    if (!text) return "";
    let s = String(text).trim();
    s = s.replace(/^[\s]*[\(\[]?[۰-۹0-9]+[\)\]]?\s*[\.\-:،\)\]\/\\]\s*/, "");
    s = s.replace(/^[\s]*[\(\[]?[۰-۹0-9]+[\)\]]?\s+/, "");
    s = s.replace(/^(سوال|سؤال|question|q)\s*[۰-۹0-9]+\s*[\.\-:،\)\]]\s*/i, "");
    s = s.replace(/^q\s*[۰-۹0-9]+\s*[:\.\)]\s*/i, "");
    return s.trim();
}

function pickQuestionsByLevel(questions, difficulty) {
    const mix = DIFFICULTY_MIX[difficulty] || DIFFICULTY_MIX.medium;
    const total = Math.min(TOTAL_QUESTIONS, questions.length);

    const easyCount = Math.round(total * mix.easy);
    const hardCount = Math.round(total * mix.hard);
    const mediumCount = Math.max(0, total - easyCount - hardCount);

    const byLevel = {
        easy: questions.filter(q => (q.difficulty || "medium") === "easy"),
        medium: questions.filter(q => (q.difficulty || "medium") === "medium"),
        hard: questions.filter(q => (q.difficulty || "medium") === "hard")
    };

    Object.keys(byLevel).forEach(k => {
        byLevel[k].sort(() => Math.random() - 0.5);
    });

    const selected = [
        ...byLevel.easy.slice(0, easyCount),
        ...byLevel.medium.slice(0, mediumCount),
        ...byLevel.hard.slice(0, hardCount)
    ];

    if (selected.length < total) {
        const selectedSet = new Set(selected);
        const allRemaining = questions
            .filter(q => !selectedSet.has(q))
            .sort(() => Math.random() - 0.5);
        while (selected.length < total && allRemaining.length > 0) {
            selected.push(allRemaining.shift());
        }
    }

    return selected.sort(() => Math.random() - 0.5);
}

function isValidAvatar(avatarId, user) {
    if (!avatarId || typeof avatarId !== "string") return false;
    if (AVATARS.indexOf(avatarId) !== -1) return true;
    // اگر با vip شروع بشه، معتبره حتی اگه توی لیست نباشه
    if (avatarId.indexOf("vip") === 0) return true; 
    if (user && Array.isArray(user.vipAvatars)) {
        if (user.vipAvatars.indexOf(avatarId) !== -1) return true;
    }
    return false;
}

function getSafeAvatar(avatarId, user) {
    if (isValidAvatar(avatarId, user)) return avatarId;
    return AVATARS[0];
}

function getAvatarHTML(avatarId, size) {
    if (!avatarId) return "👤";
    const vip = VIP_AVATARS.find(v => v.id === avatarId);
    if (vip) {
        const px = size || 48;
        return '<img src="' + escapeHtml(vip.url) +
            '" alt="آواتار" style="width:' + px + 'px; height:' + px +
            'px; border-radius:50%; object-fit:cover; display:inline-block; vertical-align:middle;"' +
            ' onerror="this.style.display=\'none\';this.parentNode.textContent=\'🌟\';">';
    }
    if (AVATARS.indexOf(avatarId) === -1) return "👤";
    return escapeHtml(avatarId);
}


function resetCategoriesDiv() {
    // ظرف اصلی را نگه دار؛ فقط اگر وجود ندارد آن را بساز
    let div = document.getElementById("categories");

    if (!div) {
        div = document.createElement("div");
        div.id = "categories";
        div.className = "categories-container";

        // نوار بالا و پایین در جای خود باقی می‌مانند
        const bottomBar = document.getElementById("bottomBar");

        if (bottomBar && bottomBar.parentNode === document.body) {
            document.body.insertBefore(div, bottomBar);
        } else {
            document.body.appendChild(div);
        }
    }

    // متغیر مورد استفاده سایر توابع را به‌روز کن
    categoriesDiv = div;

    // محتوای قبلی را پاک کن، نه خود المنت را
    categoriesDiv.innerHTML = "";
}


function setActiveTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
        btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
}

function setProfilePageMode(isProfile) {
    if (isProfile) {
        document.body.classList.add("profile-page");
    } else {
        document.body.classList.remove("profile-page");
    }
}
function goTab(tabName) {
    setProfilePageMode(false);
    
    setActiveTab(tabName);
    playMusicMain();
    
    if (tabName === "home") showHomeScreen();
    if (tabName === "play") showGameModeScreen();
    if (tabName === "profile") showProfileScreen();
    if (tabName === "league") showLeagueScreen();
    if (tabName === "shop") {
        if (typeof showShopScreen === "function") {
            showShopScreen();
        } else {
            showComingSoon("فروشگاه", "🛒", "#3b82f6", "#1e40af");
        }
    }
    
    // 👇 بخش اضافه شده برای لیگ سرعت
    if (tabName === "speed-league") {
        if (typeof SpeedLeague !== "undefined") {
            SpeedLeague.showScreen();
        } else {
            console.error("فایل speedLeague.js هنوز متصل نشده است!");
        }
    }
}

function showComingSoon(title, emoji, color, shadow) {
    setProfilePageMode(false);
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:60px auto;text-align:center;padding:24px;";
    const icon = document.createElement("div");
    icon.style.cssText = "font-size:80px;margin-bottom:16px;filter:drop-shadow(0 6px 15px rgba(0,0,0,0.25));";
    icon.textContent = emoji;
    box.appendChild(icon);
    const t = document.createElement("div");
    t.style.cssText = "font-size:24px;font-weight:900;color:" + shadow + ";margin-bottom:12px;";
    t.textContent = title;
    box.appendChild(t);
    const msg = document.createElement("div");
    msg.style.cssText = "font-size:14px;font-weight:700;color:#64748b;line-height:1.8;margin-bottom:20px;";
    msg.textContent = "به‌زودی فعال می‌شه! 🚀";
    box.appendChild(msg);
    const btn = document.createElement("button");
    btn.style.cssText =
        "padding:14px 30px;border-radius:16px;" +
        "background:linear-gradient(180deg," + color + "," + shadow + ");" +
        "color:white;border:3px solid " + color + ";" +
        "font-family:inherit;font-size:15px;font-weight:900;cursor:pointer;" +
        "box-shadow:0 5px 0 " + shadow + ";";
    btn.textContent = "بازگشت به خانه";
    btn.onclick = showHomeScreen;
    box.appendChild(btn);
    categoriesDiv.appendChild(box);
}

/* ============================================
   🎵 موسیقی
   ============================================ */

function playMusicMain() {
    try {
        if (typeof Music !== "undefined" && Music.playMain) Music.playMain();
    } catch (e) {}
}
function playMusicQuiz() {
    try {
        if (typeof Music !== "undefined" && Music.playQuiz) Music.playQuiz();
    } catch (e) {}
}
function setupMusicOnClick() {
    document.addEventListener("click", function (e) {
        const btn = e.target.closest("button");
        if (!btn) return;
        if (btn.id === "musicToggleBtn") return;
        if (document.querySelector(".exit-btn")) playMusicQuiz();
        else playMusicMain();
    }, true);
}

/* ============================================
   🎉 Toast Level Up
   ============================================ */

function showLevelUpToast(newLevel) {
    const toast = document.createElement("div");
    toast.style.cssText =
        "position:fixed;top:100px;left:50%;transform:translateX(-50%);" +
        "z-index:99999;padding:16px 24px;border-radius:20px;" +
        "background:linear-gradient(135deg,#f59e0b,#fbbf24,#fde68a);" +
        "color:#78350f;font-size:16px;font-weight:900;font-family:inherit;" +
        "box-shadow:0 10px 0 #b45309,0 15px 40px rgba(245,158,11,0.5);" +
        "border:3px solid #fcd34d;text-align:center;" +
        "animation:toastSlideIn 0.5s cubic-bezier(0.34,1.56,0.64,1);";
    toast.innerHTML =
        '<div style="font-size:36px;margin-bottom:4px;">🎉</div>' +
        '<div>تبریک! سطح ' + toPersianNumber(newLevel) + ' شدی!</div>';
    document.body.appendChild(toast);

    setTimeout(function () {
        toast.style.animation = "toastSlideOut 0.4s ease forwards";
        setTimeout(function () { toast.remove(); }, 400);
    }, 2500);
}

/* ============================================
   🚪 مودال خروج
   ============================================ */

function showExitAppModal(callback) {
    const existing = document.getElementById("appExitModal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "appExitModal";
    modal.style.cssText =
        "position:fixed; inset:0; z-index:99999;" +
        "background:rgba(15,23,42,0.85);backdrop-filter:blur(10px);" +
        "display:flex; align-items:center; justify-content:center; padding:20px;";

    const card = document.createElement("div");
    card.style.cssText =
        "width:100%; max-width:380px;" +
        "background:linear-gradient(180deg,#ffffff,#f0f4ff);" +
        "border:4px solid #3b82f6; border-radius:28px;" +
        "padding:30px 24px; text-align:center;" +
        "box-shadow:0 20px 0 #1e40af,0 30px 80px rgba(30,64,175,0.5);";

    card.innerHTML =
        '<div style="font-size:60px;margin-bottom:15px;">🚪</div>' +
        '<div style="font-size:24px;font-weight:900;color:#1e293b;margin-bottom:10px;">خروج از برنامه</div>' +
        '<div style="font-size:14px;font-weight:700;color:#64748b;margin-bottom:24px;line-height:1.7;">' +
        'مطمئنی می‌خوای از برنامه خارج شی؟' +
        '<div style="margin-top:8px;font-size:12px;color:#3b82f6;font-weight:900;">✨ پیشرفتت محفوظ می‌مونه</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:1fr 1.3fr;gap:10px;">' +
        '<button type="button" id="exitStayBtn" style="padding:14px;background:linear-gradient(180deg,#22c55e,#16a34a);' +
        'color:white;border:3px solid #4ade80;border-radius:16px;' +
        'font-size:14px;font-weight:900;font-family:inherit;cursor:pointer;' +
        'box-shadow:0 5px 0 #14532d;touch-action:manipulation;">🏠 می‌مونم</button>' +
        '<button type="button" id="exitConfirmBtn" style="padding:14px;background:linear-gradient(180deg,#ef4444,#b91c1c);' +
        'color:white;border:3px solid #f87171;border-radius:16px;' +
        'font-size:15px;font-weight:900;font-family:inherit;cursor:pointer;' +
        'box-shadow:0 5px 0 #7f1d1d;touch-action:manipulation;">🚪 خروج</button>' +
        '</div>';

    modal.appendChild(card);
    document.body.appendChild(modal);

    let finished = false;
    function finish(shouldExit) {
        if (finished) return;
        finished = true;
        try { modal.remove(); } catch (e) {}
        if (typeof callback === "function") {
            try { callback(shouldExit); } catch (e) { console.error(e); }
        }
        if (shouldExit) {
            setTimeout(function () { performAppExit(); }, 30);
        }
    }

    const stayBtn = card.querySelector("#exitStayBtn");
    const confirmBtn = card.querySelector("#exitConfirmBtn");
    stayBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        finish(false);
    });
    confirmBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        finish(true);
    });
    modal.addEventListener("click", function (e) {
        if (e.target === modal) finish(false);
    });
}

/* ============================================
   📝 مودال نام کاربری
   ============================================ */

function showSetUsernameModal(onSuccess, isPaidChange) {
    if (document.getElementById("setUsernameModal")) return;
    const modal = document.createElement("div");
    modal.id = "setUsernameModal";
    modal.style.cssText =
        "position:fixed; inset:0; z-index:99999;" +
        "background:rgba(15,23,42,0.9);backdrop-filter:blur(12px);" +
        "display:flex; align-items:center; justify-content:center;padding:20px;";
    const card = document.createElement("div");
    card.style.cssText =
        "width:100%; max-width:400px;" +
        "background:linear-gradient(180deg,#ffffff,#f0f4ff);" +
        "border:4px solid #3b82f6; border-radius:28px;" +
        "padding:30px 24px;" +
        "box-shadow:0 20px 0 #1e40af,0 30px 80px rgba(30,64,175,0.5);" +
        "text-align:center;";

    const user = Users.loadCurrent();
    const userCoins = user && typeof user.coins === "number" ? user.coins : 0;

    let headerHTML =
        '<div style="font-size:60px;margin-bottom:12px;">👤</div>' +
        '<div style="font-size:20px;font-weight:900;color:#1e293b;margin-bottom:8px;">' +
        'نام کاربری جدید</div>';

    if (isPaidChange) {
        const canAfford = userCoins >= USERNAME_CHANGE_COST;
        headerHTML +=
            '<div style="padding:12px;margin-bottom:16px;border-radius:14px;' +
            'background:' + (canAfford ? 'linear-gradient(135deg,#fef3c7,#fde68a)' : 'linear-gradient(135deg,#fee2e2,#fecaca)') + ';' +
            'border:3px solid ' + (canAfford ? '#fbbf24' : '#f87171') + ';' +
            'font-size:14px;font-weight:900;' +
            'color:' + (canAfford ? '#92400e' : '#991b1b') + ';">' +
            '💰 هزینه تغییر: ' + toPersianNumber(USERNAME_CHANGE_COST) + ' سکه<br>' +
            '<span style="font-size:12px;font-weight:700;">موجودی شما: ' +
            toPersianNumber(userCoins) + ' سکه</span></div>';
    } else {
        headerHTML +=
            '<div style="padding:12px;margin-bottom:16px;border-radius:14px;' +
            'background:linear-gradient(135deg,#d1fae5,#a7f3d0);' +
            'border:3px solid #10b981;font-size:13px;font-weight:900;color:#047857;' +
            'line-height:1.8;">✨ این تغییر <b>رایگان</b> است</div>';
    }

    card.innerHTML = headerHTML;

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "نام کاربری (۳-۱۵ کاراکتر)";
    input.maxLength = 15;
    input.style.cssText =
        "width:100%;padding:14px 16px;margin-bottom:8px;" +
        "border:3px solid #3b82f6;border-radius:14px;" +
        "font-family:inherit;font-size:15px;font-weight:900;" +
        "text-align:center;background:white;color:#1e293b;" +
        "outline:none;box-sizing:border-box;";
    card.appendChild(input);

    const hint = document.createElement("div");
    hint.style.cssText =
        "font-size:11px;font-weight:900;text-align:center;" +
        "min-height:18px;color:#94a3b8;margin-bottom:14px;line-height:1.5;";
    hint.textContent = "۳ تا ۱۵ کاراکتر — حداقل ۲ حرف";
    card.appendChild(hint);

    const errorMsg = document.createElement("div");
    errorMsg.style.cssText =
        "font-size:12px;font-weight:900;color:#dc2626;" +
        "min-height:16px;margin-bottom:10px;text-align:center;";
    card.appendChild(errorMsg);

    const saveBtn = document.createElement("button");
    saveBtn.textContent = isPaidChange
        ? "💾 ذخیره (پرداخت " + toPersianNumber(USERNAME_CHANGE_COST) + " سکه)"
        : "✅ ذخیره";
    saveBtn.style.cssText =
        "width:100%;padding:15px;border-radius:16px;" +
        "background:linear-gradient(180deg,#22c55e,#16a34a);" +
        "color:white;border:3px solid #4ade80;" +
        "font-size:15px;font-weight:900;font-family:inherit;" +
        "cursor:pointer;box-shadow:0 6px 0 #14532d;";
    card.appendChild(saveBtn);

    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "❌ انصراف";
    cancelBtn.style.cssText =
        "width:100%;padding:12px;margin-top:10px;border-radius:14px;" +
        "background:linear-gradient(180deg,#94a3b8,#64748b);" +
        "color:white;border:3px solid #cbd5e1;" +
        "font-size:14px;font-weight:900;font-family:inherit;" +
        "cursor:pointer;box-shadow:0 5px 0 #334155;";
    cancelBtn.onclick = function () { modal.remove(); };
    card.appendChild(cancelBtn);

    input.oninput = function () {
        const v = input.value.trim();
        if (v.length === 0) {
            hint.textContent = "۳ تا ۱۵ کاراکتر — حداقل ۲ حرف";
            hint.style.color = "#94a3b8";
            errorMsg.textContent = "";
            return;
        }
        const r = checkUsernameLive(v);
        if (r.ok) {
            hint.textContent = "✅ این نام کاربری مناسبه";
            hint.style.color = "#16a34a";
            errorMsg.textContent = "";
        } else {
            hint.textContent = "❌ " + r.error;
            hint.style.color = "#dc2626";
        }
    };

    saveBtn.onclick = async function () {
        const v = input.value.trim();
        const check = checkUsernameLive(v);
        if (!check.ok) {
            errorMsg.textContent = "❌ " + check.error;
            return;
        }

        saveBtn.disabled = true;
        saveBtn.style.opacity = "0.6";
        saveBtn.style.cursor = "not-allowed";
        const originalText = saveBtn.textContent;

        try {
            if (isPaidChange) {
                const currentUser = Users.loadCurrent();
                if (!currentUser) throw new Error("کاربر وارد نشده");
                if (currentUser.coins < USERNAME_CHANGE_COST) throw new Error("سکه کافی نداری!");

                saveBtn.textContent = "⏳ در حال پرداخت...";
                const paid = await Shop.addCoins(-USERNAME_CHANGE_COST, "username_change");
                if (!paid) throw new Error("خطا در پرداخت");
            }

            const r = Users.setUsername(v);
            if (!r.ok) {
                if (isPaidChange) {
                    await Shop.addCoins(USERNAME_CHANGE_COST, "username_change_refund");
                }
                throw new Error(r.error);
            }

            modal.remove();
            if (onSuccess) onSuccess(r.username);

        } catch (e) {
            errorMsg.textContent = "❌ " + e.message;
            saveBtn.disabled = false;
            saveBtn.style.opacity = "1";
            saveBtn.style.cursor = "pointer";
            saveBtn.textContent = originalText;
        }
    };

    input.onkeydown = function (e) {
        if (e.key === "Enter") saveBtn.click();
    };

    modal.appendChild(card);
    document.body.appendChild(modal);
    setTimeout(function () { input.focus(); }, 200);
}

/* ============================================
   📋 مودال اطلاعات
   ============================================ */

function showInfoModal(config) {
    if (document.getElementById("infoModal")) return;
    const modal = document.createElement("div");
    modal.id = "infoModal";
    modal.style.cssText =
        "position:fixed; inset:0; z-index:99998;" +
        "background:rgba(15,23,42,0.88);backdrop-filter:blur(12px);" +
        "display:flex; align-items:center; justify-content:center;" +
        "padding:20px; animation:modalFadeIn 0.25s ease;";
    const card = document.createElement("div");
    card.style.cssText =
        "width:100%; max-width:380px;" +
        "background:linear-gradient(180deg,#ffffff,#f0f4ff);" +
        "border:4px solid " + (config.color || "#3b82f6") + ";" +
        "border-radius:28px; padding:30px 24px; text-align:center;" +
        "box-shadow:0 20px 0 " + (config.shadow || "#1e40af") + "," +
        "0 30px 80px rgba(30,64,175,0.5);" +
        "animation:modalBounceIn 0.45s cubic-bezier(0.34,1.56,0.64,1);";
    const emoji = document.createElement("div");
    emoji.style.cssText =
        "font-size:70px;margin-bottom:16px;line-height:1;" +
        "filter:drop-shadow(0 6px 15px rgba(0,0,0,0.25));" +
        "animation:logoBounce 2s ease infinite;";
    emoji.textContent = config.emoji || "ℹ️";
    card.appendChild(emoji);
    const title = document.createElement("div");
    title.style.cssText = "font-size:22px;font-weight:900;color:#1e293b;margin-bottom:12px;";
    title.textContent = config.title || "";
    card.appendChild(title);
    const msg = document.createElement("div");
    msg.style.cssText = "font-size:14px;font-weight:700;color:#64748b;margin-bottom:24px;line-height:2;white-space:pre-line;";
    msg.textContent = config.message || "";
    card.appendChild(msg);
    if (config.showProgress && config.currentLevel) {
        const pWrap = document.createElement("div");
        pWrap.style.cssText = "width:100%;height:14px;background:#e2e8f0;border-radius:10px;overflow:hidden;margin-bottom:8px;border:2px solid #cbd5e1;";
        const pBar = document.createElement("div");
        const pct = Math.min(100, (config.currentLevel / ONLINE_UNLOCK_LEVEL) * 100);
        pBar.style.cssText = "height:100%;width:" + pct + "%;background:linear-gradient(90deg,#3b82f6,#8b5cf6,#fbbf24);background-size:200% 100%;animation:onlineEnergyFlow 2s linear infinite;border-radius:10px;transition:width 0.8s ease;";
        pWrap.appendChild(pBar);
        card.appendChild(pWrap);
        const pText = document.createElement("div");
        pText.style.cssText = "font-size:12px;font-weight:900;color:#64748b;margin-bottom:18px;";
        pText.textContent = "سطح " + toPersianNumber(config.currentLevel) + " از " + toPersianNumber(ONLINE_UNLOCK_LEVEL);
        card.appendChild(pText);
    }
    const btn = document.createElement("button");
    btn.textContent = config.buttonText || "باشه";
    btn.style.cssText =
        "width:100%;padding:15px;border-radius:16px;" +
        "background:linear-gradient(180deg," + (config.color || "#3b82f6") +
        "," + (config.shadow || "#1e40af") + ");" +
        "color:white;border:3px solid " + (config.color || "#60a5fa") + ";" +
        "font-size:16px;font-weight:900;font-family:inherit;" +
        "cursor:pointer;box-shadow:0 6px 0 " + (config.shadow || "#1e3a8a") + ";";
    btn.onclick = function () {
        modal.remove();
        if (config.onClose) config.onClose();
    };
    card.appendChild(btn);
    modal.appendChild(card);
    document.body.appendChild(modal);
    modal.onclick = function (e) {
        if (e.target === modal) {
            modal.remove();
            if (config.onClose) config.onClose();
        }
    };
}

/* ============================================
   📋 مودال تأیید
   ============================================ */

function showConfirmModal(config) {
    if (document.getElementById("confirmModal")) return;
    const modal = document.createElement("div");
    modal.id = "confirmModal";
    modal.style.cssText =
        "position:fixed; inset:0; z-index:99999;" +
        "background:rgba(15,23,42,0.88);backdrop-filter:blur(12px);" +
        "display:flex; align-items:center; justify-content:center;" +
        "padding:20px; animation:modalFadeIn 0.25s ease;";
    const card = document.createElement("div");
    card.style.cssText =
        "width:100%; max-width:380px;" +
        "background:linear-gradient(180deg,#ffffff,#f0f4ff);" +
        "border:4px solid " + (config.color || "#3b82f6") + ";" +
        "border-radius:28px; padding:30px 24px; text-align:center;" +
        "box-shadow:0 20px 0 " + (config.shadow || "#1e40af") + "," +
        "0 30px 80px rgba(30,64,175,0.5);" +
        "animation:modalBounceIn 0.45s cubic-bezier(0.34,1.56,0.64,1);";
    const emoji = document.createElement("div");
    emoji.style.cssText = "font-size:70px;margin-bottom:16px;line-height:1;filter:drop-shadow(0 6px 15px rgba(0,0,0,0.25));";
    emoji.textContent = config.emoji || "❓";
    card.appendChild(emoji);
    const title = document.createElement("div");
    title.style.cssText = "font-size:20px;font-weight:900;color:#1e293b;margin-bottom:12px;";
    title.textContent = config.title || "";
    card.appendChild(title);
    const msg = document.createElement("div");
    msg.style.cssText = "font-size:14px;font-weight:700;color:#64748b;margin-bottom:24px;line-height:2;white-space:pre-line;";
    msg.textContent = config.message || "";
    card.appendChild(msg);
    const row = document.createElement("div");
    row.style.cssText = "display:grid;grid-template-columns:1fr 1.2fr;gap:10px;";
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = config.cancelText || "لغو";
    cancelBtn.style.cssText =
        "padding:14px;background:linear-gradient(180deg,#94a3b8,#64748b);" +
        "color:white;border:3px solid #cbd5e1;border-radius:16px;" +
        "font-size:14px;font-weight:900;font-family:inherit;cursor:pointer;" +
        "box-shadow:0 5px 0 #334155;";
    cancelBtn.onclick = function () { modal.remove(); };
    row.appendChild(cancelBtn);
    const okBtn = document.createElement("button");
    okBtn.textContent = config.confirmText || "تأیید";
    okBtn.style.cssText =
        "padding:14px;background:linear-gradient(180deg," +
        (config.color || "#3b82f6") + "," +
        (config.shadow || "#1e40af") + ");" +
        "color:white;border:3px solid " + (config.color || "#60a5fa") + ";" +
        "border-radius:16px;font-size:15px;font-weight:900;" +
        "font-family:inherit;cursor:pointer;" +
        "box-shadow:0 5px 0 " + (config.shadow || "#1e3a8a") + ";";
    okBtn.onclick = function () {
        modal.remove();
        if (config.onConfirm) config.onConfirm();
    };
    row.appendChild(okBtn);
    card.appendChild(row);
    modal.appendChild(card);
    document.body.appendChild(modal);
    modal.onclick = function (e) {
        if (e.target === modal) modal.remove();
    };
}

/* ============================================
   صفحه ورود / ثبت‌نام
   ============================================ */

function showLoginScreen() {
    setProfilePageMode(false);
    User.hideTopBar();
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");

    if (!hasCryptoSupport()) {
        const warn = document.createElement("div");
        warn.style.cssText =
            "max-width:400px;margin:60px auto;padding:24px;" +
            "background:#fee2e2;border:3px solid #dc2626;border-radius:20px;" +
            "text-align:center;font-family:inherit;direction:rtl;";
        warn.innerHTML =
            '<div style="font-size:60px;margin-bottom:12px;">⚠️</div>' +
            '<div style="font-size:18px;font-weight:900;color:#991b1b;margin-bottom:10px;">' +
            'مرورگر پشتیبانی نمی‌شود</div>' +
            '<div style="font-size:13px;color:#7f1d1d;line-height:1.9;font-weight:700;">' +
            'برای استفاده از اپ دانشمند، لطفاً مرورگر خود را به‌روز کنید ' +
            'یا از Chrome / Firefox جدید استفاده کنید.</div>';
        categoriesDiv.appendChild(warn);
        return;
    }

    const card = document.createElement("div");
    card.className = "login-card";

    const logo = document.createElement("img");
    logo.className = "login-logo-img";
    logo.src = "images/scientist.png";
    logo.alt = "دانشمند";
    logo.onerror = function () {
        const emoji = document.createElement("div");
        emoji.className = "login-logo";
        emoji.textContent = "🧠";
        card.replaceChild(emoji, logo);
    };
    card.appendChild(logo);

    const title = document.createElement("h1");
    title.textContent = "دانشمند";
    card.appendChild(title);

    const subtitle = document.createElement("p");
    subtitle.className = "login-subtitle";
    subtitle.textContent = "به دنیای دانش خوش آمدید";
    card.appendChild(subtitle);

    const phoneLabel = document.createElement("label");
    phoneLabel.textContent = "📱 شماره موبایل";
    card.appendChild(phoneLabel);

    const phoneInput = document.createElement("input");
    phoneInput.type = "tel";
    phoneInput.placeholder = "۰۹۱۲۳۴۵۶۷۸۹";
    phoneInput.maxLength = 15;
    phoneInput.inputMode = "numeric";
    phoneInput.dir = "ltr";
    phoneInput.style.cssText = "text-align:center;margin-bottom:12px;";
    card.appendChild(phoneInput);

    const usernameLabel = document.createElement("label");
    usernameLabel.textContent = "👤 نام کاربری (برای ثبت‌نام)";
    card.appendChild(usernameLabel);

    const usernameInput = document.createElement("input");
    usernameInput.type = "text";
    usernameInput.placeholder = "نام کاربری (فقط برای کاربران جدید)";
    usernameInput.maxLength = 15;
    usernameInput.style.cssText = "text-align:center;margin-bottom:6px;";
    card.appendChild(usernameInput);

    const usernameHint = document.createElement("div");
    usernameHint.id = "usernameLiveHint";
    usernameHint.style.cssText =
        "font-size:11px;font-weight:900;text-align:right;" +
        "margin:0 4px 12px 0;min-height:16px;color:#94a3b8;line-height:1.5;";
    usernameHint.textContent = "۳ تا ۱۵ کاراکتر — حداقل ۲ حرف";
    card.appendChild(usernameHint);

    const passwordLabel = document.createElement("label");
    passwordLabel.textContent = "🔒 رمز عبور";
    card.appendChild(passwordLabel);

    const passwordInput = document.createElement("input");
    passwordInput.type = "password";
    passwordInput.placeholder = "حداقل ۶ کاراکتر";
    passwordInput.maxLength = 50;
    passwordInput.style.cssText = "text-align:center;margin-bottom:14px;";
    card.appendChild(passwordInput);

    const errorMsg = document.createElement("p");
    errorMsg.style.cssText =
        "color:#dc2626;font-weight:900;font-size:13px;" +
        "min-height:20px;text-align:center;margin:8px 0;";
    card.appendChild(errorMsg);

    const actionBtn = document.createElement("button");
    actionBtn.className = "login-btn primary";
    actionBtn.textContent = "ورود";
    card.appendChild(actionBtn);

    const registerBtn = document.createElement("button");
    registerBtn.type = "button";
    registerBtn.className = "login-btn";
    registerBtn.textContent = "ثبت‌نام";
    registerBtn.style.cssText = "margin-top:10px;background:#e2e8f0;color:#0f172a;";
    card.appendChild(registerBtn);

    const hint = document.createElement("p");
    hint.textContent = "🎁 کاربر جدید: ۵۰ سکه هدیه + ۱۰ قلب رایگان";
    hint.style.cssText = "font-size:11px;color:#16a34a;margin-top:14px;text-align:center;font-weight:900;line-height:1.8;";
    card.appendChild(hint);

    async function submitAuth(mode) {
        errorMsg.textContent = "";
        actionBtn.disabled = true;
        registerBtn.disabled = true;
        const oldLogin = actionBtn.textContent;
        const oldRegister = registerBtn.textContent;
        if (mode === "login") actionBtn.textContent = "⏳ لطفاً صبر کن...";
        else registerBtn.textContent = "⏳ لطفاً صبر کن...";
        try {
            const phone = phoneInput.value.trim();
            const username = usernameInput.value.trim();
            const password = passwordInput.value;
            if (!isValidIranianPhone(phone)) {
                errorMsg.textContent = "❌ شماره موبایل معتبر وارد کن";
                return;
            }
            if (!password || password.length < 6) {
                errorMsg.textContent = "❌ رمز باید حداقل ۶ کاراکتر باشد";
                return;
            }

            if (mode === "login") {
                const result = await Users.login(phone, password);
                if (!result.ok) {
                    errorMsg.textContent = "❌ " + result.error;
                    return;
                }
                Users.saveCurrent(result.user);
                if (!result.user.username || result.user.username.trim().length === 0) {
                    showSetUsernameModal(function () {
                        if (!result.user.avatar) showAvatarScreen();
                        else showHomeScreen();
                    }, false);
                    return;
                }
                if (!result.user.avatar) showAvatarScreen();
                else showHomeScreen();
                return;
            }

            const nameCheck = checkUsernameLive(username);
            if (!username || !nameCheck.ok) {
                errorMsg.textContent = "❌ " + (username ? nameCheck.error : "برای ثبت‌نام، نام کاربری هم لازمه");
                usernameInput.focus();
                return;
            }

            const result = await Users.register(phone, username, password);
            if (!result.ok) {
                errorMsg.textContent = "❌ " + (result.error || "خطا");
                return;
            }
            Users.saveCurrent(result.user);
            if (!result.user.avatar) showAvatarScreen();
            else showHomeScreen();
        } catch (err) {
            console.error(err);
            errorMsg.textContent = "❌ خطا. دوباره امتحان کن";
        } finally {
            actionBtn.disabled = false;
            registerBtn.disabled = false;
            actionBtn.textContent = oldLogin;
            registerBtn.textContent = oldRegister;
        }
    }
    
     actionBtn.onclick = function () { submitAuth("login"); };
registerBtn.onclick = function () { submitAuth("register"); };

    usernameInput.oninput = function () {
        const v = usernameInput.value.trim();
        if (v.length === 0) {
            usernameHint.textContent = "۳ تا ۱۵ کاراکتر — حداقل ۲ حرف";
            usernameHint.style.color = "#94a3b8";
            return;
        }
        const r = checkUsernameLive(v);
        if (r.ok) {
            usernameHint.textContent = "✅ این نام کاربری مناسبه";
            usernameHint.style.color = "#16a34a";
        } else {
            usernameHint.textContent = "❌ " + r.error;
            usernameHint.style.color = "#dc2626";
        }
    };

    categoriesDiv.appendChild(card);
}

/* ============================================
   انتخاب آواتار
   ============================================ */

function showAvatarScreen(returnTo) {
    setProfilePageMode(false);
    User.hideTopBar();
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    playMusicMain();
    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    const card = document.createElement("div");
    card.className = "avatar-picker";
    const title = document.createElement("h2");
    title.textContent = "آواتار خود را انتخاب کنید";
    card.appendChild(title);
    const subtitle = document.createElement("p");
    subtitle.style.cssText = "color:var(--text-3);font-size:13px;margin-bottom:20px;font-weight:600;";
    subtitle.textContent = "این آواتار در پروفایل شما نمایش داده می‌شه";
    card.appendChild(subtitle);
    let selectedAvatar = getSafeAvatar(user.avatar, user);
    const preview = document.createElement("div");
    preview.className = "avatar-preview";
    preview.innerHTML = getAvatarHTML(selectedAvatar, 80);
    card.appendChild(preview);
    const grid = document.createElement("div");
    grid.className = "avatar-grid";
    AVATARS.forEach(function (emoji) {
        const btn = document.createElement("button");
        btn.className = "avatar-option" + (emoji === selectedAvatar ? " selected" : "");
        btn.textContent = emoji;
        btn.onclick = function () {
            selectedAvatar = emoji;
            preview.innerHTML = getAvatarHTML(emoji, 80);
            Array.from(grid.children).forEach(b => {
                b.classList.toggle("selected", b.textContent === emoji);
            });
        };
        grid.appendChild(btn);
    });
    card.appendChild(grid);
    const continueBtn = document.createElement("button");
    continueBtn.className = "login-btn secondary";
    continueBtn.textContent = "انتخاب و ادامه";
    continueBtn.onclick = function () {
        Users.updateCurrent({ avatar: selectedAvatar });
        if (returnTo === "profile") showProfileScreen();
        else showHomeScreen();
    };
    card.appendChild(continueBtn);
    categoriesDiv.appendChild(card);
}

/* ============================================
   🌟 آواتارهای VIP
   ============================================ */

function showVipAvatarScreen() {
    setProfilePageMode(false);
    User.hideTopBar();
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    playMusicMain();

    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }

    const userCoins = typeof user.coins === "number" ? user.coins : 0;
    const ownedVips = Array.isArray(user.vipAvatars) ? user.vipAvatars : [];

    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.textContent = "← بازگشت به پروفایل";
    backBtn.onclick = showProfileScreen;
    categoriesDiv.appendChild(backBtn);

    const header = document.createElement("div");
    header.style.cssText =
        "position:relative;background:linear-gradient(135deg,#f59e0b,#fbbf24,#fde68a);" +
        "border-radius:24px;padding:24px 20px;text-align:center;color:#78350f;" +
        "box-shadow:0 10px 30px rgba(245,158,11,0.4);margin-bottom:18px;" +
        "border:3px solid #fcd34d;";
    header.innerHTML =
        '<div style="font-size:60px;margin-bottom:8px;">🌟</div>' +
        '<div style="font-size:22px;font-weight:900;">آواتارهای ویژه</div>' +
        '<div style="font-size:13px;margin-top:6px;font-weight:900;">' +
        '💰 موجودی شما: ' + toPersianNumber(userCoins) + ' سکه</div>';
    categoriesDiv.appendChild(header);

    const list = document.createElement("div");
    list.style.cssText = "display:flex;flex-direction:column;gap:14px;";

    VIP_AVATARS.forEach(function (vip) {
        const isOwned = ownedVips.indexOf(vip.id) !== -1;
        const isSelected = user.avatar === vip.id;
        const canAfford = userCoins >= vip.price;

        const card = document.createElement("div");
        card.style.cssText =
            "position:relative;padding:18px;background:white;" +
            "border:3px solid " + (isSelected ? "#8b5cf6" : (isOwned ? "#10b981" : "#fbbf24")) + ";" +
            "border-radius:20px;display:flex;align-items:center;gap:16px;" +
            "box-shadow:0 5px 0 " + (isSelected ? "#5b21b6" : (isOwned ? "#047857" : "#b45309")) + ";";

        const avatarBox = document.createElement("div");
        avatarBox.style.cssText =
            "width:80px;height:80px;border-radius:50%;overflow:hidden;" +
            "border:3px solid " + (isOwned ? "#10b981" : "#fbbf24") + ";" +
            "background:linear-gradient(135deg,#fef3c7,#fde68a);" +
            "display:flex;align-items:center;justify-content:center;flex-shrink:0;";
        const img = document.createElement("img");
        img.src = vip.url;
        img.alt = vip.id;
        img.style.cssText = "width:100%;height:100%;object-fit:cover;";
        img.onerror = function () {
            avatarBox.innerHTML = '<span style="font-size:36px;">🌟</span>';
        };
        avatarBox.appendChild(img);
        card.appendChild(avatarBox);

        const info = document.createElement("div");
        info.style.cssText = "flex:1;";
        const nameEl = document.createElement("div");
        nameEl.textContent = "آواتار " + vip.category;
        nameEl.style.cssText = "font-size:16px;font-weight:900;color:#1e293b;margin-bottom:6px;";
        info.appendChild(nameEl);

        if (isOwned) {
            const status = document.createElement("div");
            status.textContent = "✅ خریداری شده";
            status.style.cssText = "font-size:12px;font-weight:900;color:#10b981;";
            info.appendChild(status);
        } else {
            const priceEl = document.createElement("div");
            priceEl.textContent = "🪙 " + toPersianNumber(vip.price) + " سکه";
            priceEl.style.cssText = "font-size:14px;font-weight:900;color:" + (canAfford ? "#d97706" : "#dc2626") + ";";
            info.appendChild(priceEl);
        }
        card.appendChild(info);

        const actionBtn = document.createElement("button");
        if (isSelected) {
            actionBtn.textContent = "✅ فعال";
            actionBtn.style.cssText =
                "padding:10px 18px;border-radius:14px;" +
                "background:linear-gradient(180deg,#10b981,#047857);" +
                "color:white;border:3px solid #34d399;" +
                "font-family:inherit;font-size:13px;font-weight:900;" +
                "cursor:default;box-shadow:0 4px 0 #065f46;";
            actionBtn.disabled = true;
         } else if (isOwned) {
    actionBtn.textContent = "🎨 انتخاب";
    actionBtn.style.cssText =
        "padding:10px 18px;border-radius:14px;" +
        "background:linear-gradient(180deg,#8b5cf6,#7c3aed);" +
        "color:white;border:3px solid #c4b5fd;" +
        "font-family:inherit;font-size:13px;font-weight:900;" +
        "cursor:pointer;box-shadow:0 4px 0 #5b21b6;";
    actionBtn.onclick = async function () {
        const current = Users.loadCurrent();
        const owned = Array.isArray(current.vipAvatars) ? current.vipAvatars.slice() : [];
        if (owned.indexOf(vip.id) === -1) owned.push(vip.id);
        await Users.updateCurrent({ vipAvatars: owned, avatar: vip.id });
        
        showInfoModal({
            emoji: "🎨", title: "آواتار انتخاب شد!",
            message: "حالا آواتار ویژه‌ت فعاله",
            color: "#8b5cf6", shadow: "#5b21b6",
            onClose: showVipAvatarScreen
        });
    };
        } else {
            actionBtn.textContent = "🛒 خرید";
            actionBtn.style.cssText =
                "padding:10px 18px;border-radius:14px;" +
                "background:linear-gradient(180deg," +
                (canAfford ? "#f59e0b,#d97706" : "#94a3b8,#64748b") + ");" +
                "color:white;border:3px solid " + (canAfford ? "#fcd34d" : "#cbd5e1") + ";" +
                "font-family:inherit;font-size:13px;font-weight:900;" +
                "cursor:pointer;box-shadow:0 4px 0 " + (canAfford ? "#b45309" : "#334155") + ";";
            actionBtn.onclick = function () {
                const u = Users.loadCurrent();
                if (!u) return;
                if (u.coins < vip.price) {
                    showInfoModal({
                        emoji: "💰", title: "سکه کافی نداری!",
                        message: "برای خرید این آواتار به " + toPersianNumber(vip.price) + " سکه نیاز داری.\n" +
                            "موجودی فعلی: " + toPersianNumber(u.coins) + " سکه",
                        color: "#dc2626", shadow: "#7f1d1d"
                    });
                    return;
                }
                showConfirmModal({
                    emoji: "🌟", title: "خرید آواتار ویژه",
                    message: "قیمت: " + toPersianNumber(vip.price) + " سکه\n" +
                        "موجودی بعد از خرید: " + toPersianNumber(u.coins - vip.price) + " سکه",
                    color: "#f59e0b", shadow: "#b45309",
                    confirmText: "🛒 خرید", cancelText: "لغو",
                    onConfirm: async function () {
                        const paid = await Shop.addCoins(-vip.price, "vip_avatar_" + vip.id);
                        if (!paid) {
                            showInfoModal({ emoji: "⚠️", title: "خطا", message: "پرداخت انجام نشد", color: "#dc2626", shadow: "#7f1d1d" });
                            return;
                        }
                        const current = Users.loadCurrent();
                        const owned = Array.isArray(current.vipAvatars) ? current.vipAvatars.slice() : [];
                        if (owned.indexOf(vip.id) === -1) owned.push(vip.id);

                        const vipBackupKey = "vip_owned_" + current.phone;
                        const globalOwned = Storage.load(vipBackupKey, []);
                        if (globalOwned.indexOf(vip.id) === -1) {
                            globalOwned.push(vip.id);
                            Storage.save(vipBackupKey, globalOwned);
                        }

                        Users.updateCurrent({ vipAvatars: owned, avatar: vip.id });
                        showInfoModal({
                            emoji: "🌟", title: "آواتار ویژه گرفتی!",
                            message: "حالا آواتار ویژه‌ت فعاله",
                            color: "#f59e0b", shadow: "#b45309",
                            buttonText: "عالیه! 🎉",
                            onClose: showVipAvatarScreen
                        });
                    }
                });
            };
        }
        card.appendChild(actionBtn);
        list.appendChild(card);
    });

    categoriesDiv.appendChild(list);

    const tip = document.createElement("div");
    tip.style.cssText =
        "padding:14px 16px;margin-top:16px;border-radius:16px;" +
        "background:linear-gradient(135deg,#fef3c7,#fde68a);" +
        "border:2px dashed #f59e0b;text-align:center;" +
        "font-size:12px;font-weight:900;color:#78350f;line-height:1.9;";
    tip.innerHTML = '🌟 آواتارهای ویژه یه‌بار خریداری می‌شن و <b>همیشه مال تو می‌مونن</b>';
    categoriesDiv.appendChild(tip);
}

/* ============================================
   🎮 رندر کارت حریف
   ============================================ */

function renderOpponentCard(opponent, options) {
    const opts = options || {};
    const size = opts.size || 60;
    const showLevel = opts.showLevel !== false;
    const showStatus = opts.showStatus || false;
    const statusText = opts.statusText || "";
    const statusColor = opts.statusColor || "#10b981";

    const card = document.createElement("div");
    card.style.cssText =
        "display:flex;flex-direction:column;align-items:center;gap:8px;" +
        "padding:14px 12px;background:white;border-radius:18px;" +
        "border:3px solid " + (opts.borderColor || "#3b82f6") + ";" +
        "box-shadow:0 5px 0 " + (opts.shadowColor || "#1e40af") + ";" +
        "min-width:120px;";

    const avatarWrapper = document.createElement("div");
    avatarWrapper.style.cssText = "position:relative;width:" + (size + 10) + "px;height:" + (size + 10) + "px;";

    const ring = document.createElement("div");
    ring.style.cssText =
        "position:absolute;inset:0;border-radius:50%;" +
        "border:3px solid " + (opts.borderColor || "#3b82f6") + ";" +
        "animation:pulse 2s ease infinite;";
    avatarWrapper.appendChild(ring);

    const avatar = document.createElement("div");
    avatar.style.cssText =
        "position:absolute;inset:5px;border-radius:50%;" +
        "background:linear-gradient(135deg,#dbeafe,#bfdbfe);" +
        "display:flex;align-items:center;justify-content:center;" +
        "font-size:" + Math.round(size * 0.6) + "px;overflow:hidden;";
    avatar.innerHTML = getAvatarHTML(opponent.avatar, size);
    avatarWrapper.appendChild(avatar);
    card.appendChild(avatarWrapper);

    const name = document.createElement("div");
    name.textContent = getDisplayName(opponent);
    name.style.cssText =
        "font-size:14px;font-weight:900;color:#1e293b;" +
        "text-align:center;max-width:130px;" +
        "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
    card.appendChild(name);

    if (showLevel) {
        const level = document.createElement("div");
        level.textContent = "🏆 سطح " + toPersianNumber(opponent.level || 1);
        level.style.cssText = "font-size:11px;font-weight:900;color:#64748b;background:#f1f5f9;padding:3px 10px;border-radius:10px;";
        card.appendChild(level);
    }

    if (showStatus && statusText) {
        const status = document.createElement("div");
        status.textContent = statusText;
        status.style.cssText =
            "font-size:10px;font-weight:900;color:white;" +
            "background:" + statusColor + ";padding:3px 10px;border-radius:10px;margin-top:2px;";
        card.appendChild(status);
    }

    return card;
}

/* ============================================
   📚 صفحه‌ی اصلی
   ============================================ */
   
function showHomeScreen() {
    setProfilePageMode(false);
    
    if (typeof clearPvPTimer === "function") clearPvPTimer();
    if (typeof clearLeagueTimer === "function") clearLeagueTimer();
    if (typeof clearLeaguePoll === "function") clearLeaguePoll();

    resetCategoriesDiv();

    // پاک‌کردن استایل پس‌زمینه حالت بقا
    categoriesDiv.style.removeProperty("background");
    categoriesDiv.style.removeProperty("background-image");
    categoriesDiv.style.removeProperty("background-size");
    categoriesDiv.style.removeProperty("animation");

    categoriesDiv.classList.add("no-scroll");
    User.showBottomBar();
    setActiveTab("home");
    playMusicMain();

    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    User.updateTopBar();
    Hearts.updateDisplay();

    if (!isValidAvatar(user.avatar, user)) {
        const safeAvatar = AVATARS[0];
        Users.updateCurrent({ avatar: safeAvatar });
        user.avatar = safeAvatar;
    }

    // ظرف اصلی صفحه با استایل کوییزتاک
    const box = document.createElement("div");
    box.style.cssText =
        "max-width:520px;margin:0 auto;width:100%;height:100%;" +
        "display:flex;flex-direction:column;gap:16px;justify-content:center;" +
        "padding: 10px 4px; box-sizing: border-box;";

    // کارت پروفایل 3D (آبی آسمانی و کوتاه‌تر)
    const card = document.createElement("div");
    card.className = "home-profile-card";
    card.style.cssText = 
        "background: linear-gradient(180deg, #e0f2fe, #bae6fd);" +
        "border: 4px solid #0ea5e9; border-radius: 24px;" +
        "padding: 16px 20px; box-shadow: 0 8px 0 #0284c7;" +
        "position: relative; display: flex; flex-direction: column; align-items: center; gap: 10px;";

    const name = document.createElement("div");
    name.textContent = getDisplayName(user);
    name.style.cssText = 
        "font-size: 22px; font-weight: 900; color: #1e293b;" +
        "text-shadow: 0 2px 0 rgba(0,0,0,0.05); margin-bottom: 4px;";
    card.appendChild(name);

    const midRow = document.createElement("div");
    midRow.style.cssText = "display:flex; align-items:center; justify-content:center; gap:20px; width:100%;";

    // آواتار با قاب طلایی
    const avatarWrapper = document.createElement("div");
    avatarWrapper.style.cssText = 
        "width: 76px; height: 76px; border-radius: 50%;" +
        "background: linear-gradient(135deg, #fcd34d, #f59e0b);" +
        "display: flex; align-items: center; justify-content: center;" +
        "border: 4px solid #fff; box-shadow: 0 6px 0 #b45309;" +
        "position: relative; overflow: hidden; flex-shrink: 0;";
    
    const avatar = document.createElement("div");
    avatar.style.cssText = "font-size: 50px; line-height: 1;";
    avatar.innerHTML = getAvatarHTML(user.avatar, 60);
    avatarWrapper.appendChild(avatar);
    midRow.appendChild(avatarWrapper);

    // آمار سطح و امتیاز
    const statsGrid = document.createElement("div");
    statsGrid.style.cssText = "display: flex; gap: 10px; flex: 1;";

    const levelBox = document.createElement("div");
    levelBox.style.cssText = 
        "flex: 1; background: #fef3c7; border: 3px solid #f59e0b;" +
        "border-radius: 16px; padding: 10px; text-align: center;" +
        "box-shadow: 0 5px 0 #b45309; display: flex; flex-direction: column; align-items: center; justify-content: center;";
    levelBox.innerHTML =
        '<span style="font-size: 24px; margin-bottom: 4px;">🏆</span>' +
        '<span style="font-size: 20px; font-weight: 900; color: #92400e;">' + toPersianNumber(user.level || 1) + '</span>' +
        '<span style="font-size: 11px; font-weight: 900; color: #b45309;">سطح</span>';
    statsGrid.appendChild(levelBox);

    const xpInLevel = (user.xp || 0) - ((user.level || 1) - 1) * XP_PER_LEVEL;
    const xpBox = document.createElement("div");
    xpBox.style.cssText = 
        "flex: 1; background: #e0e7ff; border: 3px solid #6366f1;" +
        "border-radius: 16px; padding: 10px; text-align: center;" +
        "box-shadow: 0 5px 0 #4338ca; display: flex; flex-direction: column; align-items: center; justify-content: center;";
    xpBox.innerHTML =
        '<span style="font-size: 24px; margin-bottom: 4px;">⭐</span>' +
        '<span style="font-size: 20px; font-weight: 900; color: #3730a3;">' + toPersianNumber(Math.max(0, xpInLevel)) + '</span>' +
        '<span style="font-size: 11px; font-weight: 900; color: #4338ca;">امتیاز</span>';
    statsGrid.appendChild(xpBox);
    
    midRow.appendChild(statsGrid);
    card.appendChild(midRow);
    box.appendChild(card);

    // ==========================================
    // 🏁 بنر لیگ سرعت (اضافه شده)
    // ==========================================
    const speedLeagueBanner = document.createElement("button");
    speedLeagueBanner.style.cssText =
        "width: 100%; padding: 16px 20px; margin-top: 8px;" +
        "display: flex; align-items: center; justify-content: space-between;" +
        "background: linear-gradient(135deg, #3b82f6, #8b5cf6);" +
        "border: 4px solid #60a5fa; border-radius: 20px; color: white;" +
        "font-family: inherit; cursor: pointer;" +
        "box-shadow: 0 8px 0 #1e3a8a; transition: transform 0.1s, box-shadow 0.1s;";
    
    // افکت کلیک سه‌بعدی
    speedLeagueBanner.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #1e3a8a"; };
    speedLeagueBanner.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #1e3a8a"; };
    speedLeagueBanner.onmouseleave = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #1e3a8a"; };

    speedLeagueBanner.innerHTML =
        '<div style="display:flex; align-items:center; gap:10px;">' +
            '<span style="font-size: 32px; filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));">🏁</span>' +
            '<div style="text-align: right;">' +
                '<div style="font-size: 16px; font-weight: 900;">لیگ سرعت دانشمندان</div>' +
                '<div style="font-size: 12px; font-weight: 700; color: #bfdbfe; margin-top: 2px;">ثبت‌نام کن و جایزه بگیر!</div>' +
            '</div>' +
        '</div>' +
        '<span style="font-size: 20px;">⏰</span>';
        
    speedLeagueBanner.onclick = function () {
        if (typeof goTab === "function") {
            goTab("speed-league");
        } else {
            alert("صفحه لیگ سرعت در حال ساخت است...");
        }
    };
    box.appendChild(speedLeagueBanner);
    // ==========================================
    // پایان بنر لیگ سرعت
    // ==========================================

    // دکمه دریافت قلب رایگان (سه‌بعدی)
    if (Hearts.hasDailyReward()) {
        const dailyBtn = document.createElement("button");
        dailyBtn.style.cssText =
            "width: 100%; padding: 16px 20px; margin-top: 8px;" +
            "display: flex; align-items: center; justify-content: center; gap: 12px;" +
            "background: linear-gradient(180deg, #ec4899, #db2777);" +
            "border: 4px solid #fbcfe8; border-radius: 20px; color: white;" +
            "font-family: inherit; font-size: 16px; font-weight: 900; cursor: pointer;" +
            "box-shadow: 0 8px 0 #831843; transition: transform 0.1s, box-shadow 0.1s;";
        
        dailyBtn.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #831843"; };
        dailyBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #831843"; };
        dailyBtn.onmouseleave = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #831843"; };

        dailyBtn.innerHTML =
            '<span style="font-size: 28px;">🎁</span>' +
            '<span>دریافت ' + toPersianNumber(DAILY_HEARTS_REWARD) + ' قلب رایگان!</span>';
        
        dailyBtn.onclick = function () {
            const r = Hearts.claimDailyHearts();
            if (r.ok) {
                showInfoModal({
                    emoji: "🎁", title: "قلب‌های رایگان گرفتی!",
                    message: "+" + toPersianNumber(r.amount) + " ❤️ به قلبهات اضافه شد",
                    color: "#ec4899", shadow: "#831843",
                    buttonText: "عالیه! 💖",
                    onClose: showHomeScreen
                });
            } else {
                showInfoModal({
                    emoji: "⏳", title: "صبر کن!",
                    message: r.error,
                    color: "#f59e0b", shadow: "#b45309",
                    buttonText: "باشه"
                });
            }
        };
        box.appendChild(dailyBtn);
    }

    // نشانگر اشتراک
    if (Subscription.isActive()) {
        const sub = SUBSCRIPTIONS[Subscription.activeType()];
        if (sub) {
            const badge = document.createElement("div");
            badge.style.cssText =
                "display: flex; align-items: center; justify-content: center; gap: 10px;" +
                "padding: 16px 18px; margin-top: 8px;" +
                "background: linear-gradient(180deg, " + sub.color + ", " + sub.shadow + ");" +
                "border: 4px solid rgba(255,255,255,0.6); border-radius: 20px; color: white;" +
                "box-shadow: 0 8px 0 " + sub.shadow + ";";
            badge.innerHTML =
                '<span style="font-size: 32px;">' + sub.emoji + '</span>' +
                '<div style="text-align:right;">' +
                '<div style="font-size: 15px; font-weight: 900;">' + sub.title + ' فعال</div>' +
                '<div style="font-size: 12px; font-weight: 700; opacity: 0.95; margin-top: 2px;">' +
                '⏰ ' + Subscription.formatRemaining() + ' باقی مانده</div></div>';
            box.appendChild(badge);
        }
    }

    // کادر راهنما
    const tip = document.createElement("div");
    tip.style.cssText =
        "padding: 16px; margin-top: 12px; border-radius: 20px;" +
        "background: linear-gradient(180deg, #f8fafc, #e2e8f0);" +
        "border: 3px dashed #64748b; text-align: center;" +
        "font-size: 13px; font-weight: 900; color: #334155; line-height: 1.8;" +
        "box-shadow: 0 5px 0 #cbd5e1;";
    tip.innerHTML = '💡 برای شروع بازی به تب <b style="color:#8b5cf6;">🎮 بازی</b> برو!';
    box.appendChild(tip);

    categoriesDiv.appendChild(box);
}

/* ============================================
   🎯 حالت بازی
   ============================================ */

function showGameModeScreen() {
    setProfilePageMode(false);
    
    if (typeof clearPvPTimer === "function") clearPvPTimer();
    if (typeof clearLeagueTimer === "function") clearLeagueTimer();
    if (typeof clearLeaguePoll === "function") clearLeaguePoll();

    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("play");
    playMusicMain();
    const user = Users.loadCurrent();
    if (user) User.updateTopBar();

    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.textContent = "← بازگشت";
    backBtn.onclick = showHomeScreen;
    categoriesDiv.appendChild(backBtn);

    const modeTitle = document.createElement("h3");
    modeTitle.textContent = "🎯 حالت بازی رو انتخاب کن";
    modeTitle.style.cssText = "margin:8px 0 14px;font-size:15px;font-weight:900;color:#1e40af;text-align:center;";
    categoriesDiv.appendChild(modeTitle);

    const modeRow = document.createElement("div");
    modeRow.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px;";

    const randomBtn = document.createElement("button");
    randomBtn.style.cssText =
        "position:relative;min-height:180px;padding:0;border-radius:24px;" +
        "border:none;background:transparent;cursor:pointer;overflow:hidden;font-family:inherit;";
    const randomBg = document.createElement("div");
    randomBg.style.cssText =
        "position:absolute;inset:0;border-radius:24px;" +
        "background:linear-gradient(135deg,#1e40af 0%,#3b82f6 40%,#06b6d4 100%);" +
        "background-size:200% 200%;animation:onlineGradientMove 4s ease infinite;";
    randomBtn.appendChild(randomBg);
    const randomContent = document.createElement("div");
    randomContent.style.cssText =
        "position:relative;z-index:3;display:flex;flex-direction:column;" +
        "align-items:center;justify-content:center;gap:8px;" +
        "padding:20px 12px;text-align:center;height:100%;min-height:180px;";
    randomContent.innerHTML =
        '<div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,0.35),rgba(255,255,255,0.15));border:3px solid rgba(255,255,255,0.5);display:flex;align-items:center;justify-content:center;font-size:38px;">🎲</div>' +
        '<div style="font-size:15px;font-weight:900;color:white;text-shadow:0 2px 5px rgba(0,0,0,0.4);">حریف تصادفی</div>' +
        '<div style="font-size:10px;font-weight:700;color:rgba(255,255,255,0.95);">بازی آنلاین با یه نفر</div>';
    randomBtn.appendChild(randomContent);
    randomBtn.onclick = function () {
        if (!user) return;
        if ((user.level || 1) < ONLINE_UNLOCK_LEVEL) {
            const needed = ONLINE_UNLOCK_LEVEL - (user.level || 1);
            showInfoModal({
                emoji: "🔒", title: "بازی آنلاین هنوز باز نشده!",
                message: "برای باز شدن بازی آنلاین، به سطح " + toPersianNumber(ONLINE_UNLOCK_LEVEL) + " نیاز داری.\n" +
                    "سطح فعلی تو: " + toPersianNumber(user.level || 1) + "\n\n" +
                    "فقط " + toPersianNumber(needed) + " سطح دیگه مونده! 💪",
                color: "#f59e0b", shadow: "#b45309",
                buttonText: "باشه، تلاش می‌کنم 💪",
                showProgress: true, currentLevel: user.level || 1
            });
            return;
        }
        showPvPScreen();
    };
    modeRow.appendChild(randomBtn);

    const rankedBtn = document.createElement("button");
    rankedBtn.style.cssText =
        "position:relative;min-height:180px;padding:0;border-radius:24px;" +
        "border:none;background:transparent;cursor:pointer;overflow:hidden;font-family:inherit;";
    const rankedBg = document.createElement("div");
    rankedBg.style.cssText =
        "position:absolute;inset:0;border-radius:24px;" +
        "background:linear-gradient(135deg,#d97706 0%,#f59e0b 40%,#fbbf24 100%);" +
        "background-size:200% 200%;animation:onlineGradientMove 4s ease infinite;";
    rankedBtn.appendChild(rankedBg);
    const rankedContent = document.createElement("div");
    rankedContent.style.cssText =
        "position:relative;z-index:3;display:flex;flex-direction:column;" +
        "align-items:center;justify-content:center;gap:8px;" +
        "padding:20px 12px;text-align:center;height:100%;min-height:180px;";
    rankedContent.innerHTML =
        '<div style="width:70px;height:70px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,0.4),rgba(255,255,255,0.15));border:3px solid rgba(255,255,255,0.6);display:flex;align-items:center;justify-content:center;font-size:38px;">🏆</div>' +
        '<div style="font-size:15px;font-weight:900;color:white;text-shadow:0 2px 5px rgba(0,0,0,0.4);">بازی امتیازی</div>' +
        '<div style="font-size:10px;font-weight:700;color:rgba(255,255,255,0.95);">بازی آفلاین معمولی</div>';
    rankedBtn.appendChild(rankedContent);
    rankedBtn.onclick = function () { showDifficultySelection(); };
    modeRow.appendChild(rankedBtn);
    categoriesDiv.appendChild(modeRow);
    
    // ✅ دکمه حالت بقا
const survivalBtn = document.createElement("button");
survivalBtn.style.cssText =
    "position:relative;width:100%;padding:0;margin-top:12px;border-radius:22px;" +
    "border:none;background:transparent;cursor:pointer;overflow:hidden;font-family:inherit;min-height:140px;";
const survivalBg = document.createElement("div");
survivalBg.style.cssText =
    "position:absolute;inset:0;border-radius:22px;" +
    "background:linear-gradient(135deg,#dc2626 0%,#f59e0b 50%,#fbbf24 100%);" +
    "background-size:200% 200%;animation:onlineGradientMove 4s ease infinite;";
survivalBtn.appendChild(survivalBg);
const survivalContent = document.createElement("div");
survivalContent.style.cssText =
    "position:relative;z-index:3;display:flex;align-items:center;gap:14px;padding:18px 20px;min-height:140px;box-sizing:border-box;";
survivalContent.innerHTML =
    '<div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,0.4),rgba(255,255,255,0.15));border:3px solid rgba(255,255,255,0.6);display:flex;align-items:center;justify-content:center;font-size:44px;flex-shrink:0;">⚔️</div>' +
    '<div style="flex:1;text-align:right;">' +
        '<div style="font-size:18px;font-weight:900;color:white;text-shadow:0 2px 5px rgba(0,0,0,0.4);margin-bottom:4px;">حالت بقا</div>' +
        '<div style="font-size:12px;font-weight:800;color:rgba(255,255,255,0.95);line-height:1.6;">یک غلط = بازی تموم!<br>جایزه تصاعدی بگیر</div>' +
        '<div style="font-size:10px;font-weight:900;color:#fef3c7;background:rgba(0,0,0,0.3);padding:3px 10px;border-radius:10px;display:inline-block;margin-top:6px;">⚡ جدید</div>' +
    '</div>';
survivalBtn.appendChild(survivalContent);
survivalBtn.onclick = function() { startSurvivalMode(); };
categoriesDiv.appendChild(survivalBtn);

}

function showCategories() { showGameModeScreen(); }

/* ============================================
   ⚔️ حالت بقا (Survival Mode)
   ============================================ */

const SURVIVAL_REVIVE_COST = 300;
const SURVIVAL_MAX_REVIVES = 2;
const SURVIVAL_QUESTION_TIME = 15;

function getSurvivalCoinsByDiff(diff) {
    if (diff === "hard") return 12;
    if (diff === "medium") return 6;
    return 3;
}

function getSurvivalCheckpointBonus(score) {
    if (score >= 100) return 5000;
    if (score >= 50) return 1500;
    if (score >= 30) return 600;
    if (score >= 20) return 250;
    if (score >= 10) return 75;
    return 0;
}

function getNextSurvivalCheckpoint(score) {
    if (score < 10) return 10;
    if (score < 20) return 20;
    if (score < 30) return 30;
    if (score < 50) return 50;
    if (score < 100) return 100;
    return null;
}

async function startSurvivalMode() {
    const user = Users.loadCurrent();
    if (!user) return;
    
    if ((user.level || 1) < 3) {
        showInfoModal({
            emoji: "🔒", title: "حالت بقا هنوز باز نشده!",
            message: "برای ورود به حالت بقا به سطح ۳ نیاز داری.\nسطح فعلی: " + toPersianNumber(user.level || 1),
            color: "#f59e0b", shadow: "#b45309"
        });
        return;
    }
    
    if (!Subscription.isActive()) {
        Hearts.sync();
        if (Hearts.peek() <= 0) { showNoHeartsMessage(); return; }
    }
    
    playMusicQuiz();
    resetCategoriesDiv();
    categoriesDiv.style.cssText = "overflow:hidden;padding:14px;display:flex;flex-direction:column;gap:10px;height:100vh;box-sizing:border-box;";
    
    const loading = document.createElement("div");
    loading.style.cssText = "text-align:center;padding:80px 20px;color:#64748b;font-weight:900;font-size:15px;margin:auto;";
    loading.innerHTML = '<div style="font-size:70px;animation:pulse 1s infinite;">⚔️</div><div style="margin-top:16px;">در حال آماده‌سازی چالش...</div>';
    categoriesDiv.appendChild(loading);
    User.hideBottomBar();
    
    const catsToLoad = shuffleArray(CATEGORIES).slice(0, 5);
    let allQuestions = [];
    await Promise.all(catsToLoad.map(async (cat) => {
        try {
            const r = await fetch(API_BASE + "/questions/" + cat.file);
            if (r.ok) {
                const q = await r.json();
                if (Array.isArray(q)) {
                    q.forEach(x => allQuestions.push(Object.assign({}, x, { categoryTitle: cat.title })));
                }
            }
        } catch (e) {}
    }));
    
    if (allQuestions.length < 40) { showError("سوالات کافی موجود نیست"); return; }
    if (!Subscription.isActive()) Hearts.use(1);
    
    runSurvival(allQuestions);
}

function runSurvival(allQuestions) {
    const easyQs = shuffleArray(allQuestions.filter(q => (q.difficulty || "medium") === "easy"));
    const mediumQs = shuffleArray(allQuestions.filter(q => (q.difficulty || "medium") === "medium"));
    const hardQs = shuffleArray(allQuestions.filter(q => (q.difficulty || "medium") === "hard"));
    const mixedQs = shuffleArray(allQuestions);
    
    let easyIdx = 0, mediumIdx = 0, hardIdx = 0, mixedIdx = 0;
    const usedSet = new Set();
    
    let score = 0;
    let bankedCoins = 0;
    let currentCoins = 0;
    let streak = 0;
    let bestStreak = 0;
    let revivesUsed = 0;
    let timer = null;
    let timeLeft = SURVIVAL_QUESTION_TIME;
    let gameEnded = false;
    let currentQ = null;
    let currentDiff = "easy";
    
    // ✅ استایل سراسری انیمیشن‌ها
    if (!document.getElementById("survivalStyles")) {
        const style = document.createElement("style");
        style.id = "survivalStyles";
        style.textContent = `
            @keyframes survFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
            @keyframes survShake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
            @keyframes survGlow { 0%,100% { box-shadow: 0 0 15px rgba(168,85,247,0.6), 0 0 30px rgba(168,85,247,0.4); } 50% { box-shadow: 0 0 25px rgba(168,85,247,1), 0 0 50px rgba(168,85,247,0.7); } }
            @keyframes survPop { 0% { transform: scale(0.5); opacity: 0; } 60% { transform: scale(1.1); } 100% { transform: scale(1); opacity: 1; } }
            @keyframes survSlideUp { 0% { transform: translateY(30px); opacity: 0; } 100% { transform: translateY(0); opacity: 1; } }
            @keyframes survRise { 0% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-100px) scale(1.3); opacity: 0; } }
            @keyframes survSparkle { 0%,100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 1; transform: scale(1.2); } }
            @keyframes survFire { 0%,100% { text-shadow: 0 0 10px #f59e0b, 0 0 20px #dc2626; } 50% { text-shadow: 0 0 20px #fbbf24, 0 0 40px #ef4444; } }
            @keyframes survRotateBg { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
            .surv-btn-press:active { transform: scale(0.96); }
        `;
        document.head.appendChild(style);
    }
    
    function getNextQuestion() {
        let pool, idx;
        if (score < 10) { pool = easyQs; idx = easyIdx++; currentDiff = "easy"; }
        else if (score < 25) { pool = mediumQs; idx = mediumIdx++; currentDiff = "medium"; }
        else if (score < 50) { pool = hardQs; idx = hardIdx++; currentDiff = "hard"; }
        else { pool = mixedQs; idx = mixedIdx++; currentDiff = "hard"; }
        
        if (idx >= pool.length) {
            if (mixedIdx < mixedQs.length) { pool = mixedQs; idx = mixedIdx++; }
            else return null;
        }
        
        let q = pool[idx];
        let attempts = 0;
        while (q && usedSet.has(q.question) && attempts < 30) {
            q = mixedQs[mixedIdx++ % mixedQs.length];
            attempts++;
        }
        if (!q || usedSet.has(q.question)) return null;
        usedSet.add(q.question);
        return shuffleQuestion(q);
    }
    
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    
    function updateHeader() {
        const s = document.getElementById("survScore");
        const c = document.getElementById("survCoins");
        const st = document.getElementById("survStreak");
        const t = document.getElementById("survTimer");
        if (s) s.textContent = toPersianNumber(score);
        if (c) c.textContent = toPersianNumber(bankedCoins + currentCoins);
        if (st) st.textContent = toPersianNumber(streak);
        if (t) {
            t.textContent = "⏱ " + toPersianNumber(Math.max(0, timeLeft));
            t.style.color = timeLeft <= 5 ? "#fca5a5" : "#fef3c7";
            t.style.animation = timeLeft <= 5 ? "survShake 0.5s infinite" : "none";
        }
    }
    
    function startTimer(onExpire) {
        stopTimer();
        timeLeft = SURVIVAL_QUESTION_TIME;
        updateHeader();
        timer = setInterval(() => {
            timeLeft--;
            updateHeader();
            if (timeLeft <= 0) { stopTimer(); onExpire(); }
        }, 1000);
    }
    
    function renderQuestion() {
        if (gameEnded) return;
        currentQ = getNextQuestion();
        if (!currentQ) { endGame("win"); return; }
        
        resetCategoriesDiv();
        // بازیابی پس‌زمینه اصلی منو

        categoriesDiv.style.cssText = 
            "overflow:hidden;padding:12px;display:flex;flex-direction:column;gap:10px;height:100vh;box-sizing:border-box;" +
            "background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%);" +
            "background-size:200% 200%;animation:survRotateBg 10s ease infinite;";
        
        // هدر نئونی
        const header = document.createElement("div");
        header.style.cssText = 
            "display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:6px;" +
            "padding:10px 8px;background:linear-gradient(135deg,rgba(124,58,237,0.95),rgba(168,85,247,0.95));" +
            "border:2px solid rgba(196,181,253,0.8);border-radius:16px;color:white;flex-shrink:0;" +
            "box-shadow:0 0 20px rgba(168,85,247,0.5),inset 0 1px 0 rgba(255,255,255,0.3);" +
            "backdrop-filter:blur(10px);position:relative;overflow:hidden;";
        header.innerHTML = 
            '<div style="position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:radial-gradient(circle,rgba(255,255,255,0.1) 0%,transparent 70%);animation:survRotateBg 8s linear infinite;pointer-events:none;"></div>' +
            '<div style="text-align:center;position:relative;z-index:1;"><div style="font-size:9px;opacity:0.85;font-weight:800;">امتیاز</div><div id="survScore" style="font-size:18px;font-weight:900;text-shadow:0 0 10px rgba(255,255,255,0.8);">' + toPersianNumber(score) + '</div></div>' +
            '<div style="text-align:center;position:relative;z-index:1;"><div style="font-size:9px;opacity:0.85;font-weight:800;">سکه</div><div id="survCoins" style="font-size:18px;font-weight:900;color:#fde68a;text-shadow:0 0 10px rgba(253,230,138,0.8);">' + toPersianNumber(bankedCoins + currentCoins) + '</div></div>' +
            '<div style="text-align:center;position:relative;z-index:1;"><div style="font-size:9px;opacity:0.85;font-weight:800;">استریک</div><div id="survStreak" style="font-size:18px;font-weight:900;color:#fbbf24;animation:survFire 2s infinite;">' + toPersianNumber(streak) + '</div></div>' +
            '<div style="text-align:center;position:relative;z-index:1;display:flex;align-items:center;justify-content:center;"><div id="survTimer" style="font-size:14px;font-weight:900;padding:5px 10px;background:rgba(0,0,0,0.3);border-radius:10px;border:2px solid rgba(255,255,255,0.3);">⏱ ' + toPersianNumber(timeLeft) + '</div></div>';
        categoriesDiv.appendChild(header);
        
        // نشانگر سختی
        const diffMap = { 
            easy: { l: "🟢 آسان", c: "#22c55e", g: "rgba(34,197,94,0.3)" }, 
            medium: { l: "🟡 متوسط", c: "#f59e0b", g: "rgba(245,158,11,0.3)" }, 
            hard: { l: "🔴 سخت", c: "#ef4444", g: "rgba(239,68,68,0.3)" } 
        };
        const db = diffMap[currentDiff] || diffMap.medium;
        const diffBadge = document.createElement("div");
        diffBadge.style.cssText = 
            "text-align:center;padding:6px 16px;background:rgba(0,0,0,0.5);color:" + db.c + ";" +
            "border:2px solid " + db.c + ";border-radius:12px;font-size:11px;font-weight:900;" +
            "flex-shrink:0;align-self:center;box-shadow:0 0 15px " + db.g + ",inset 0 0 10px " + db.g + ";" +
            "letter-spacing:1px;animation:survFloat 3s ease infinite;";
        diffBadge.textContent = db.l;
        categoriesDiv.appendChild(diffBadge);
        
        // کارت سوال
        const qCard = document.createElement("div");
        qCard.style.cssText = 
            "background:linear-gradient(135deg,#ffffff 0%,#f8fafc 100%);" +
            "border:3px solid #a855f7;border-radius:20px;padding:18px;flex-shrink:0;min-height:90px;" +
            "display:flex;align-items:center;justify-content:center;" +
            "box-shadow:0 0 25px rgba(168,85,247,0.5),0 8px 0 #5b21b6,inset 0 -4px 0 rgba(168,85,247,0.1);" +
            "position:relative;overflow:hidden;animation:survSlideUp 0.5s ease;";
        qCard.innerHTML = 
            '<div style="position:absolute;top:-20px;right:-20px;width:80px;height:80px;background:radial-gradient(circle,rgba(168,85,247,0.15),transparent 70%);pointer-events:none;"></div>';
        const qText = document.createElement("p");
        qText.style.cssText = "font-size:16px;font-weight:900;color:#1e293b;line-height:1.7;margin:0;text-align:center;position:relative;z-index:1;";
        qText.textContent = cleanQuestionText(currentQ.question);
        qCard.appendChild(qText);
        categoriesDiv.appendChild(qCard);
        
        const answerBtns = [];
        let answered = false;
        
        currentQ.answers.forEach((ansText, i) => {
            const btn = document.createElement("button");
            btn.textContent = ansText;
            btn.style.cssText = 
                "min-height:auto;padding:14px 18px;font-size:14px;font-weight:900;flex-shrink:0;" +
                "font-family:inherit;cursor:pointer;border-radius:14px;" +
                "background:linear-gradient(135deg,#ffffff 0%,#f1f5f9 100%);" +
                "border:2px solid #cbd5e1;color:#1e293b;" +
                "box-shadow:0 5px 0 #94a3b8,inset 0 1px 0 rgba(255,255,255,0.8);" +
                "transition:all 0.15s;text-align:right;position:relative;overflow:hidden;" +
                "animation:survSlideUp 0.5s ease backwards;animation-delay:" + (i * 0.08) + "s;";
            btn.classList.add("surv-btn-press");
            btn.onmousedown = function() {
                if (!btn.disabled) {
                    btn.style.transform = "translateY(4px)";
                    btn.style.boxShadow = "0 1px 0 #94a3b8";
                }
            };
            btn.onmouseup = function() {
                if (!btn.disabled) {
                    btn.style.transform = "translateY(0)";
                    btn.style.boxShadow = "0 5px 0 #94a3b8,inset 0 1px 0 rgba(255,255,255,0.8)";
                }
            };
            btn.onclick = async function() {
                if (answered) return;
                answered = true;
                stopTimer();
                answerBtns.forEach(b => { b.disabled = true; b.style.cursor = "default"; });
                
                if (i === currentQ.correct) {
                    btn.style.background = "linear-gradient(135deg,#22c55e,#16a34a)";
                    btn.style.borderColor = "#4ade80";
                    btn.style.color = "white";
                    btn.style.boxShadow = "0 5px 0 #14532d,0 0 20px rgba(34,197,94,0.8)";
                    
                    streak++;
                    bestStreak = Math.max(bestStreak, streak);
                    const earned = getSurvivalCoinsByDiff(currentDiff);
                    currentCoins += earned;
                    score++;
                    updateHeader();
                    
                    const toast = document.createElement("div");
                    toast.style.cssText = 
                        "position:fixed;top:40%;left:50%;transform:translateX(-50%);" +
                        "background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#78350f;" +
                        "padding:12px 24px;border-radius:16px;font-weight:900;font-size:18px;" +
                        "z-index:99999;box-shadow:0 8px 0 #b45309,0 0 30px rgba(245,158,11,0.8);" +
                        "border:3px solid #fef3c7;animation:survRise 1s ease forwards;pointer-events:none;";
                    toast.textContent = "+" + toPersianNumber(earned) + " 🪙";
                    document.body.appendChild(toast);
                    setTimeout(() => toast.remove(), 1100);
                    
                    setTimeout(() => {
                        const cp = getSurvivalCheckpointBonus(score);
                        const prevCp = getSurvivalCheckpointBonus(score - 1);
                        if (cp > prevCp && cp > 0) { showCheckpoint(cp); }
                        else { renderQuestion(); }
                    }, 800);
                } else {
                    btn.style.background = "linear-gradient(135deg,#ef4444,#dc2626)";
                    btn.style.borderColor = "#fca5a5";
                    btn.style.color = "white";
                    btn.style.boxShadow = "0 5px 0 #7f1d1d,0 0 20px rgba(239,68,68,0.8)";
                    btn.style.animation = "survShake 0.5s";
                    
                    if (answerBtns[currentQ.correct]) {
                        answerBtns[currentQ.correct].style.background = "linear-gradient(135deg,#22c55e,#16a34a)";
                        answerBtns[currentQ.correct].style.borderColor = "#4ade80";
                        answerBtns[currentQ.correct].style.color = "white";
                        answerBtns[currentQ.correct].style.boxShadow = "0 5px 0 #14532d,0 0 20px rgba(34,197,94,0.8)";
                    }
                    streak = 0;
                    setTimeout(() => handleWrong(), 1200);
                }
            };
            answerBtns.push(btn);
            categoriesDiv.appendChild(btn);
        });
        
        startTimer(() => {
            if (answered) return;
            answered = true;
            answerBtns.forEach(b => b.disabled = true);
            if (answerBtns[currentQ.correct]) {
                answerBtns[currentQ.correct].style.background = "linear-gradient(135deg,#22c55e,#16a34a)";
                answerBtns[currentQ.correct].style.borderColor = "#4ade80";
                answerBtns[currentQ.correct].style.color = "white";
            }
            streak = 0;
            setTimeout(() => handleWrong(), 1000);
        });
    }
    
    function showCheckpoint(bonus) {
        stopTimer();
        const total = bankedCoins + currentCoins + bonus;
        
        resetCategoriesDiv();
        categoriesDiv.style.cssText = 
            "overflow:auto;padding:20px;display:flex;flex-direction:column;justify-content:center;height:100vh;box-sizing:border-box;" +
            "background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%);background-size:200% 200%;animation:survRotateBg 10s ease infinite;";
        
        const box = document.createElement("div");
        box.style.cssText = "max-width:480px;margin:0 auto;text-align:center;";
        
        const card = document.createElement("div");
        card.style.cssText = 
            "background:linear-gradient(135deg,#f59e0b 0%,#fbbf24 50%,#fcd34d 100%);" +
            "border:4px solid #fef3c7;border-radius:32px;padding:30px 22px;color:#78350f;" +
            "box-shadow:0 15px 0 #b45309,0 0 40px rgba(245,158,11,0.6),inset 0 2px 0 rgba(255,255,255,0.5);" +
            "position:relative;overflow:hidden;animation:survPop 0.6s ease;";
        
        let starsHTML = "";
        for (let s = 0; s < 12; s++) {
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const delay = Math.random() * 2;
            const size = 4 + Math.random() * 8;
            starsHTML += '<div style="position:absolute;left:' + left + '%;top:' + top + '%;width:' + size + 'px;height:' + size + 'px;background:white;border-radius:50%;opacity:0.6;animation:survSparkle 2s infinite;animation-delay:' + delay + 's;pointer-events:none;"></div>';
        }
        
        const nextCp = getNextSurvivalCheckpoint(score);
        card.innerHTML = 
            starsHTML +
            '<div style="position:relative;z-index:1;">' +
                '<div style="font-size:80px;margin-bottom:8px;animation:survFloat 2s ease infinite;filter:drop-shadow(0 8px 0 rgba(0,0,0,0.2));">🎯</div>' +
                '<div style="font-size:26px;font-weight:900;margin-bottom:6px;text-shadow:0 2px 0 rgba(255,255,255,0.4);">ایستگاه امن!</div>' +
                '<div style="font-size:13px;font-weight:800;opacity:0.85;margin-bottom:16px;">' + toPersianNumber(score) + ' پاسخ درست — عالی بود!</div>' +
                '<div style="background:rgba(255,255,255,0.4);border-radius:16px;padding:16px;margin-bottom:12px;border:2px solid rgba(255,255,255,0.5);box-shadow:inset 0 2px 10px rgba(0,0,0,0.05);">' +
                    '<div style="font-size:11px;font-weight:900;opacity:0.85;letter-spacing:1px;">جایزه فعلی شما</div>' +
                    '<div style="font-size:32px;font-weight:900;margin-top:6px;text-shadow:0 2px 0 rgba(255,255,255,0.3);">🪙 ' + toPersianNumber(total) + '</div>' +
                '</div>' +
                (nextCp ? '<div style="font-size:11px;font-weight:800;background:rgba(0,0,0,0.15);padding:10px 14px;border-radius:12px;line-height:1.8;">⚡ ادامه بده تا سطح ' + toPersianNumber(nextCp) + '<br><span style="font-size:13px;font-weight:900;">جایزه بعدی: 🪙 ' + toPersianNumber(getSurvivalCheckpointBonus(nextCp)) + '</span></div>' : '') +
            '</div>';
        box.appendChild(card);
        
        const leaveBtn = document.createElement("button");
        leaveBtn.innerHTML = "🏆 برداشت جایزه (" + toPersianNumber(total) + " سکه)";
        leaveBtn.style.cssText = 
            "width:100%;padding:18px;margin-top:18px;background:linear-gradient(135deg,#22c55e,#16a34a);" +
            "color:white;border:4px solid #86efac;border-radius:20px;" +
            "font-family:inherit;font-size:15px;font-weight:900;cursor:pointer;" +
            "box-shadow:0 8px 0 #14532d,0 0 20px rgba(34,197,94,0.5);transition:all 0.1s;";
        leaveBtn.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #14532d"; };
        leaveBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #14532d,0 0 20px rgba(34,197,94,0.5)"; };
        leaveBtn.onclick = async function() {
            bankedCoins = total;
            currentCoins = 0;
            await User.addCoins(bankedCoins);
            if (score > 0) await User.addXP(score * 5);
            bankedCoins = 0;
            endGame("leave");
        };
        box.appendChild(leaveBtn);
        
        const continueBtn = document.createElement("button");
        continueBtn.innerHTML = "⚔️ ادامه بده";
        continueBtn.style.cssText = 
            "width:100%;padding:18px;margin-top:12px;background:linear-gradient(135deg,#8b5cf6,#7c3aed);" +
            "color:white;border:4px solid #c4b5fd;border-radius:20px;" +
            "font-family:inherit;font-size:15px;font-weight:900;cursor:pointer;" +
            "box-shadow:0 8px 0 #4c1d95,0 0 20px rgba(139,92,246,0.5);transition:all 0.1s;" +
            "animation:survGlow 2s infinite;";
        continueBtn.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #4c1d95"; };
        continueBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #4c1d95,0 0 20px rgba(139,92,246,0.5)"; };
        continueBtn.onclick = function() {
            bankedCoins += currentCoins + bonus;
            currentCoins = 0;
            renderQuestion();
        };
        box.appendChild(continueBtn);
        
        categoriesDiv.appendChild(box);
    }
    
    function handleWrong() {
        if (revivesUsed >= SURVIVAL_MAX_REVIVES) { endGame("lose"); return; }
        
        resetCategoriesDiv();
        categoriesDiv.style.cssText = 
            "overflow:auto;padding:20px;display:flex;flex-direction:column;justify-content:center;height:100vh;box-sizing:border-box;" +
            "background:linear-gradient(135deg,#450a0a 0%,#1e1b4b 50%,#0f172a 100%);background-size:200% 200%;animation:survRotateBg 10s ease infinite;";
        
        const box = document.createElement("div");
        box.style.cssText = "max-width:480px;margin:0 auto;text-align:center;";
        
        const card = document.createElement("div");
        card.style.cssText = 
            "background:linear-gradient(135deg,#dc2626 0%,#991b1b 50%,#7f1d1d 100%);" +
            "border:4px solid #fca5a5;border-radius:32px;padding:30px 22px;color:white;" +
            "box-shadow:0 15px 0 #7f1d1d,0 0 40px rgba(220,38,38,0.6),inset 0 2px 0 rgba(255,255,255,0.2);" +
            "position:relative;overflow:hidden;animation:survShake 0.6s;";
        
        const user = Users.loadCurrent();
        const canAfford = (user.coins || 0) >= SURVIVAL_REVIVE_COST;
        
        card.innerHTML = 
            '<div style="position:absolute;top:-30px;right:-30px;width:120px;height:120px;background:radial-gradient(circle,rgba(255,255,255,0.15),transparent 70%);pointer-events:none;"></div>' +
            '<div style="position:relative;z-index:1;">' +
                '<div style="font-size:80px;margin-bottom:8px;animation:survFloat 2s ease infinite;filter:drop-shadow(0 8px 0 rgba(0,0,0,0.3));">💔</div>' +
                '<div style="font-size:26px;font-weight:900;margin-bottom:8px;text-shadow:0 2px 0 rgba(0,0,0,0.3);">جواب رو غلط زدی!</div>' +
                '<div style="font-size:13px;font-weight:700;opacity:0.95;margin-bottom:16px;line-height:1.8;">' + toPersianNumber(score) + ' امتیاز و 🪙 ' + toPersianNumber(bankedCoins + currentCoins) + ' سکه در خطره!</div>' +
                '<div style="background:rgba(0,0,0,0.3);border-radius:14px;padding:14px;border:2px solid rgba(255,255,255,0.2);">' +
                    '<div style="font-size:13px;font-weight:900;">💎 Revive: ' + toPersianNumber(revivesUsed) + '/' + toPersianNumber(SURVIVAL_MAX_REVIVES) + '</div>' +
                '</div>' +
            '</div>';
        box.appendChild(card);
        
        if (canAfford) {
            const reviveBtn = document.createElement("button");
            reviveBtn.innerHTML = "💎 زنده‌ام کن (" + toPersianNumber(SURVIVAL_REVIVE_COST) + " سکه)";
            reviveBtn.style.cssText = 
                "width:100%;padding:18px;margin-top:18px;background:linear-gradient(135deg,#f59e0b,#d97706);" +
                "color:white;border:4px solid #fcd34d;border-radius:20px;" +
                "font-family:inherit;font-size:15px;font-weight:900;cursor:pointer;" +
                "box-shadow:0 8px 0 #b45309,0 0 25px rgba(245,158,11,0.7);transition:all 0.1s;" +
                "animation:survGlow 1.5s infinite;";
            reviveBtn.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #b45309"; };
            reviveBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #b45309,0 0 25px rgba(245,158,11,0.7)"; };
            reviveBtn.onclick = async function() {
                const ok = await Shop.addCoins(-SURVIVAL_REVIVE_COST, "survival_revive");
                if (!ok) return;
                revivesUsed++;
                streak = 0;
                renderQuestion();
            };
            box.appendChild(reviveBtn);
        } else {
            const noMsg = document.createElement("div");
            noMsg.style.cssText = "padding:14px;background:rgba(0,0,0,0.4);border-radius:14px;color:white;font-size:12px;font-weight:900;margin-top:14px;border:2px solid rgba(255,255,255,0.2);";
            noMsg.textContent = "💰 سکه کافی نداری! موجودی: " + toPersianNumber(user.coins || 0);
            box.appendChild(noMsg);
            
            const shopBtn = document.createElement("button");
            shopBtn.innerHTML = "🛒 رفتن به فروشگاه";
            shopBtn.style.cssText = 
                "width:100%;padding:14px;margin-top:10px;background:linear-gradient(135deg,#f59e0b,#d97706);" +
                "color:white;border:3px solid #fcd34d;border-radius:16px;" +
                "font-family:inherit;font-size:13px;font-weight:900;cursor:pointer;" +
                "box-shadow:0 6px 0 #b45309;transition:all 0.1s;";
            shopBtn.onclick = function() { showShopScreen(); };
            box.appendChild(shopBtn);
        }
        
        const giveUpBtn = document.createElement("button");
        giveUpBtn.innerHTML = "❌ بی‌خیال شو";
        giveUpBtn.style.cssText = 
            "width:100%;padding:14px;margin-top:10px;background:rgba(0,0,0,0.4);" +
            "color:white;border:3px solid rgba(255,255,255,0.3);border-radius:16px;" +
            "font-family:inherit;font-size:13px;font-weight:900;cursor:pointer;transition:all 0.1s;";
        giveUpBtn.onclick = function() { endGame("lose"); };
        box.appendChild(giveUpBtn);
        
        categoriesDiv.appendChild(box);
    }
    
    async function endGame(reason) {
        if (gameEnded) return;
        gameEnded = true;
        stopTimer();
        playMusicMain();
        
        let finalCoins = bankedCoins;
        if (reason === "win" || reason === "leave") {
            finalCoins = bankedCoins + currentCoins;
        }
        
        if (reason === "lose" && finalCoins > 0) {
            await User.addCoins(finalCoins);
            if (score > 0) await User.addXP(Math.floor(score * 2));
        }
        
        resetCategoriesDiv();
        categoriesDiv.style.cssText = 
            "overflow:auto;padding:20px;display:flex;flex-direction:column;justify-content:center;height:100vh;box-sizing:border-box;" +
            "background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#0f172a 100%);background-size:200% 200%;animation:survRotateBg 10s ease infinite;";
        
        const box = document.createElement("div");
        box.style.cssText = "max-width:480px;margin:0 auto;text-align:center;";
        
        const card = document.createElement("div");
        const isWin = reason === "win";
        const isLeave = reason === "leave";
        const isLose = reason === "lose";
        
        const gradientBg = isWin 
            ? "linear-gradient(135deg,#f59e0b 0%,#fbbf24 50%,#fcd34d 100%)" 
            : isLose 
            ? "linear-gradient(135deg,#dc2626 0%,#991b1b 50%,#7f1d1d 100%)" 
            : "linear-gradient(135deg,#8b5cf6 0%,#a855f7 50%,#c084fc 100%)";
        
        const shadowColor = isWin ? "#b45309" : isLose ? "#7f1d1d" : "#4c1d95";
        const glowColor = isWin ? "rgba(245,158,11,0.6)" : isLose ? "rgba(220,38,38,0.6)" : "rgba(139,92,246,0.6)";
        
        card.style.cssText = 
            "background:" + gradientBg + ";border:4px solid rgba(255,255,255,0.5);" +
            "border-radius:32px;padding:30px 22px;color:white;" +
            "box-shadow:0 15px 0 " + shadowColor + ",0 0 40px " + glowColor + ",inset 0 2px 0 rgba(255,255,255,0.3);" +
            "position:relative;overflow:hidden;animation:survPop 0.6s ease;";
        
        let starsHTML = "";
        if (isWin) {
            for (let s = 0; s < 15; s++) {
                const left = Math.random() * 100;
                const top = Math.random() * 100;
                const delay = Math.random() * 2;
                const size = 3 + Math.random() * 6;
                starsHTML += '<div style="position:absolute;left:' + left + '%;top:' + top + '%;width:' + size + 'px;height:' + size + 'px;background:white;border-radius:50%;opacity:0.7;animation:survSparkle 1.5s infinite;animation-delay:' + delay + 's;pointer-events:none;"></div>';
            }
        }
        
        card.innerHTML = 
            starsHTML +
            '<div style="position:relative;z-index:1;">' +
                '<div style="font-size:90px;margin-bottom:10px;animation:survFloat 2s ease infinite;filter:drop-shadow(0 10px 0 rgba(0,0,0,0.25));">' + (isWin ? "🏆" : isLose ? "😢" : "🎉") + '</div>' +
                '<div style="font-size:26px;font-weight:900;margin-bottom:14px;text-shadow:0 2px 0 rgba(0,0,0,0.3);">' + (isWin ? "پیروز شدی!" : isLose ? "باخت — سکه‌های این دور پرید" : "جایزه گرفتی!") + '</div>' +
                '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px;">' +
                    '<div style="background:rgba(0,0,0,0.25);border-radius:14px;padding:14px;border:2px solid rgba(255,255,255,0.2);">' +
                        '<div style="font-size:11px;opacity:0.85;font-weight:800;letter-spacing:1px;">امتیاز</div>' +
                        '<div style="font-size:26px;font-weight:900;margin-top:4px;text-shadow:0 2px 0 rgba(0,0,0,0.3);">' + toPersianNumber(score) + '</div>' +
                    '</div>' +
                    '<div style="background:rgba(0,0,0,0.25);border-radius:14px;padding:14px;border:2px solid rgba(255,255,255,0.2);">' +
                        '<div style="font-size:11px;opacity:0.85;font-weight:800;letter-spacing:1px;">بهترین استریک</div>' +
                        '<div style="font-size:26px;font-weight:900;color:#fde68a;margin-top:4px;text-shadow:0 2px 0 rgba(0,0,0,0.3);">' + toPersianNumber(bestStreak) + '</div>' +
                    '</div>' +
                '</div>' +
                '<div style="background:rgba(0,0,0,0.3);border-radius:16px;padding:16px;margin-top:12px;border:2px solid rgba(255,255,255,0.2);">' +
                    '<div style="font-size:12px;font-weight:900;letter-spacing:1px;">🪙 سکه نهایی</div>' +
                    '<div style="font-size:34px;font-weight:900;color:#fde68a;margin-top:6px;text-shadow:0 3px 0 rgba(0,0,0,0.3);">' + toPersianNumber(finalCoins) + '</div>' +
                '</div>' +
                (isLose && currentCoins > 0 ? '<div style="font-size:11px;font-weight:700;opacity:0.9;margin-top:10px;background:rgba(0,0,0,0.2);padding:8px;border-radius:10px;">(' + toPersianNumber(currentCoins) + ' سکه‌ای که در این دور جمع کردی، از دست رفت)</div>' : '') +
            '</div>';
        box.appendChild(card);
        
        const retryBtn = document.createElement("button");
        retryBtn.innerHTML = "🔄 تلاش دوباره";
        retryBtn.style.cssText = 
            "width:100%;padding:18px;margin-top:18px;background:linear-gradient(135deg,#22c55e,#16a34a);" +
            "color:white;border:4px solid #86efac;border-radius:20px;" +
            "font-family:inherit;font-size:15px;font-weight:900;cursor:pointer;" +
            "box-shadow:0 8px 0 #14532d,0 0 20px rgba(34,197,94,0.5);transition:all 0.1s;";
        retryBtn.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #14532d"; };
        retryBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #14532d,0 0 20px rgba(34,197,94,0.5)"; };
        retryBtn.onclick = function() { startSurvivalMode(); };
        box.appendChild(retryBtn);
        
        const homeBtn = document.createElement("button");
        homeBtn.innerHTML = "🏠 بازگشت به خانه";
        homeBtn.style.cssText = 
            "width:100%;padding:15px;margin-top:12px;background:rgba(255,255,255,0.1);" +
            "color:white;border:3px solid rgba(255,255,255,0.3);border-radius:18px;" +
            "font-family:inherit;font-size:14px;font-weight:900;cursor:pointer;transition:all 0.1s;" +
            "backdrop-filter:blur(10px);";
        homeBtn.onclick = showHomeScreen;
        box.appendChild(homeBtn);
        
        categoriesDiv.appendChild(box);
    }
    
    renderQuestion();
}


/* ============================================
   🎚️ سطح دشواری
   ============================================ */

function showDifficultySelection() {
    setProfilePageMode(false);
    if (typeof clearPvPTimer === "function") clearPvPTimer();

    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("play");
    playMusicMain();
    const user = Users.loadCurrent();
    if (user) User.updateTopBar();

    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.textContent = "← بازگشت به حالت‌ها";
    backBtn.onclick = showGameModeScreen;
    categoriesDiv.appendChild(backBtn);

    const title = document.createElement("h3");
    title.textContent = "🎚️ سطح دشواری رو انتخاب کن";
    title.style.cssText = "margin:10px 0 6px;font-size:16px;font-weight:900;color:#1e40af;text-align:center;";
    categoriesDiv.appendChild(title);

    const sub = document.createElement("p");
    sub.textContent = "سوالات بر اساس ترکیب انتخاب می‌شن";
    sub.style.cssText = "text-align:center;font-size:12px;color:#64748b;font-weight:700;margin-bottom:18px;";
    categoriesDiv.appendChild(sub);

    const levels = [
        { id: "easy", emoji: "🟢", title: "آسان", desc: "شروع مناسب برای تازه‌کارا", mix: "۷۰٪ آسان + ۳۰٪ متوسط",
          gradient: "linear-gradient(135deg,#16a34a,#22c55e,#4ade80)", borderColor: "#4ade80", shadowColor: "#14532d" },
        { id: "medium", emoji: "🟡", title: "متوسط", desc: "تعادل بین آسان و سخت", mix: "۲۰٪ آسان + ۵۰٪ متوسط + ۳۰٪ سخت",
          gradient: "linear-gradient(135deg,#d97706,#f59e0b,#fbbf24)", borderColor: "#fcd34d", shadowColor: "#78350f" },
        { id: "hard", emoji: "🔴", title: "سخت", desc: "برای حرفه‌ای‌ها و استادان", mix: "۳۰٪ متوسط + ۷۰٪ سخت",
          gradient: "linear-gradient(135deg,#b91c1c,#ef4444,#f87171)", borderColor: "#fca5a5", shadowColor: "#7f1d1d" },
        { id: "random", emoji: "🎲", title: "تصادفی", desc: "ترکیب همه سطوح", mix: "۳۳٪ آسان + ۳۴٪ متوسط + ۳۳٪ سخت",
          gradient: "linear-gradient(135deg,#7c3aed,#8b5cf6,#a78bfa)", borderColor: "#c4b5fd", shadowColor: "#4c1d95" }
    ];

    const list = document.createElement("div");
    list.style.cssText = "display:flex;flex-direction:column;gap:12px;";

    levels.forEach(function (lv) {
        const btn = document.createElement("button");
        btn.style.cssText =
            "position:relative;width:100%;padding:18px 16px;" +
            "background:" + lv.gradient + ";" +
            "border:3px solid " + lv.borderColor + ";" +
            "border-radius:20px;cursor:pointer;overflow:hidden;" +
            "font-family:inherit;text-align:right;" +
            "box-shadow:0 5px 0 " + lv.shadowColor + ";display:flex;align-items:center;gap:14px;";
        const icon = document.createElement("div");
        icon.style.cssText = "font-size:44px;line-height:1;flex-shrink:0;";
        icon.textContent = lv.emoji;
        btn.appendChild(icon);
        const info = document.createElement("div");
        info.style.cssText = "flex:1;";
        const t = document.createElement("div");
        t.textContent = lv.title;
        t.style.cssText = "font-size:18px;font-weight:900;color:white;text-shadow:0 2px 4px rgba(0,0,0,0.4);margin-bottom:4px;";
        info.appendChild(t);
        const d = document.createElement("div");
        d.textContent = lv.desc;
        d.style.cssText = "font-size:11px;font-weight:700;color:rgba(255,255,255,0.95);margin-bottom:4px;";
        info.appendChild(d);
        const m = document.createElement("div");
        m.textContent = "📊 " + lv.mix;
        m.style.cssText = "font-size:10px;font-weight:900;color:white;background:rgba(0,0,0,0.2);padding:3px 8px;border-radius:10px;display:inline-block;";
        info.appendChild(m);
        btn.appendChild(info);
        btn.onclick = function () { showCategorySelection(lv.id); };
        list.appendChild(btn);
    });
    categoriesDiv.appendChild(list);
}

/* ============================================
   📚 انتخاب دسته‌بندی
   ============================================ */

function showCategorySelection(difficulty) {
    setProfilePageMode(false);
    if (typeof clearPvPTimer === "function") clearPvPTimer();

    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("play");
    playMusicMain();
    const user = Users.loadCurrent();
    if (user) User.updateTopBar();
    if (difficulty) Storage.save("current_difficulty", difficulty);

    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.textContent = "← بازگشت به سطوح";
    backBtn.onclick = showDifficultySelection;
    categoriesDiv.appendChild(backBtn);

    if (difficulty) {
        const levelInfo = {
            easy: { emoji: "🟢", name: "آسان", color: "#16a34a" },
            medium: { emoji: "🟡", name: "متوسط", color: "#d97706" },
            hard: { emoji: "🔴", name: "سخت", color: "#dc2626" },
            random: { emoji: "🎲", name: "تصادفی", color: "#7c3aed" }
        }[difficulty];
        if (levelInfo) {
            const badge = document.createElement("div");
            badge.style.cssText =
                "display:flex;align-items:center;justify-content:center;gap:8px;" +
                "padding:10px 16px;margin-bottom:14px;background:white;" +
                "border:2px solid " + levelInfo.color + ";" +
                "border-radius:14px;font-size:13px;font-weight:900;color:" + levelInfo.color + ";";
            badge.innerHTML = '<span style="font-size:18px;">' + levelInfo.emoji + '</span><span>سطح: ' + levelInfo.name + '</span>';
            categoriesDiv.appendChild(badge);
        }
    }

    const sectionTitle = document.createElement("h3");
    sectionTitle.textContent = "📚 یک دسته‌بندی انتخاب کن";
    sectionTitle.style.cssText = "margin:10px 0 14px;font-size:16px;font-weight:900;color:#1e40af;text-align:center;";
    categoriesDiv.appendChild(sectionTitle);

    const heartsInfo = document.createElement("div");
    heartsInfo.style.cssText = "padding:10px 16px;margin-bottom:14px;border-radius:12px;text-align:center;font-size:12px;font-weight:900;";

    if (Subscription.isActive()) {
        heartsInfo.innerHTML = "🎫 اشتراک فعال — قلب مصرف نمی‌شه";
        heartsInfo.style.background = "linear-gradient(135deg,#d1fae5,#a7f3d0)";
        heartsInfo.style.border = "2px solid #10b981";
        heartsInfo.style.color = "#047857";
    } else {
        heartsInfo.innerHTML = "❤️ هر بازی فقط ۱ قلب | غلط‌ها رایگان";
        heartsInfo.style.background = "linear-gradient(135deg,#fee2e2,#fecaca)";
        heartsInfo.style.border = "2px solid #f87171";
        heartsInfo.style.color = "#991b1b";
    }
    categoriesDiv.appendChild(heartsInfo);

    const grid = document.createElement("div");
    grid.className = "category-grid";
    CATEGORIES.forEach(function (cat) {
        const button = document.createElement("button");
        button.textContent = cat.title;
        button.className = "category";
        button.onclick = function () {
            startQuiz(cat.file, cat.title, difficulty);
        };
        grid.appendChild(button);
    });
    categoriesDiv.appendChild(grid);
}

/* ============================================
   کوییز آفلاین
   ============================================ */

function startQuiz(fileName, title, difficulty) {
    playMusicQuiz();
    const diff = difficulty || Storage.load("current_difficulty", "medium");

    fetch(API_BASE + "/questions/" + fileName)
        .then(r => { if (!r.ok) throw new Error("not found"); return r.json(); })
        .then(q => {
            if (!Array.isArray(q) || q.length === 0) {
                showError("سوال‌ها آماده نیست");
                return;
            }
            if (!Subscription.isActive()) {
                Hearts.sync();
                if (Hearts.peek() <= 0) { showNoHeartsMessage(); return; }
                Hearts.use(1);
            }
            runQuiz(q, title, diff);
        })
        .catch(err => {
            console.error(err);
            showError("سوال‌ها آماده نیست");
        });
}

function showNoHeartsMessage() {
    setProfilePageMode(false);
    resetCategoriesDiv();
    playMusicMain();
    const card = document.createElement("div");
    card.className = "section-intro-card";
    card.innerHTML =
        '<div class="section-emoji">💔</div>' +
        '<div class="section-title">قلب نداری!</div>' +
        '<div class="section-subtitle">قلب بعدی در ' + toPersianNumber(HEART_REGEN_MINUTES) + ' دقیقه</div>';
    categoriesDiv.appendChild(card);

    if (Hearts.hasDailyReward()) {
        const dailyBtn = document.createElement("button");
        dailyBtn.className = "category next";
        dailyBtn.style.marginTop = "20px";
        dailyBtn.style.background = "linear-gradient(180deg,#ec4899,#db2777)";
        dailyBtn.textContent = "🎁 دریافت " + toPersianNumber(DAILY_HEARTS_REWARD) + " قلب رایگان";
        dailyBtn.onclick = function () {
            const r = Hearts.claimDailyHearts();
            if (r.ok) {
                showInfoModal({
                    emoji: "🎁", title: "قلب‌های رایگان گرفتی!",
                    message: "+" + toPersianNumber(r.amount) + " ❤️ به قلبهات اضافه شد",
                    color: "#ec4899", shadow: "#831843",
                    onClose: showHomeScreen
                });
            } else {
                showInfoModal({ emoji: "⏳", title: "صبر کن!", message: r.error, color: "#f59e0b", shadow: "#b45309" });
            }
        };
        categoriesDiv.appendChild(dailyBtn);
    }

    const buyBtn = document.createElement("button");
    buyBtn.className = "category next";
    buyBtn.style.marginTop = "10px";
    buyBtn.textContent = "💰 خرید ۱ قلب (" + toPersianNumber(HEART_BUY_COST) + " سکه)";
    buyBtn.onclick = async function () {
        const r = await Hearts.buy();
        if (r.ok) {
            showInfoModal({ emoji: "❤️", title: "قلب گرفتی!", message: "حالا می‌تونی بازی کنی.", color: "#ef4444", shadow: "#7f1d1d", onClose: showHomeScreen });
        } else {
            showInfoModal({ emoji: "⚠️", title: "نشد!", message: r.error, color: "#f59e0b", shadow: "#b45309" });
        }
    };
    categoriesDiv.appendChild(buyBtn);

    const subBtn = document.createElement("button");
    subBtn.className = "category next";
    subBtn.style.marginTop = "10px";
    subBtn.textContent = "🎫 خرید اشتراک نامحدود";
    subBtn.onclick = showSubscriptionScreen;
    categoriesDiv.appendChild(subBtn);

    const backBtn = document.createElement("button");
    backBtn.className = "category next";
    backBtn.style.marginTop = "10px";
    backBtn.textContent = "🔙 بازگشت";
    backBtn.onclick = showHomeScreen;
    categoriesDiv.appendChild(backBtn);
}

function runQuiz(questions, title, difficulty) {
    const picked = pickQuestionsByLevel(questions, difficulty || "medium");
    const selectedQuestions = picked.map(shuffleQuestion);
    const totalQ = selectedQuestions.length;

    let score = 0, wrongCount = 0, current = 0;
    let totalXP = 0, totalCoins = 0, finalized = false;
    let timer = null;
    let timeLeft = QUESTION_TIME;

    User.hideBottomBar();
    
    // ۱. آماده‌سازی صفحه (فقط یک بار)
    categoriesDiv.innerHTML = "";
    categoriesDiv.className = "quiz-screen-container";

    // ۲. ساخت المان‌های UI به صورت کش شده (فقط یک بار)
    const ui = {};
    ui.topRow = document.createElement("div");
    ui.topRow.className = "quiz-header";
    
    ui.heartsEl = document.createElement("span");
    ui.timerEl = document.createElement("span");
    ui.timerEl.id = "quizTimerDisplay";
    ui.progressEl = document.createElement("span");
    ui.exitBtn = document.createElement("button");
    ui.exitBtn.className = "exit-btn";
    ui.exitBtn.textContent = "خروج";
    
    ui.topRow.appendChild(ui.heartsEl);
    ui.topRow.appendChild(ui.timerEl);
    ui.topRow.appendChild(ui.progressEl);
    ui.topRow.appendChild(ui.exitBtn);

    ui.questionCard = document.createElement("div");
    ui.questionCard.className = "quiz-question-card";
    ui.qText = document.createElement("p");
    ui.qText.className = "quiz-question-text";
    ui.questionCard.appendChild(ui.qText);

    ui.itemsRow = document.createElement("div");
    ui.itemsRow.className = "quiz-items-row";
    ui.removeBtn = document.createElement("button");
    ui.timeBtn = document.createElement("button");
    ui.itemsRow.appendChild(ui.removeBtn);
    ui.itemsRow.appendChild(ui.timeBtn);

    ui.answersContainer = document.createElement("div");
    ui.answersContainer.className = "quiz-answers-container";
    ui.answerButtons = [];
    for (let i = 0; i < 4; i++) {
        const btn = document.createElement("button");
        btn.className = "category quiz-answer-btn";
        ui.answerButtons.push(btn);
        ui.answersContainer.appendChild(btn);
    }

    categoriesDiv.appendChild(ui.topRow);
    categoriesDiv.appendChild(ui.questionCard);
    categoriesDiv.appendChild(ui.itemsRow);
    categoriesDiv.appendChild(ui.answersContainer);

    // ۳. توابع کمکی تایمر
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

    function startTimer(onExpire) {
        stopTimer();
        timeLeft = QUESTION_TIME;
        updateTimerDisplay();
        timer = setInterval(function () {
            timeLeft--;
            updateTimerDisplay();
            if (timeLeft <= 0) { stopTimer(); onExpire(); }
        }, 1000);
    }

    function updateTimerDisplay() {
        if (!ui.timerEl) return;
        ui.timerEl.textContent = "⏱ " + toPersianNumber(Math.max(0, timeLeft));
        ui.timerEl.style.color = timeLeft <= 5 ? "#dc2626" : "#1e40af";
        ui.timerEl.style.background = timeLeft <= 5 ? "#fee2e2" : "#dbeafe";
        ui.timerEl.style.borderColor = timeLeft <= 5 ? "#dc2626" : "#3b82f6";
    }

    // ۴. تابع نمایش سوال (فقط آپدیت می‌کند، نمی‌سازد)
    function showQuestion() {
        if (current >= totalQ) { showResult("complete"); return; }
        
        const q = selectedQuestions[current];

        // آپدیت هدر
        if (Subscription.isActive()) {
            ui.heartsEl.textContent = "🎫 نامحدود";
            ui.heartsEl.style.cssText = "font-size:12px;font-weight:900;color:#10b981;background:#d1fae5;padding:4px 10px;border-radius:10px;border:1.5px solid #10b981;";
        } else {
            const hearts = Hearts.peek();
            ui.heartsEl.textContent = "❤️".repeat(Math.max(0, hearts)) + "🖤".repeat(Math.max(0, HEART_MAX - hearts));
            ui.heartsEl.style.cssText = "font-size:10px;";
        }
        
        ui.progressEl.textContent = toPersianNumber(current + 1) + "/" + toPersianNumber(totalQ);
        ui.progressEl.style.cssText = "font-size:12px;font-weight:900;color:#64748b;";

        // آپدیت سوال
        ui.qText.textContent = cleanQuestionText(q.question);

        // آپدیت دکمه‌های آیتم
        const currentUserItems = Users.loadCurrent();
        const myItems = currentUserItems && currentUserItems.items ? currentUserItems.items : {};
        const removeTwoCount = Number(myItems.removeTwo) || 0;
        const extraTimeCount = Number(myItems.extraTime) || 0;

        ui.removeBtn.textContent = "⏭ حذف دو گزینه (" + toPersianNumber(removeTwoCount) + ")";
        if (removeTwoCount > 0) {
            ui.removeBtn.style.cssText = "padding:10px 14px;border-radius:14px;background:linear-gradient(180deg,#8b5cf6,#7c3aed);color:white;border:3px solid #c4b5fd;font-family:inherit;font-size:12px;font-weight:900;cursor:pointer;box-shadow:0 4px 0 #5b21b6;";
            ui.removeBtn.disabled = false;
        } else {
            ui.removeBtn.style.cssText = "padding:10px 14px;border-radius:14px;background:linear-gradient(180deg,#94a3b8,#64748b);color:#e2e8f0;border:3px solid #cbd5e1;font-family:inherit;font-size:12px;font-weight:900;cursor:not-allowed;box-shadow:0 4px 0 #475569;opacity:0.75;";
            ui.removeBtn.disabled = true;
        }

        ui.timeBtn.textContent = "⏰ +۱۰ ثانیه (" + toPersianNumber(extraTimeCount) + ")";
        if (extraTimeCount > 0) {
            ui.timeBtn.style.cssText = "padding:10px 14px;border-radius:14px;background:linear-gradient(180deg,#f59e0b,#d97706);color:white;border:3px solid #fcd34d;font-family:inherit;font-size:12px;font-weight:900;cursor:pointer;box-shadow:0 4px 0 #b45309;";
            ui.timeBtn.disabled = false;
        } else {
            ui.timeBtn.style.cssText = "padding:10px 14px;border-radius:14px;background:linear-gradient(180deg,#94a3b8,#64748b);color:#e2e8f0;border:3px solid #cbd5e1;font-family:inherit;font-size:12px;font-weight:900;cursor:not-allowed;box-shadow:0 4px 0 #475569;opacity:0.75;";
            ui.timeBtn.disabled = true;
        }

        // آپدیت دکمه‌های پاسخ
        q.answers.forEach(function (answerText, i) {
            const button = ui.answerButtons[i];
            button.textContent = answerText;
            button.className = "category quiz-answer-btn";
            button.disabled = false;
            button.style.visibility = "visible";
            
            button.onclick = async function () {
                if (button.disabled) return;
                stopTimer();
                ui.answerButtons.forEach(b => b.disabled = true);
                if (i === q.correct) {
                    score++;
                    button.classList.add("correct");
                    const levelResult = await User.addXP(XP_PER_CORRECT);
                    await User.addCoins(COINS_PER_CORRECT);
                    totalXP += XP_PER_CORRECT;
                    totalCoins += COINS_PER_CORRECT;
                    if (levelResult && levelResult.leveledUp) showLevelUpToast(levelResult.newLevel);
                } else {
                    wrongCount++;
                    button.classList.add("wrong");
                    if (ui.answerButtons[q.correct]) ui.answerButtons[q.correct].classList.add("correct");
                }
                setTimeout(function () {
                    current++;
                    if (current < totalQ) showQuestion();
                    else showResult("complete");
                }, 1200);
            };
        });

        // هندلر دکمه حذف دو گزینه
        ui.removeBtn.onclick = function () {
            if (ui.removeBtn.disabled) return;
            ui.removeBtn.disabled = true;
            ui.removeBtn.style.opacity = "0.5";

            const freshUser = Users.loadCurrent();
            const items = Object.assign({ removeTwo: 0, extraTime: 0, rename: 0 }, freshUser.items || {});
            items.removeTwo = Math.max(0, (items.removeTwo || 0) - 1);
            Users.updateCurrent({ items: items });

            const wrongIndices = [];
            ui.answerButtons.forEach(function (b, idx) {
                if (idx !== q.correct) wrongIndices.push(idx);
            });
            const toRemove = wrongIndices.sort(() => Math.random() - 0.5).slice(0, 2);
            toRemove.forEach(function (idx) {
                if (ui.answerButtons[idx]) {
                    ui.answerButtons[idx].style.visibility = "hidden";
                    ui.answerButtons[idx].disabled = true;
                }
            });

            showInfoModal({
                emoji: "⏭", title: "حذف دو گزینه فعال شد!",
                message: "دو جواب غلط حذف شدن",
                color: "#8b5cf6", shadow: "#5b21b6", buttonText: "ادامه"
            });
        };

        // هندلر دکمه زمان اضافه
        ui.timeBtn.onclick = function () {
            if (ui.timeBtn.disabled) return;
            ui.timeBtn.disabled = true;
            ui.timeBtn.style.opacity = "0.5";

            const freshUser = Users.loadCurrent();
            const items = Object.assign({ removeTwo: 0, extraTime: 0, rename: 0 }, freshUser.items || {});
            items.extraTime = Math.max(0, (items.extraTime || 0) - 1);
            Users.updateCurrent({ items: items });

            timeLeft += 10;
            updateTimerDisplay();

            showInfoModal({
                emoji: "⏰", title: "+۱۰ ثانیه اضافه شد!",
                message: "زمان بیشتری برای فکر کردن داری",
                color: "#f59e0b", shadow: "#b45309", buttonText: "ادامه"
            });
        };

        startTimer(async function () {
            if (ui.answerButtons.every(b => b.disabled)) return;
            ui.answerButtons.forEach(b => b.disabled = true);
            wrongCount++;
            if (ui.answerButtons[q.correct]) ui.answerButtons[q.correct].classList.add("correct");
            setTimeout(function () {
                current++;
                if (current < totalQ) showQuestion();
                else showResult("complete");
            }, 1200);
        });
    }

    // ۵. تابع نمایش نتیجه
    async function showResult(reason) {
        if (finalized) return;
        finalized = true;
        stopTimer();
        User.hideBottomBar();
        playMusicMain();
        categoriesDiv.className = ""; 
        categoriesDiv.style.cssText = "overflow:auto;display:block;padding-top:14px;padding-bottom:14px;";
        categoriesDiv.innerHTML = "";

        let bonusXP = 0, bonusCoins = 0;
        if (reason === "complete" && score === totalQ) {
            bonusXP += 50; bonusCoins += COINS_PERFECT_BONUS;
            if (wrongCount === 0) { bonusXP += 100; bonusCoins += COINS_MASTER_BONUS; }
        }

        if (bonusXP > 0) {
            await User.addXP(bonusXP);
            await User.addCoins(bonusCoins);
            totalXP += bonusXP;
            totalCoins += bonusCoins;
        }

        const currentUser = Users.loadCurrent();
        if (currentUser) {
            const categoryStats = currentUser.categoryStats || {};
            const catObj = CATEGORIES.find(c => c.title === title);
            const catKey = catObj ? catObj.file : "unknown";
            if (!categoryStats[catKey]) categoryStats[catKey] = { correct: 0, total: 0 };
            categoryStats[catKey].correct += score;
            categoryStats[catKey].total += totalQ;
            Users.updateCurrent({
                gamesPlayed: (currentUser.gamesPlayed || 0) + 1,
                correctAnswers: (currentUser.correctAnswers || 0) + score,
                wrongAnswers: (currentUser.wrongAnswers || 0) + wrongCount,
                bestScore: Math.max(currentUser.bestScore || 0, score),
                categoryStats: categoryStats
            });
        }
        
// 👇 کد جدید: آپدیت امتیاز لیگ با سیستم اصلی برنامه 👇
// 👇 ارسال امتیاز به لیگ از طریق فایل league.js 👇
if (typeof sendGameScoreToLeague === "function") {
    await sendGameScoreToLeague(score);
}
// 👆 پایان کد 👆



        let titleText = "", emoji = "";
        if (reason === "exit") { emoji = "🚪"; titleText = "خارج شدید"; }
        else { emoji = "🏆"; titleText = "تمام شد"; }

        const card = document.createElement("div");
        card.className = "result-card";

        const emojiEl = document.createElement("div");
        emojiEl.className = "result-emoji";
        emojiEl.textContent = emoji;
        card.appendChild(emojiEl);

        const titleEl = document.createElement("div");
        titleEl.className = "result-title";
        titleEl.textContent = titleText;
        card.appendChild(titleEl);

        const scoreEl = document.createElement("div");
        scoreEl.className = "result-score";
        scoreEl.textContent = "درست: " + toPersianNumber(score) + " از " + toPersianNumber(totalQ);
        card.appendChild(scoreEl);

        const currentUserAfter = Users.loadCurrent();
        const currentTotalXP = currentUserAfter ? (currentUserAfter.xp || 0) : 0;

        const xpEl = document.createElement("div");
        xpEl.className = "result-xp";
        xpEl.innerHTML =
            '<div style="font-size:16px;font-weight:900;color:#8b5cf6;">⭐ امتیاز این بازی: <b>' + toPersianNumber(totalXP) + '</b></div>' +
            '<div style="font-size:14px;color:#64748b;margin-top:6px;">📊 امتیاز کل: <b>' + toPersianNumber(currentTotalXP) + '</b></div>' +
            '<div style="font-size:14px;color:#d97706;margin-top:6px;">🪙 سکه این بازی: <b>' + toPersianNumber(totalCoins) + '</b></div>';
        card.appendChild(xpEl);
        categoriesDiv.appendChild(card);

        const buttonRow = document.createElement("div");
        buttonRow.style.marginTop = "16px";

        const retryBtn = document.createElement("button");
        retryBtn.textContent = "تلاش دوباره";
        retryBtn.className = "category next";
        retryBtn.style.marginBottom = "8px";
        retryBtn.onclick = function () {
            if (!Subscription.isActive()) {
                Hearts.sync();
                if (Hearts.peek() <= 0) { showNoHeartsMessage(); return; }
                Hearts.use(1);
            }
            playMusicQuiz();
            runQuiz(questions, title, difficulty);
        };
        buttonRow.appendChild(retryBtn);

        const back = document.createElement("button");
        back.textContent = "بازگشت به دسته‌ها";
        back.className = "category next";
        back.onclick = function () { showCategorySelection(difficulty); };
        buttonRow.appendChild(back);
        categoriesDiv.appendChild(buttonRow);
    }

    ui.exitBtn.onclick = async function () {
        stopTimer();
        await showResult("exit");
    };

    showQuestion(); // شروع کوییز
}
/* ============================================
   🎫 صفحه اشتراک
   ============================================ */

function showSubscriptionScreen() {
    setProfilePageMode(false);
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("profile");
    playMusicMain();
    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    User.updateTopBar();

    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.textContent = "← بازگشت به پروفایل";
    backBtn.onclick = showProfileScreen;
    categoriesDiv.appendChild(backBtn);

    const header = document.createElement("div");
    header.style.cssText =
        "position:relative;background:linear-gradient(135deg,#7c3aed,#8b5cf6,#a78bfa);" +
        "border-radius:24px;padding:24px 20px;text-align:center;color:white;" +
        "box-shadow:0 10px 30px rgba(124,58,237,0.4);margin-bottom:20px;";
    header.innerHTML =
        '<div style="font-size:60px;margin-bottom:8px;">🎫</div>' +
        '<div style="font-size:22px;font-weight:900;">اشتراک‌ها</div>' +
        '<div style="font-size:13px;opacity:0.95;margin-top:6px;font-weight:700;">بدون محدودیت بازی کن، بدون مصرف قلب</div>';
    categoriesDiv.appendChild(header);

    if (Subscription.isActive()) {
        const activeSub = SUBSCRIPTIONS[Subscription.activeType()];
        if (activeSub) {
            const activeBox = document.createElement("div");
            activeBox.style.cssText =
                "padding:16px;border-radius:16px;margin-bottom:16px;" +
                "background:linear-gradient(135deg,#d1fae5,#a7f3d0);" +
                "border:3px solid #10b981;text-align:center;box-shadow:0 4px 0 #047857;";
            activeBox.innerHTML =
                '<div style="font-size:13px;font-weight:900;color:#047857;margin-bottom:6px;">✅ ' + activeSub.title + ' فعلاً فعاله</div>' +
                '<div style="font-size:18px;font-weight:900;color:#065f46;">⏰ ' + Subscription.formatRemaining() + ' مونده</div>';
            categoriesDiv.appendChild(activeBox);
        }
    }

    ["daily", "weekly", "monthly"].forEach(function (subId) {
        const sub = SUBSCRIPTIONS[subId];
        const card = document.createElement("div");
        card.style.cssText =
            "position:relative;padding:20px 18px;margin-bottom:14px;" +
            "background:linear-gradient(135deg," + sub.color + "," + sub.shadow + ");" +
            "border:3px solid rgba(255,255,255,0.35);" +
            "border-radius:22px;color:white;box-shadow:0 6px 0 " + sub.shadow + ";";
        if (sub.badge) {
            const badge = document.createElement("div");
            badge.textContent = sub.badge;
            badge.style.cssText = "position:absolute;top:12px;left:12px;background:rgba(255,255,255,0.95);color:" + sub.shadow + ";font-size:10px;font-weight:900;padding:4px 10px;border-radius:10px;";
            card.appendChild(badge);
        }
        const content = document.createElement("div");
        content.innerHTML =
            '<div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">' +
            '<div style="font-size:48px;line-height:1;">' + sub.emoji + '</div>' +
            '<div style="flex:1;">' +
            '<div style="font-size:18px;font-weight:900;">' + sub.title + '</div>' +
            '<div style="font-size:12px;opacity:0.95;margin-top:4px;font-weight:700;">' + sub.desc + '</div></div></div>' +
            '<div style="display:flex;align-items:center;justify-content:space-between;padding-top:12px;border-top:1px dashed rgba(255,255,255,0.4);">' +
            '<div style="font-size:22px;font-weight:900;">🪙 ' + toPersianNumber(sub.price) + '</div>' +
            '<button class="sub-buy-btn" data-sub-id="' + sub.id + '" style="padding:10px 20px;border-radius:14px;background:white;color:' + sub.shadow + ';border:2px solid rgba(0,0,0,0.1);font-family:inherit;font-size:14px;font-weight:900;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,0.2);">🛒 خرید</button></div>';
        card.appendChild(content);
        categoriesDiv.appendChild(card);
    });

    categoriesDiv.querySelectorAll(".sub-buy-btn").forEach(function (btn) {
        btn.onclick = function () {
            const subId = btn.dataset.subId;
            const sub = SUBSCRIPTIONS[subId];
            const u = Users.loadCurrent();
            if (!u) return;
            if (u.coins < sub.price) {
                showInfoModal({ emoji: "💰", title: "سکه کافی نداری!", message: "برای خرید " + sub.title + " به " + toPersianNumber(sub.price) + " سکه نیاز داری.", color: "#dc2626", shadow: "#7f1d1d" });
                return;
            }
            showConfirmModal({
                emoji: sub.emoji, title: "تأیید خرید " + sub.title,
                message: "قیمت: " + toPersianNumber(sub.price) + " سکه\nموجودی بعد از خرید: " + toPersianNumber(u.coins - sub.price) + " سکه",
                color: sub.color, shadow: sub.shadow,
                confirmText: "🛒 خرید", cancelText: "لغو",
                onConfirm: async function () {
                    const r = await Subscription.buy(subId);
                    if (r.ok) {
                        showInfoModal({ emoji: sub.emoji, title: sub.title + " فعال شد!", message: "حالا می‌تونی بدون محدودیت بازی کنی 🎉", color: sub.color, shadow: sub.shadow, buttonText: "عالیه! 🚀", onClose: showSubscriptionScreen });
                    } else {
                        showInfoModal({ emoji: "⚠️", title: "خطا", message: r.error, color: "#dc2626", shadow: "#7f1d1d" });
                    }
                }
            });
        };
    });
}

/* ============================================
   🎨 پروفایل
   ============================================ */

function createSectionTitle(text, gradient, emoji) {
    const title = document.createElement("div");
    title.style.cssText =
        "position:relative;display:flex;align-items:center;gap:10px;" +
        "font-size:16px;font-weight:900;color:white;margin:24px 0 14px;padding:14px 18px;" +
        "background:" + gradient + ";border-radius:16px;" +
        "box-shadow:0 6px 0 rgba(0,0,0,0.25);letter-spacing:0.3px;";
    const textEl = document.createElement("span");
    textEl.textContent = emoji + " " + text;
    title.appendChild(textEl);
    return title;
}

function showProfileScreen() {
    setProfilePageMode(true);
    
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("profile");
    playMusicMain();
    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    User.updateTopBar();

    const gamesPlayed = user.gamesPlayed || 0;
    const correctAnswers = user.correctAnswers || 0;
    const wrongAnswers = user.wrongAnswers || 0;
    const totalAnswers = correctAnswers + wrongAnswers;
    const accuracy = totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;
    const bestScore = user.bestScore || 0;
    const leagueWins = user.leagueWins || 0;
    const onlineWins = user.onlineWins || 0;
    const onlineGames = user.onlineGames || 0;
    const onlineBestScore = user.onlineBestScore || 0;

    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:0 auto;padding-bottom:30px;";

    const profileHeader = document.createElement("div");
    profileHeader.className = "profile-header-card";

    const avatarWrapper = document.createElement("div");
    avatarWrapper.className = "profile-header-avatar";
    const ring = document.createElement("div");
    ring.className = "profile-avatar-ring";
    avatarWrapper.appendChild(ring);
    const avatar = document.createElement("div");
    avatar.className = "profile-avatar";
    avatar.innerHTML = getAvatarHTML(user.avatar, 80);
    avatarWrapper.appendChild(avatar);
    profileHeader.appendChild(avatarWrapper);

    const name = document.createElement("h2");
    name.className = "profile-header-name";
    name.textContent = getDisplayName(user);
    profileHeader.appendChild(name);

    const subtitle = document.createElement("p");
    subtitle.className = "profile-header-subtitle";
    subtitle.textContent = "🏆 سطح " + toPersianNumber(user.level || 1);
    profileHeader.appendChild(subtitle);
    box.appendChild(profileHeader);

    if (Subscription.isActive()) {
        const sub = SUBSCRIPTIONS[Subscription.activeType()];
        if (sub) {
            const subBox = document.createElement("div");
            subBox.style.cssText =
                "margin:14px 0;padding:16px;border-radius:18px;" +
                "background:linear-gradient(135deg," + sub.color + "," + sub.shadow + ");" +
                "color:white;text-align:center;box-shadow:0 5px 0 " + sub.shadow + ";";
            subBox.innerHTML =
                '<div style="font-size:32px;margin-bottom:6px;">' + sub.emoji + '</div>' +
                '<div style="font-size:15px;font-weight:900;">' + sub.title + ' فعال</div>' +
                '<div style="font-size:13px;margin-top:6px;font-weight:700;">⏰ ' + Subscription.formatRemaining() + ' باقی مانده</div>';
            box.appendChild(subBox);
        }
    }

    if (Hearts.hasDailyReward()) {
        const dailyBtn = document.createElement("button");
        dailyBtn.style.cssText =
            "display:flex;align-items:center;justify-content:center;gap:10px;" +
            "width:100%;min-height:60px;margin-top:14px;padding:14px;" +
            "background:linear-gradient(135deg,#ec4899,#db2777);" +
            "color:white;border:3px solid #f9a8d4;border-radius:18px;" +
            "font-size:15px;font-weight:900;font-family:inherit;cursor:pointer;" +
            "box-shadow:0 5px 0 #831843;animation:pulse 1.5s ease infinite;";
        dailyBtn.innerHTML = '<span style="font-size:24px;">🎁</span><span>دریافت ' + toPersianNumber(DAILY_HEARTS_REWARD) + ' قلب رایگان!</span>';
        dailyBtn.onclick = function () {
            const r = Hearts.claimDailyHearts();
            if (r.ok) {
                showInfoModal({ emoji: "🎁", title: "قلب‌های رایگان گرفتی!", message: "+" + toPersianNumber(r.amount) + " ❤️ به قلبهات اضافه شد", color: "#ec4899", shadow: "#831843", onClose: showProfileScreen });
            } else {
                showInfoModal({ emoji: "⏳", title: "صبر کن!", message: r.error, color: "#f59e0b", shadow: "#b45309" });
            }
        };
        box.appendChild(dailyBtn);
    }

    const subBtn = document.createElement("button");
    subBtn.style.cssText =
        "display:flex;align-items:center;justify-content:center;gap:10px;" +
        "width:100%;min-height:60px;margin-top:14px;padding:14px;" +
        "background:linear-gradient(135deg,#7c3aed,#8b5cf6);" +
        "color:white;border:3px solid #c4b5fd;border-radius:18px;" +
        "font-size:15px;font-weight:900;font-family:inherit;cursor:pointer;" +
        "box-shadow:0 5px 0 #4c1d95;";
    subBtn.innerHTML = '<span style="font-size:24px;">🎫</span><span>اشتراک‌های ویژه</span>';
    subBtn.onclick = showSubscriptionScreen;
    box.appendChild(subBtn);

    const guideBtn = document.createElement("button");
    guideBtn.style.cssText =
        "display:flex;align-items:center;justify-content:center;gap:10px;" +
        "width:100%;min-height:60px;margin-top:12px;padding:14px;" +
        "background:linear-gradient(135deg,#f59e0b,#fbbf24);" +
        "color:#78350f;border:3px solid #fcd34d;border-radius:18px;" +
        "font-size:15px;font-weight:900;font-family:inherit;cursor:pointer;" +
        "box-shadow:0 5px 0 #b45309;";
    guideBtn.innerHTML = '<span style="font-size:24px;">📖</span><span>راهنما و قوانین بازی</span>';
    guideBtn.onclick = showGuideScreen;
    box.appendChild(guideBtn);

    box.appendChild(createSectionTitle("آمار کلی", "linear-gradient(135deg, #1e40af 0%, #3b82f6 50%, #8b5cf6 100%)", "📊"));

    const statsGrid = document.createElement("div");
    statsGrid.className = "profile-info-grid";
    const statsData = [
        { icon: "⭐", value: toPersianNumber(user.xp || 0), label: "امتیاز کل", color: "yellow" },
        { icon: "💰", value: toPersianNumber(user.coins || 0), label: "سکه", color: "yellow" },
        { icon: "🎮", value: toPersianNumber(gamesPlayed), label: "بازی", color: "blue" },
        { icon: "✅", value: toPersianNumber(correctAnswers), label: "درست", color: "green" },
        { icon: "❌", value: toPersianNumber(wrongAnswers), label: "غلط", color: "red" },
        { icon: "🎯", value: toPersianNumber(accuracy) + "٪", label: "دقت", color: "purple" },
        { icon: "🏅", value: toPersianNumber(bestScore) + " / " + toPersianNumber(TOTAL_QUESTIONS), label: "بهترین", color: "pink" },
        { icon: "🏆", value: toPersianNumber(user.level || 1), label: "سطح", color: "yellow" }
    ];
    statsData.forEach(function (stat) {
        const item = document.createElement("div");
        item.className = "info-box info-box-" + stat.color;
        item.innerHTML = '<span class="info-icon">' + stat.icon + '</span><span class="info-value">' + stat.value + '</span><span class="info-label">' + stat.label + '</span>';
        statsGrid.appendChild(item);
    });
    box.appendChild(statsGrid);

    box.appendChild(createSectionTitle("آمار آنلاین PvP", "linear-gradient(135deg, #8b5cf6 0%, #a855f7 50%, #d946ef 100%)", "🌐"));

    const pvpStatsGrid = document.createElement("div");
    pvpStatsGrid.className = "profile-info-grid";
    const pvpStatsData = [
        { icon: "🎮", value: toPersianNumber(onlineGames), label: "بازی آنلاین", color: "blue" },
        { icon: "🏅", value: toPersianNumber(onlineWins), label: "برد آنلاین", color: "green" },
        { icon: "🎯", value: toPersianNumber(onlineBestScore) + " / ۱۰", label: "بهترین امتیاز", color: "yellow" },
        { icon: "📊", value: toPersianNumber(onlineGames > 0 ? Math.round((onlineWins / onlineGames) * 100) : 0) + "٪", label: "نرخ برد", color: "purple" }
    ];
    pvpStatsData.forEach(function (stat) {
        const item = document.createElement("div");
        item.className = "info-box info-box-" + stat.color;
        item.innerHTML = '<span class="info-icon">' + stat.icon + '</span><span class="info-value">' + stat.value + '</span><span class="info-label">' + stat.label + '</span>';
        pvpStatsGrid.appendChild(item);
    });
    box.appendChild(pvpStatsGrid);

    box.appendChild(createSectionTitle("افتخارات", "linear-gradient(135deg, #f59e0b 0%, #fbbf24 50%, #d97706 100%)", "🏆"));

    const achList = document.createElement("div");
    achList.className = "achievements-list";
    const achievements = [
        { icon: "🥇", title: "قهرمانی در لیگ", desc: "بردن مسابقات لیگ هفتگی", unlocked: leagueWins > 0, value: toPersianNumber(leagueWins) + " بار" },
        { icon: "🌐", title: "پیروزی آنلاین", desc: "بردن مسابقات آنلاین", unlocked: onlineWins > 0, value: toPersianNumber(onlineWins) + " بار" },
        { icon: "💯", title: "صد در صد", desc: "یه بازی کامل درست زدی", unlocked: bestScore === TOTAL_QUESTIONS },
        { icon: "🎮", title: "اولین قدم", desc: "اولین بازی رو انجام دادی", unlocked: gamesPlayed >= 1 },
        { icon: "🏆", title: "سطح ۵", desc: "به سطح ۵ رسیدی", unlocked: (user.level || 1) >= 5 },
        { icon: "👑", title: "سطح ۱۰", desc: "به سطح ۱۰ رسیدی", unlocked: (user.level || 1) >= 10 }
    ];
    achievements.forEach(function (ach) {
        const item = document.createElement("div");
        item.className = "achievement-item " + (ach.unlocked ? "unlocked" : "locked");
        let statusHTML;
        if (ach.value && ach.unlocked) {
            statusHTML = '<span class="achievement-status" style="font-size:13px;font-weight:900;color:#d97706;background:#fef3c7;padding:4px 10px;border-radius:10px;border:2px solid #fbbf24;">' + ach.value + '</span>';
        } else if (ach.value) {
            statusHTML = '<span class="achievement-status" style="font-size:12px;font-weight:900;color:#94a3b8;">' + ach.value + '</span>';
        } else {
            statusHTML = ach.unlocked ? '<span class="achievement-status">✅</span>' : '<span class="achievement-status">🔒</span>';
        }
        item.innerHTML =
            '<span class="achievement-icon">' + ach.icon + '</span>' +
            '<div class="achievement-text"><div class="achievement-title">' + ach.title + '</div><div class="achievement-desc">' + ach.desc + '</div></div>' + statusHTML;
        achList.appendChild(item);
    });
    box.appendChild(achList);

    const categoryStats = user.categoryStats || {};
    const catKeys = Object.keys(categoryStats);
    if (catKeys.length > 0) {
        box.appendChild(createSectionTitle("پیشرفت دسته‌بندی‌ها", "linear-gradient(135deg, #10b981 0%, #22c55e 50%, #4ade80 100%)", "📈"));
        const catList = document.createElement("div");
        catList.style.cssText = "display:flex;flex-direction:column;gap:10px;background:white;border:3px solid #10b981;border-radius:18px;padding:14px;box-shadow:0 5px 0 #047857;";
        catKeys.forEach(function (key) {
            const stat = categoryStats[key];
            if (!stat || stat.total === 0) return;
            const catObj = CATEGORIES.find(c => c.file === key);
            const catTitle = catObj ? catObj.title : key;
            const pct = Math.round((stat.correct / stat.total) * 100);
            const row = document.createElement("div");
            row.style.cssText = "padding:6px 0;";
            const labelRow = document.createElement("div");
            labelRow.style.cssText = "display:flex;justify-content:space-between;font-size:12px;font-weight:900;color:#334155;margin-bottom:5px;";
            labelRow.innerHTML = '<span>' + catTitle + '</span><span>' + toPersianNumber(pct) + '٪</span>';
            row.appendChild(labelRow);
            const barWrap = document.createElement("div");
            barWrap.style.cssText = "height:10px;background:#e2e8f0;border-radius:8px;overflow:hidden;border:1.5px solid #cbd5e1;";
            const bar = document.createElement("div");
            bar.style.cssText = "height:100%;width:" + pct + "%;background:linear-gradient(90deg,#22c55e,#4ade80);border-radius:8px;transition:width 0.6s ease;";
            barWrap.appendChild(bar);
            row.appendChild(barWrap);
            catList.appendChild(row);
        });
        box.appendChild(catList);
    }

    const avatarBtn = document.createElement("button");
    avatarBtn.className = "menu-btn primary";
    avatarBtn.style.marginTop = "20px";
    avatarBtn.innerHTML = '<span class="menu-btn-icon">🎨</span><span class="menu-btn-text">تغییر آواتار</span>';
    avatarBtn.onclick = function () { showAvatarScreen("profile"); };
    box.appendChild(avatarBtn);

    const vipAvatarBtn = document.createElement("button");
    vipAvatarBtn.className = "menu-btn primary";
    vipAvatarBtn.style.marginTop = "12px";
    vipAvatarBtn.style.background = "linear-gradient(180deg,#f59e0b,#d97706)";
    vipAvatarBtn.style.boxShadow = "0 5px 0 #b45309";
    vipAvatarBtn.innerHTML = '<span class="menu-btn-icon">🌟</span><span class="menu-btn-text">آواتارهای ویژه (VIP)</span>';
    vipAvatarBtn.onclick = showVipAvatarScreen;
    box.appendChild(vipAvatarBtn);

    const usernameBtn = document.createElement("button");
    usernameBtn.className = "menu-btn primary";
    usernameBtn.style.marginTop = "12px";
    usernameBtn.style.background = "linear-gradient(180deg,#06b6d4,#0891b2)";
    usernameBtn.style.boxShadow = "0 5px 0 #0e7490";
    usernameBtn.innerHTML =
        '<span class="menu-btn-icon">✏️</span>' +
        '<span class="menu-btn-text">تغییر نام کاربری</span>' +
        '<span style="font-size:11px;font-weight:900;color:#fef3c7;background:rgba(0,0,0,0.25);padding:4px 10px;border-radius:10px;margin-right:auto;margin-left:8px;">💰 ' + toPersianNumber(USERNAME_CHANGE_COST) + '</span>';
    usernameBtn.onclick = function () {
        const u = Users.loadCurrent();
        if (!u) return;
        if ((u.coins || 0) < USERNAME_CHANGE_COST) {
            showInfoModal({ emoji: "💰", title: "سکه کافی نداری!", message: "برای تغییر نام کاربری به " + toPersianNumber(USERNAME_CHANGE_COST) + " سکه نیاز داری.", color: "#dc2626", shadow: "#7f1d1d" });
            return;
        }
        showConfirmModal({
            emoji: "✏️", title: "تغییر نام کاربری",
            message: "هزینه تغییر: " + toPersianNumber(USERNAME_CHANGE_COST) + " سکه\nمطمئنی؟",
            color: "#06b6d4", shadow: "#0e7490",
            confirmText: "✅ بله، ادامه", cancelText: "لغو",
            onConfirm: function () {
                showSetUsernameModal(function (newName) {
                    showInfoModal({ emoji: "✅", title: "نام کاربری تغییر کرد!", message: "نام جدید: " + newName, color: "#22c55e", shadow: "#14532d", onClose: showProfileScreen });
                }, true);
            }
        });
    };
    box.appendChild(usernameBtn);

    const logoutBtn = document.createElement("button");
    logoutBtn.className = "menu-btn danger";
    logoutBtn.style.marginTop = "12px";
    logoutBtn.innerHTML = '<span class="menu-btn-icon">🚪</span><span class="menu-btn-text">خروج از حساب</span>';
    logoutBtn.onclick = function () {
        showConfirmModal({
            emoji: "🚪", title: "خروج از حساب",
            message: "مطمئنی می‌خوای از حسابت خارج شی؟",
            color: "#ef4444", shadow: "#7f1d1d",
            confirmText: "خروج", cancelText: "بمون",
            onConfirm: function () {
                Users.logout();
                setProfilePageMode(false);
                showLoginScreen();
            }
        });
    };
    box.appendChild(logoutBtn);

    const exitAppBtn = document.createElement("button");
    exitAppBtn.className = "menu-btn danger";
    exitAppBtn.style.marginTop = "12px";
    exitAppBtn.style.background = "linear-gradient(180deg,#7c3aed,#5b21b6)";
    exitAppBtn.innerHTML = '<span class="menu-btn-icon">🚪</span><span class="menu-btn-text">خروج از برنامه</span>';
    exitAppBtn.onclick = function () {
        showExitAppModal(function (shouldExit) {});
    };
    box.appendChild(exitAppBtn);

    categoriesDiv.appendChild(box);
}

/* ============================================
   📖 راهنما
   ============================================ */

function showGuideScreen() {
    setProfilePageMode(false);
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("profile");
    playMusicMain();

    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:0 auto;padding-bottom:30px;";

    const backBtn = document.createElement("button");
    backBtn.className = "btn-back";
    backBtn.textContent = "← بازگشت به پروفایل";
    backBtn.onclick = showProfileScreen;
    box.appendChild(backBtn);

    const header = document.createElement("div");
    header.style.cssText =
        "background:linear-gradient(135deg,#1e40af 0%,#3b82f6 40%,#8b5cf6 100%);" +
        "border-radius:24px;padding:30px 20px;text-align:center;color:white;margin-bottom:18px;";
    header.innerHTML =
        '<div style="font-size:70px;margin-bottom:12px;">📖</div>' +
        '<div style="font-size:26px;font-weight:900;">راهنمای بازی</div>' +
        '<div style="font-size:13px;opacity:0.95;font-weight:700;">همه چیز درباره دانشمند</div>';
    box.appendChild(header);

    function createGuideSection(config) {
        const section = document.createElement("div");
        section.style.cssText =
            "background:white;border:3px solid " + config.borderColor + ";" +
            "border-radius:20px;padding:18px 16px;margin-bottom:14px;" +
            "box-shadow:0 5px 0 " + config.shadowColor + ";";
        const titleRow = document.createElement("div");
        titleRow.style.cssText = "display:flex;align-items:center;gap:10px;margin-bottom:14px;padding-bottom:10px;border-bottom:2px dashed " + config.borderColor + ";";
        const icon = document.createElement("div");
        icon.style.cssText = "font-size:30px;line-height:1;";
        icon.textContent = config.icon;
        titleRow.appendChild(icon);
        const title = document.createElement("div");
        title.style.cssText = "font-size:17px;font-weight:900;color:" + config.textColor + ";";
        title.textContent = config.title;
        titleRow.appendChild(title);
        section.appendChild(titleRow);
        config.items.forEach(function (item) {
            const row = document.createElement("div");
            row.style.cssText = "display:flex;align-items:flex-start;gap:10px;margin-bottom:10px;font-size:13px;line-height:1.8;color:#334155;font-weight:600;";
            const bullet = document.createElement("div");
            bullet.style.cssText = "flex-shrink:0;width:8px;height:8px;border-radius:50%;background:" + config.textColor + ";margin-top:8px;";
            row.appendChild(bullet);
            const text = document.createElement("div");
            text.style.cssText = "flex:1;";
            text.innerHTML = item;
            row.appendChild(text);
            section.appendChild(row);
        });
        return section;
    }

    box.appendChild(createGuideSection({
        icon: "🎯", title: "بازی آفلاین (امتیازی)",
        borderColor: "#3b82f6", shadowColor: "#1e40af", textColor: "#1e40af",
        items: [
            "🎮 <b>بازی امتیازی</b>: خودت سطح و دسته‌بندی رو انتخاب می‌کنی",
            "توی هر مسابقه <b>" + toPersianNumber(TOTAL_QUESTIONS) + " سوال</b> می‌بینی",
            "برای هر سوال <b>" + toPersianNumber(QUESTION_TIME) + " ثانیه</b> وقت داری",
            "❤️ هر بازی <b>۱ قلب</b> مصرف می‌کنه"
        ]
    }));

    box.appendChild(createGuideSection({
        icon: "🌐", title: "بازی آنلاین PvP",
        borderColor: "#8b5cf6", shadowColor: "#4c1d95", textColor: "#7c3aed",
        items: [
            "🎲 <b>حریف تصادفی</b>: با یه بازیکن واقعی رقابت می‌کنی",
            "حداقل سطح <b>" + toPersianNumber(ONLINE_UNLOCK_LEVEL) + "</b> برای ورود",
            "🎯 <b>هر کاربر ۱ موضوع</b> انتخاب می‌کنه (۱۰ ثانیه فرصت)",
            "📊 <b>۲ ست × ۵ سوال</b> = ۱۰ سوال کل",
            "ست ۱: ۵ سوال از موضوع تو",
            "ست ۲: ۵ سوال از موضوع حریف",
            "❤️ <b>۱ قلب</b> برای کل مسابقه",
            "🏆 <b>جوایز</b>: برد ۵۰ XP + ۳۰ سکه"
        ]
    }));

    box.appendChild(createGuideSection({
        icon: "🏆", title: "لیگ هفتگی آنلاین",
        borderColor: "#22c55e", shadowColor: "#14532d", textColor: "#15803d",
        items: [
            "حداقل سطح <b>" + toPersianNumber(LEAGUE_MIN_LEVEL) + "</b> برای ورود",
            "هر هفته از <b>جمعه تا چهارشنبه</b> مسابقه",
            "هر گروه <b>۱۰ بازیکن</b> (حداقل ۵ نفر)",
            "🎯 <b>۳ موضوع</b>: انتخاب تو + انتخاب حریف + تصادفی",
            "📊 <b>۹ سوال</b> (۳ سوال از هر موضوع)",
            "برد <b>۳ امتیاز</b>، مساوی <b>۱ امتیاز</b>",
            "⬆️ <b>۱ نفر اول</b> صعود می‌کنه",
            "⬇️ <b>۱ نفر آخر</b> سقوط می‌کنه (به‌جز دسته ۳)",
            "❤️ در لیگ <b>قلب مصرف نمی‌شه</b>"
        ]
    }));

    box.appendChild(createGuideSection({
        icon: "❤️", title: "قلب‌ها",
        borderColor: "#ef4444", shadowColor: "#7f1d1d", textColor: "#dc2626",
        items: [
            "حداکثر <b>" + toPersianNumber(HEART_MAX) + " قلب</b>",
            "هر <b>" + toPersianNumber(HEART_REGEN_MINUTES) + " دقیقه</b>، ۱ قلب پر می‌شه",
            "🎁 هر ۲۴ ساعت <b>" + toPersianNumber(DAILY_HEARTS_REWARD) + " قلب رایگان</b>",
            "💰 خرید ۱ قلب = <b>" + toPersianNumber(HEART_BUY_COST) + " سکه</b>",
            "🎫 اشتراک فعال → <b>بدون مصرف قلب</b>"
        ]
    }));

    box.appendChild(createGuideSection({
        icon: "💰", title: "سکه‌ها و XP",
        borderColor: "#f59e0b", shadowColor: "#b45309", textColor: "#d97706",
        items: [
            "هر پاسخ درست → <b>" + toPersianNumber(COINS_PER_CORRECT) + " سکه</b> + <b>" + toPersianNumber(XP_PER_CORRECT) + " XP</b>",
            "🎁 بونوس بازی کامل → <b>" + toPersianNumber(COINS_PERFECT_BONUS) + " سکه</b>",
            "هر <b>" + toPersianNumber(XP_PER_LEVEL) + " XP</b> = ۱ سطح",
            "🏆 برد PvP → <b>۵۰ XP + ۳۰ سکه</b>"
        ]
    }));

    const startBtn = document.createElement("button");
    startBtn.style.cssText =
        "width:100%;padding:18px;margin-top:12px;" +
        "background:linear-gradient(180deg,#22c55e,#16a34a);" +
        "color:white;border:3px solid #4ade80;border-radius:18px;" +
        "font-size:17px;font-weight:900;font-family:inherit;cursor:pointer;" +
        "box-shadow:0 6px 0 #14532d;";
    startBtn.innerHTML = "🚀 بزن بریم بازی!";
    startBtn.onclick = showGameModeScreen;
    box.appendChild(startBtn);

    categoriesDiv.appendChild(box);
}

/* ============================================
   🌐 PvP
   ============================================ */

let pvpPollTimer = null;
let pvpMatchPollTimer = null;
let pvpCurrentMatch = null;
let pvpCurrentQuestionIndex = 0;
let pvpMyScore = 0;
let pvpOppScore = 0;
let pvpCurrentSet = 1;
let pvpMyFinished = false;
let pvpOppFinished = false;
let pvpStatsUpdated = false;

function clearPvPTimer() {
    if (pvpPollTimer) { clearInterval(pvpPollTimer); pvpPollTimer = null; }
    if (pvpMatchPollTimer) { clearInterval(pvpMatchPollTimer); pvpMatchPollTimer = null; }
}

const TOPICS_LIST = [
    { id: "general",      title: "🧠 اطلاعات عمومی" },
    { id: "football",     title: "⚽ فوتبال" },
    { id: "sports-hall",  title: "🏀 بسکتبال و والیبال" },
    { id: "geography",    title: "🌍 جغرافیا" },
    { id: "history",      title: "📜 تاریخ" },
    { id: "computer",     title: "💻 کامپیوتر و فناوری" },
    { id: "games",        title: "🎮 بازی‌های ویدئویی" },
    { id: "cinema-tv",    title: "🎬 سینما و تلویزیون" },
    { id: "music",        title: "🎵 موسیقی" },
    { id: "literature",   title: "📚 ادبیات" },
    { id: "islamic",      title: "🕌 معارف اسلامی" },
    { id: "puzzle",       title: "🧩 معما و هوش" }
];

function getTopicTitle(topicId) {
    const t = TOPICS_LIST.find(x => x.id === topicId);
    return t ? t.title : topicId;
}

async function pvpRequest(path, options = {}) {
    const token = Auth.getToken();
    if (!token) throw new Error("کاربر وارد نشده");
    
    const method = options.method || "POST";
    const fetchOptions = {
        method: method,
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
            ...(options.headers || {})
        }
    };
    
    if (method !== "GET" && method !== "HEAD") {
        fetchOptions.body = options.body || JSON.stringify({});
    }
    
    let response;
    try {
        response = await fetch(API_BASE + PVP_API_BASE + path, fetchOptions);
    } catch (netErr) {
        throw new Error("خطای اتصال به سرور");
    }
    
    const text = await response.text();
    let data;
    try { data = JSON.parse(text); } catch (_) {
        data = { ok: false, error: "پاسخ نامعتبر از سرور" };
    }
    
    if (!response.ok) throw new Error(data.error || "خطای سرور (" + response.status + ")");
    if (data.ok === false) throw new Error(data.error || "خطای نامشخص");
    return data;
}

function showPvPScreen() {
    setProfilePageMode(false);
    User.hideBottomBar();
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    playMusicMain();
    
    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    
    if (!Subscription.isActive()) {
        Hearts.sync();
        if (Hearts.peek() <= 0) {
            showNoHeartsMessage();
            return;
        }
    }
    
    pvpCurrentMatch = null;
    pvpCurrentQuestionIndex = 0;
    pvpMyScore = 0;
    pvpOppScore = 0;
    pvpCurrentSet = 1;
    pvpMyFinished = false;
    pvpOppFinished = false;
    pvpStatsUpdated = false;
    
    showPvPQueue();
}

async function showPvPQueue() {
    clearPvPTimer();
    
    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    categoriesDiv.style.overflow = "auto";
    playMusicMain();
    
    // ظرف اصلی صفحه
    const box = document.createElement("div");
    box.style.cssText =
        "max-width: 520px; margin: 0 auto; padding: 20px;" +
        "min-height: 100vh; display: flex; flex-direction: column;" +
        "align-items: center; justify-content: center; gap: 20px;";
    
    // ۱. کارت بازیکن (خودت) با استایل 3D
    const selfCard = document.createElement("div");
    selfCard.style.cssText = 
        "display: flex; flex-direction: column; align-items: center; gap: 8px;" +
        "padding: 16px 24px; background: white; border-radius: 20px;" +
        "border: 4px solid #10b981; box-shadow: 0 8px 0 #047857; min-width: 140px;";
    
    const selfAvatar = document.createElement("div");
    selfAvatar.style.cssText = 
        "width: 80px; height: 80px; border-radius: 50%; background: #d1fae5;" +
        "border: 3px solid #10b981; display: flex; align-items: center; justify-content: center;" +
        "font-size: 50px; overflow: hidden; box-shadow: inset 0 -4px 0 rgba(0,0,0,0.1);";
    selfAvatar.innerHTML = getAvatarHTML(user.avatar, 70);
    selfCard.appendChild(selfAvatar);
    
    const selfName = document.createElement("div");
    selfName.textContent = getDisplayName(user);
    selfName.style.cssText = "font-size: 16px; font-weight: 900; color: #1e293b;";
    selfCard.appendChild(selfName);
    
    const selfStatus = document.createElement("div");
    selfStatus.textContent = "✅ آماده";
    selfStatus.style.cssText = 
        "font-size: 12px; font-weight: 900; color: white;" +
        "background: #10b981; padding: 4px 12px; border-radius: 10px; box-shadow: 0 3px 0 #047857;";
    selfCard.appendChild(selfStatus);
    box.appendChild(selfCard);

    // ۲. نشانگر VS (وسط)
    const vs = document.createElement("div");
    vs.textContent = "⚔️";
    vs.style.cssText = 
        "font-size: 40px; width: 60px; height: 60px; display: flex;" +
        "align-items: center; justify-content: center;" +
        "background: linear-gradient(180deg, #ef4444, #b91c1c);" +
        "border: 4px solid #fca5a5; border-radius: 50%;" +
        "box-shadow: 0 6px 0 #7f1d1d; z-index: 2;" +
        "animation: pulse 1.5s ease infinite;";
    box.appendChild(vs);
    
    // ۳. کارت حریف (در حال جستجو)
    const opponentHolder = document.createElement("div");
    opponentHolder.id = "pvpOpponentHolder";
    opponentHolder.style.cssText =
        "display: flex; flex-direction: column; align-items: center; gap: 8px;" +
        "padding: 16px 24px; background: white; border-radius: 20px;" +
        "border: 4px dashed #94a3b8; min-width: 140px;";
    
    opponentHolder.innerHTML =
        '<div style="width: 80px; height: 80px; border-radius: 50%;' +
        'background: #f1f5f9; border: 3px dashed #cbd5e1;' +
        'display: flex; align-items: center; justify-content: center;' +
        'font-size: 40px; animation: pulse 1s ease infinite;">🔍</div>' +
        '<div style="font-size: 14px; font-weight: 900; color: #64748b;">در حال جستجو...</div>' +
        '<div style="font-size: 11px; font-weight: 800; color: #94a3b8;">لطفاً صبر کنید</div>';
    box.appendChild(opponentHolder);
    
    // ۴. وضعیت و تایمر
    const status = document.createElement("div");
    status.id = "pvpQueueStatus";
    status.style.cssText =
        "font-size: 15px; font-weight: 900; color: #1e40af; text-align: center;" +
        "padding: 14px 24px; background: #dbeafe; border-radius: 16px;" +
        "border: 3px solid #3b82f6; box-shadow: 0 5px 0 #1e40af; width: 100%; max-width: 300px;";
    status.textContent = "⏳ در حال اتصال به سرور...";
    box.appendChild(status);
    
    const timer = document.createElement("div");
    timer.id = "pvpQueueTimer";
    timer.style.cssText =
        "font-size: 14px; font-weight: 900; color: #b45309;" +
        "padding: 10px 20px; background: #fef3c7; border-radius: 14px;" +
        "border: 3px solid #f59e0b; box-shadow: 0 4px 0 #b45309;";
    timer.textContent = "⏱ " + toPersianNumber(PVP_MAX_WAIT) + " ثانیه";
    box.appendChild(timer);
    
    // ۵. دکمه انصراف (قرمز 3D)
    const cancelBtn = document.createElement("button");
    cancelBtn.textContent = "❌ انصراف از جستجو";
    cancelBtn.style.cssText =
        "padding: 16px 30px; border-radius: 16px; width: 100%; max-width: 300px;" +
        "background: linear-gradient(180deg, #ef4444, #dc2626);" +
        "color: white; border: 3px solid #fca5a5;" +
        "font-family: inherit; font-size: 15px; font-weight: 900;" +
        "cursor: pointer; box-shadow: 0 6px 0 #7f1d1d; transition: transform 0.1s, box-shadow 0.1s;";
    
    cancelBtn.onmousedown = function() { this.style.transform = "translateY(3px)"; this.style.boxShadow = "0 3px 0 #7f1d1d"; };
    cancelBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 6px 0 #7f1d1d"; };
    cancelBtn.onmouseleave = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 6px 0 #7f1d1d"; };

    cancelBtn.onclick = async function () {
        clearPvPTimer();
        try { await pvpRequest("/leave", { method: "POST" }); } catch (_) {}
        showGameModeScreen();
    };
    box.appendChild(cancelBtn);
    
    categoriesDiv.appendChild(box);
    
    try {
        const joinResult = await pvpRequest("/join", { method: "POST" });
        
        if (joinResult.status === "matched") {
            status.textContent = "✅ حریف پیدا شد!";
            status.style.background = "#d1fae5";
            status.style.color = "#047857";
            status.style.borderColor = "#10b981";
            setTimeout(() => {
                loadPvPMatch(joinResult.matchId);
            }, 500);
            return;
        }
        
        let waited = 0;
        status.textContent = "⏳ در حال پیدا کردن حریف...";
        
        pvpPollTimer = setInterval(async function () {
            waited += 2;
            timer.textContent = "⏱ " + toPersianNumber(Math.max(0, PVP_MAX_WAIT - waited)) + " ثانیه";
            
            try {
                const statusRes = await pvpRequest("/status", { method: "GET" });
                
                if (statusRes.status === "matched") {
                    clearPvPTimer();
                    status.textContent = "✅ حریف پیدا شد!";
                    status.style.background = "#d1fae5";
                    status.style.color = "#047857";
                    status.style.borderColor = "#10b981";
                    setTimeout(() => {
                        loadPvPMatch(statusRes.matchId);
                    }, 500);
                } else if (statusRes.status === "timeout") {
                    clearPvPTimer();
                    status.textContent = "❌ حریف پیدا نشد";
                    status.style.background = "#fee2e2";
                    status.style.color = "#991b1b";
                    status.style.borderColor = "#f87171";
                    setTimeout(() => {
                        showInfoModal({
                            emoji: "😕",
                            title: "حریف پیدا نشد",
                            message: "دوباره تلاش کن یا بعداً بیا",
                            color: "#f59e0b", shadow: "#b45309",
                            onClose: showGameModeScreen
                        });
                    }, 800);
                }
            } catch (err) {
                console.error("Poll error:", err);
            }
        }, 2000);
        
    } catch (err) {
        console.error("PvP join error:", err);
        status.textContent = "❌ خطا در اتصال";
        status.style.background = "#fee2e2";
        status.style.color = "#991b1b";
        setTimeout(() => {
            showInfoModal({
                emoji: "⚠️",
                title: "خطا",
                message: err.message || "خطا در اتصال به سرور",
                color: "#dc2626", shadow: "#7f1d1d",
                onClose: showGameModeScreen
            });
        }, 800);
    }
}

async function loadPvPMatch(matchId) {
    try {
        const data = await pvpRequest("/match/" + matchId, { method: "GET" });
        pvpCurrentMatch = data.match;
        
        if (data.match.status === "selecting_topics") {
            showTopicSelection(data.match);
        } else if (data.match.status === "in_progress") {
            startPvPQuiz(data.match);
        } else if (data.match.status === "finished") {
            showPvPResult(data.match, data.match.winnerPhone);
        }
    } catch (err) {
        console.error("Load match error:", err);
        showInfoModal({
            emoji: "⚠️",
            title: "خطا",
            message: err.message || "خطا در لود مسابقه",
            color: "#dc2626", shadow: "#7f1d1d",
            onClose: showGameModeScreen
        });
    }
}

function showTopicSelection(match) {
    setProfilePageMode(false);
    clearPvPTimer();
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    categoriesDiv.style.overflow = "auto";
    User.hideBottomBar();
    playMusicMain();
    
    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:0 auto;padding:20px;";
    
    const header = document.createElement("div");
    header.style.cssText =
        "padding:24px 20px;border-radius:24px;text-align:center;" +
        "background:linear-gradient(135deg,#7c3aed,#a855f7);" +
        "color:white;margin-bottom:16px;" +
        "box-shadow:0 8px 0 #5b21b6;";
    header.innerHTML =
        '<div style="font-size:60px;margin-bottom:8px;">🎯</div>' +
        '<div style="font-size:22px;font-weight:900;">موضوعت رو انتخاب کن</div>' +
        '<div style="font-size:13px;opacity:0.95;margin-top:6px;">حتماً حریف هم انتخاب می‌کنه</div>';
    box.appendChild(header);
    
    const timerBox = document.createElement("div");
    timerBox.id = "pvpTopicTimer";
    timerBox.style.cssText =
        "padding:14px;border-radius:16px;text-align:center;" +
        "background:linear-gradient(135deg,#fef3c7,#fde68a);" +
        "border:3px solid #fbbf24;margin-bottom:16px;" +
        "font-size:18px;font-weight:900;color:#78350f;";
    timerBox.textContent = "⏱ " + toPersianNumber(PVP_TOPIC_TIME);
    box.appendChild(timerBox);
    
    const list = document.createElement("div");
    list.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:10px;";
    
    let selectedTopic = null;
    let selectionSent = false;
    const topicButtons = [];
    
    async function sendTopicSelection(topicId) {
        if (selectionSent) return;
        selectionSent = true;
        try {
            await pvpRequest("/select-topic", {
                method: "POST",
                body: JSON.stringify({
                    matchId: match.id,
                    topicId: topicId
                })
            });
        } catch (err) {
            console.error("Select topic error:", err);
            selectionSent = false;
            setTimeout(() => {
                if (!selectionSent) sendTopicSelection(topicId);
            }, 2000);
        }
    }
    
    TOPICS_LIST.forEach(function (topic) {
        const btn = document.createElement("button");
        btn.textContent = topic.title;
        btn.style.cssText =
            "padding:14px 10px;border-radius:14px;" +
            "background:white;border:3px solid #cbd5e1;" +
            "font-family:inherit;font-size:13px;font-weight:900;" +
            "color:#1e293b;cursor:pointer;" +
            "box-shadow:0 4px 0 #94a3b8;" +
            "transition:all 0.15s;";
        btn.onclick = async function () {
            if (selectedTopic) return;
            selectedTopic = topic.id;
            topicButtons.forEach(b => {
                b.style.opacity = "0.4";
                b.disabled = true;
            });
            btn.style.opacity = "1";
            btn.style.borderColor = "#22c55e";
            btn.style.background = "#d1fae5";
            btn.style.boxShadow = "0 4px 0 #15803d";
            
            timerBox.textContent = "✅ انتخاب شد";
            timerBox.style.background = "linear-gradient(135deg,#d1fae5,#a7f3d0)";
            timerBox.style.borderColor = "#10b981";
            timerBox.style.color = "#047857";
            
            await sendTopicSelection(topic.id);
        };
        topicButtons.push(btn);
        list.appendChild(btn);
    });
    
    box.appendChild(list);
    categoriesDiv.appendChild(box);
    
    let remaining = PVP_TOPIC_TIME;
    const countdownTimer = setInterval(async function () {
        remaining--;
        
        if (!selectedTopic) {
            timerBox.textContent = "⏱ " + toPersianNumber(Math.max(0, remaining));
        }
        
        if (remaining <= 0) {
            clearInterval(countdownTimer);
            
            if (!selectedTopic) {
                const randomTopic = TOPICS_LIST[Math.floor(Math.random() * TOPICS_LIST.length)];
                selectedTopic = randomTopic.id;
                await sendTopicSelection(randomTopic.id);
            }
        }
    }, 1000);
    
    pvpMatchPollTimer = setInterval(async function () {
        try {
            const data = await pvpRequest("/match/" + match.id, { method: "GET" });
            
            if (data.match.hasMySelection && data.match.hasOppSelection) {
                clearInterval(countdownTimer);
                clearPvPTimer();
                
                if (data.match.status === "in_progress" && data.match.questions.length > 0) {
                    startPvPQuiz(data.match);
                }
            }
        } catch (err) {}
    }, 2000);
}

function startPvPQuiz(match) {
    setProfilePageMode(false);
    clearPvPTimer();
    resetCategoriesDiv();
    User.hideBottomBar();
    playMusicQuiz();
    
    pvpCurrentMatch = match;
    pvpCurrentQuestionIndex = 0;
    pvpMyScore = match.player1.isMe ? match.player1.score : match.player2.score;
    pvpOppScore = match.player1.isMe ? match.player2.score : match.player1.score;
    pvpMyFinished = match.player1.isMe ? match.player1.finished : match.player2.finished;
    pvpOppFinished = match.player1.isMe ? match.player2.finished : match.player1.finished;
    pvpCurrentSet = 1;
    pvpStatsUpdated = false;
    
    const totalQuestions = match.questions.length;
    const myTopic = match.player1.isMe ? match.player1.topic : match.player2.topic;
    const oppTopic = match.player1.isMe ? match.player2.topic : match.player1.topic;
    
    pvpMatchPollTimer = setInterval(async function () {
        try {
            const data = await pvpRequest("/match/" + match.id, { method: "GET" });
            
            const oppScore = data.match.player1.isMe ? data.match.player2.score : data.match.player1.score;
            const oppFinished = data.match.player1.isMe ? data.match.player2.finished : data.match.player1.finished;
            
            pvpOppScore = oppScore;
            pvpOppFinished = oppFinished;
            
            const oppScoreEl = document.getElementById("pvpOppScore");
            if (oppScoreEl) oppScoreEl.textContent = toPersianNumber(oppScore);
            
            if (oppFinished) {
                const oppStatusEl = document.getElementById("pvpOppStatus");
                if (oppStatusEl) oppStatusEl.textContent = "✅ تموم کرد";
            }
            
            if (pvpMyFinished && oppFinished) {
                clearPvPTimer();
                const finalData = await pvpRequest("/match/" + match.id, { method: "GET" });
                showPvPResult(finalData.match, finalData.match.winnerPhone);
            }
        } catch (err) {}
    }, 2000);
    
    function showQuestion() {
        if (pvpCurrentQuestionIndex >= totalQuestions) {
            finishPvP();
            return;
        }
        
        const q = match.questions[pvpCurrentQuestionIndex];
        const currentSetNum = pvpCurrentQuestionIndex < PVP_QUESTIONS_PER_SET ? 1 : 2;
        
        if (currentSetNum !== pvpCurrentSet) {
            pvpCurrentSet = currentSetNum;
        }
        
        resetCategoriesDiv();
        categoriesDiv.style.cssText =
            "overflow:hidden;padding-top:14px;padding-bottom:14px;" +
            "display:flex;flex-direction:column;gap:10px;height:100vh;";
        
        const scoreBar = document.createElement("div");
        scoreBar.style.cssText =
            "display:grid;grid-template-columns:1fr auto 1fr;gap:8px;" +
            "align-items:center;padding:8px;background:white;" +
            "border:2px solid #3b82f6;border-radius:14px;flex-shrink:0;";
        
        const meBox = document.createElement("div");
        meBox.style.cssText = "display:flex;align-items:center;gap:8px;";
        const meAvatar = document.createElement("div");
        meAvatar.style.cssText =
            "width:38px;height:38px;border-radius:50%;overflow:hidden;" +
            "border:2px solid #10b981;background:#dbeafe;" +
            "display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;";
        meAvatar.innerHTML = getAvatarHTML(Users.loadCurrent().avatar, 34);
        meBox.appendChild(meAvatar);
        const meInfo = document.createElement("div");
        meInfo.style.cssText = "flex:1;min-width:0;";
        meInfo.innerHTML =
            '<div style="font-size:11px;font-weight:900;color:#047857;">تو</div>' +
            '<div style="font-size:14px;font-weight:900;color:#10b981;">' +
            '<span id="pvpMyScore">' + toPersianNumber(pvpMyScore) + '</span></div>';
        meBox.appendChild(meInfo);
        scoreBar.appendChild(meBox);
        
        const vs = document.createElement("div");
        vs.textContent = "⚔️";
        vs.style.cssText = "font-size:22px;";
        scoreBar.appendChild(vs);
        
        const oppBox = document.createElement("div");
        oppBox.style.cssText = "display:flex;align-items:center;gap:8px;flex-direction:row-reverse;";
        const oppAvatar = document.createElement("div");
        oppAvatar.style.cssText =
            "width:38px;height:38px;border-radius:50%;overflow:hidden;" +
            "border:2px solid #dc2626;background:#fee2e2;" +
            "display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;";
        const oppAvatarData = match.player1.isMe ? match.player2 : match.player1;
        oppAvatar.innerHTML = getAvatarHTML(oppAvatarData.avatar, 34);
        oppBox.appendChild(oppAvatar);
        const oppInfo = document.createElement("div");
        oppInfo.style.cssText = "flex:1;min-width:0;text-align:left;";
        oppInfo.innerHTML =
            '<div style="font-size:11px;font-weight:900;color:#991b1b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
            escapeHtml(oppAvatarData.username) + '</div>' +
            '<div style="font-size:14px;font-weight:900;color:#dc2626;">' +
            '<span id="pvpOppScore">' + toPersianNumber(pvpOppScore) + '</span>' +
            '<span id="pvpOppStatus" style="font-size:10px;margin-right:4px;"></span></div>';
        oppBox.appendChild(oppInfo);
        scoreBar.appendChild(oppBox);
        
        categoriesDiv.appendChild(scoreBar);
        
        const setBadge = document.createElement("div");
        setBadge.style.cssText =
            "padding:8px 14px;background:white;border:2px solid #3b82f6;" +
            "border-radius:12px;text-align:center;flex-shrink:0;" +
            "font-size:12px;font-weight:900;color:#1e40af;";
        
        const myTopicTitle = getTopicTitle(myTopic);
        const oppTopicTitle = getTopicTitle(oppTopic);
        
        if (currentSetNum === 1) {
            setBadge.innerHTML = "🎯 ست ۱ — " + escapeHtml(myTopicTitle) + " (موضوع تو)";
        } else {
            setBadge.innerHTML = "🎯 ست ۲ — " + escapeHtml(oppTopicTitle) + " (موضوع حریف)";
        }
        categoriesDiv.appendChild(setBadge);
        
        const questionCard = document.createElement("div");
        questionCard.style.cssText =
            "background:white;border:3px solid #3b82f6;border-radius:18px;" +
            "padding:16px 18px;flex-shrink:0;min-height:80px;" +
            "display:flex;align-items:center;justify-content:center;";
        const qText = document.createElement("p");
        qText.style.cssText = "font-size:17px;font-weight:900;color:#1e293b;line-height:1.6;margin:0;text-align:center;";
        qText.textContent = cleanQuestionText(q.question);
        questionCard.appendChild(qText);
        categoriesDiv.appendChild(questionCard);
        
        const progress = document.createElement("div");
        progress.style.cssText =
            "text-align:center;font-size:12px;font-weight:900;color:#64748b;" +
            "padding:6px;background:white;border:2px solid #cbd5e1;" +
            "border-radius:10px;flex-shrink:0;";
        progress.textContent = "سوال " + toPersianNumber(pvpCurrentQuestionIndex + 1) + " از " + toPersianNumber(totalQuestions);
        categoriesDiv.appendChild(progress);
        
        const answerButtons = [];
        let answered = false;
        
        q.answers.forEach(function (answerText, i) {
            const button = document.createElement("button");
            button.textContent = answerText;
            button.className = "category";
            button.style.cssText = "min-height:auto;padding:14px 18px;font-size:15px;font-weight:900;flex-shrink:0;";
            button.onclick = async function () {
                if (answered || button.disabled) return;
                answered = true;
                answerButtons.forEach(b => b.disabled = true);
                
                const isCorrect = i === q.correct;
                
                if (isCorrect) {
                    pvpMyScore++;
                    button.classList.add("correct");
                    const levelResult = await User.addXP(XP_PER_CORRECT);
                    await User.addCoins(COINS_PER_CORRECT);
                    if (levelResult && levelResult.leveledUp) showLevelUpToast(levelResult.newLevel);
                } else {
                    button.classList.add("wrong");
                    if (answerButtons[q.correct]) answerButtons[q.correct].classList.add("correct");
                }
                
                const myScoreEl = document.getElementById("pvpMyScore");
                if (myScoreEl) myScoreEl.textContent = toPersianNumber(pvpMyScore);
                
                try {
                    await pvpRequest("/answer", {
                        method: "POST",
                        body: JSON.stringify({
                            matchId: match.id,
                            isCorrect: isCorrect
                        })
                    });
                } catch (err) {}
                
                setTimeout(function () {
                    pvpCurrentQuestionIndex++;
                    if (pvpCurrentQuestionIndex < totalQuestions) {
                        showQuestion();
                    } else {
                        finishPvP();
                    }
                }, 1000);
            };
            answerButtons.push(button);
            categoriesDiv.appendChild(button);
        });
    }
    
    showQuestion();
}

async function finishPvP() {
    clearPvPTimer();
    pvpMyFinished = true;
    
    resetCategoriesDiv();
    categoriesDiv.style.cssText = "overflow:auto;display:block;";
    categoriesDiv.innerHTML =
        '<div style="max-width:520px;margin:60px auto;padding:40px 20px;text-align:center;">' +
        '<div style="font-size:80px;margin-bottom:16px;">✅</div>' +
        '<div style="font-size:22px;font-weight:900;color:#1e293b;margin-bottom:12px;">تو تموم کردی!</div>' +
        '<div style="font-size:16px;font-weight:900;color:#8b5cf6;">امتیاز تو: ' + toPersianNumber(pvpMyScore) + ' / ' + toPersianNumber(pvpCurrentMatch.questions.length) + '</div>' +
        '<div style="margin-top:20px;font-size:14px;font-weight:700;color:#64748b;">⏳ منتظر حریف...</div>' +
        '<div style="margin-top:10px;font-size:12px;color:#94a3b8;">(حریف هنوز بازی می‌کنه)</div>' +
        '</div>';
    
    try {
        const res = await pvpRequest("/finish", {
            method: "POST",
            body: JSON.stringify({
                matchId: pvpCurrentMatch.id,
                finalScore: pvpMyScore
            })
        });
        
        if (!res.waiting && res.result) {
            showPvPResult(pvpCurrentMatch, res.result.winner);
        } else {
            pvpMatchPollTimer = setInterval(async function () {
                try {
                    const data = await pvpRequest("/match/" + pvpCurrentMatch.id, { method: "GET" });
                    
                    if (data.match.status === "finished") {
                        clearPvPTimer();
                        showPvPResult(data.match, data.match.winnerPhone);
                    }
                } catch (err) {}
            }, 2000);
        }
    } catch (err) {
        console.error("Finish error:", err);
        showInfoModal({
            emoji: "⚠️",
            title: "خطا در ثبت نتیجه",
            message: "نتیجه‌ی تو ثبت شد ولی ممکنه آمار کامل نباشه.",
            color: "#f59e0b", shadow: "#b45309",
            onClose: () => {
                showPvPResult(pvpCurrentMatch, null);
            }
        });
    }
}

function showPvPResult(match, winnerPhone) {
    setProfilePageMode(false);
    clearPvPTimer();
    resetCategoriesDiv();
    categoriesDiv.style.cssText = "overflow:auto;display:block;";
    User.hideBottomBar();
    playMusicMain();
    
    const user = Users.loadCurrent();
    const myPhone = user.phone;
    const youWon = winnerPhone === myPhone;
    const tie = !winnerPhone;
    
    const myData = match.player1.isMe ? match.player1 : match.player2;
    const oppData = match.player1.isMe ? match.player2 : match.player1;
    
    let rewardXP = 0, rewardCoins = 0;
    if (youWon) {
        rewardXP = 50; rewardCoins = 30;
    } else if (tie) {
        rewardXP = 20; rewardCoins = 10;
    } else {
        rewardXP = 5; rewardCoins = 2;
    }
    
    if (!pvpStatsUpdated) {
        pvpStatsUpdated = true;
        Users.updateCurrent({
            onlineGames: (user.onlineGames || 0) + 1,
            onlineWins: (user.onlineWins || 0) + (youWon ? 1 : 0),
            onlineBestScore: Math.max(user.onlineBestScore || 0, myData.score)
        });
    }
    
    User.addXP(rewardXP);
    User.addCoins(rewardCoins);
    
    User.updateTopBar();
    
    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:0 auto;padding:20px;";
    
    const card = document.createElement("div");
    card.style.cssText =
        "padding:32px 24px;border-radius:28px;text-align:center;" +
        "background:" + (youWon
            ? "linear-gradient(135deg,#92400e,#fbbf24,#f59e0b)"
            : tie
            ? "linear-gradient(135deg,#1e40af,#3b82f6)"
            : "linear-gradient(135deg,#7f1d1d,#dc2626)") + ";" +
        "color:white;border:4px solid rgba(255,255,255,0.3);" +
        "box-shadow:0 12px 40px rgba(0,0,0,0.3);";
    
    card.innerHTML =
        '<div style="font-size:90px;line-height:1;">' +
        (youWon ? "🏆" : tie ? "🤝" : "😢") + '</div>' +
        '<div style="font-size:28px;font-weight:900;margin-top:10px;">' +
        (youWon ? "بردی!" : tie ? "مساوی شد!" : "باختی!") + '</div>' +
        '<div style="font-size:14px;opacity:0.95;margin-top:6px;font-weight:700;">' +
        (youWon ? "آفرین قهرمان! 🎉" : tie ? "نزدیک بود ببری!" : "دفعه بعد بهتر می‌شی!") + '</div>';
    
    const scoreBox = document.createElement("div");
    scoreBox.style.cssText =
        "display:grid;grid-template-columns:1fr auto 1fr;gap:16px;" +
        "align-items:center;margin:24px 0;padding:20px;" +
        "background:rgba(255,255,255,0.15);border-radius:20px;";
    scoreBox.innerHTML =
        '<div>' +
            '<div style="font-size:14px;font-weight:900;opacity:0.95;margin-bottom:8px;">تو</div>' +
            '<div style="font-size:40px;font-weight:900;">' + toPersianNumber(myData.score) + '</div>' +
        '</div>' +
        '<div style="font-size:24px;">⚔️</div>' +
        '<div>' +
            '<div style="font-size:14px;font-weight:900;opacity:0.95;margin-bottom:8px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
            escapeHtml(oppData.username) + '</div>' +
            '<div style="font-size:40px;font-weight:900;">' + toPersianNumber(oppData.score) + '</div>' +
        '</div>';
    card.appendChild(scoreBox);
    
    const rewardsBox = document.createElement("div");
    rewardsBox.style.cssText =
        "display:flex;justify-content:center;gap:12px;margin-top:16px;flex-wrap:wrap;";
    rewardsBox.innerHTML =
        '<div style="padding:10px 16px;background:rgba(255,255,255,0.2);border-radius:14px;font-size:14px;font-weight:900;">⭐ +' + toPersianNumber(rewardXP) + ' XP</div>' +
        '<div style="padding:10px 16px;background:rgba(255,255,255,0.2);border-radius:14px;font-size:14px;font-weight:900;">🪙 +' + toPersianNumber(rewardCoins) + ' سکه</div>';
    card.appendChild(rewardsBox);
    
    box.appendChild(card);
    
    const againBtn = document.createElement("button");
    againBtn.style.cssText =
        "width:100%;padding:16px;margin-top:16px;border-radius:16px;" +
        "background:linear-gradient(180deg,#22c55e,#16a34a);" +
        "color:white;border:3px solid #4ade80;" +
        "font-family:inherit;font-size:15px;font-weight:900;" +
        "cursor:pointer;box-shadow:0 5px 0 #14532d;";
    againBtn.textContent = "🔄 مسابقه دوباره";
    againBtn.onclick = function () {
        showPvPScreen();
    };
    box.appendChild(againBtn);
    
    const homeBtn = document.createElement("button");
    homeBtn.style.cssText =
        "width:100%;padding:16px;margin-top:10px;border-radius:16px;" +
        "background:linear-gradient(180deg,#94a3b8,#64748b);" +
        "color:white;border:3px solid #cbd5e1;" +
        "font-family:inherit;font-size:15px;font-weight:900;" +
        "cursor:pointer;box-shadow:0 5px 0 #334155;";
    homeBtn.textContent = "🏠 بازگشت به خانه";
    homeBtn.onclick = showHomeScreen;
    box.appendChild(homeBtn);
    
    categoriesDiv.appendChild(box);
}

/* ============================================
   🏆 LEAGUE
   ============================================ */
function showLeagueScreen() {
    setProfilePageMode(false);
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("league");
    playMusicMain();
    
    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    User.updateTopBar();

    // ظرف اصلی
    const box = document.createElement("div");
    box.style.cssText = "max-width: 520px; margin: 0 auto; width: 100%; padding-bottom: 30px; display: flex; flex-direction: column; gap: 16px; padding: 10px 4px; box-sizing: border-box;";

    // ۱. هدر طلایی لیگ
    const header = document.createElement("div");
    header.style.cssText = 
        "background: linear-gradient(180deg, #fbbf24, #f59e0b);" +
        "border: 4px solid #fef3c7; border-radius: 24px;" +
        "padding: 30px 20px; text-align: center; color: #78350f;" +
        "box-shadow: 0 10px 0 #b45309; position: relative; overflow: hidden;";
    
    header.innerHTML = `
        <div style="position: absolute; top: -20px; left: -20px; font-size: 100px; opacity: 0.1; transform: rotate(-20deg);">🏆</div>
        <div style="position: absolute; bottom: -20px; right: -20px; font-size: 100px; opacity: 0.1; transform: rotate(20deg);">👑</div>
        <div style="font-size: 70px; margin-bottom: 10px; filter: drop-shadow(0 8px 0 rgba(0,0,0,0.15));">🏆</div>
        <div style="font-size: 26px; font-weight: 900; text-shadow: 0 2px 0 rgba(255,255,255,0.4);">لیگ هفتگی</div>
        <div style="font-size: 14px; font-weight: 800; margin-top: 6px; background: rgba(255,255,255,0.4); display: inline-block; padding: 4px 12px; border-radius: 12px; border: 2px solid #d97706;">فصل جاری</div>
    `;
    box.appendChild(header);

    // ۲. کارت وضعیت بازیکن
    const rankCard = document.createElement("div");
    rankCard.style.cssText = 
        "background: #ffffff; border: 4px solid #3b82f6; border-radius: 20px;" +
        "padding: 20px; box-shadow: 0 8px 0 #1e40af; display: flex; align-items: center; justify-content: space-between;";
    
    const currentLeague = LEAGUES[user.leagueId || "division3"] || LEAGUES.division3;
    
    rankCard.innerHTML = `
        <div style="display: flex; align-items: center; gap: 16px;">
            <div style="width: 60px; height: 60px; background: ${currentLeague.color}20; border: 3px solid ${currentLeague.color}; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; box-shadow: inset 0 -4px 0 rgba(0,0,0,0.1);">
                ${currentLeague.emoji}
            </div>
            <div>
                <div style="font-size: 13px; font-weight: 900; color: #64748b;">دسته فعلی شما</div>
                <div style="font-size: 18px; font-weight: 900; color: #1e293b;">${currentLeague.name}</div>
            </div>
        </div>
        <div style="text-align: left; border-right: 2px dashed #cbd5e1; padding-right: 16px;">
            <div style="font-size: 12px; font-weight: 900; color: #64748b;">امتیاز هفته</div>
            <div style="font-size: 24px; font-weight: 900; color: #f59e0b; text-shadow: 0 2px 0 #fef3c7;">${toPersianNumber(user.weeklyLeaguePoints || 0)}</div>
        </div>
    `;
    box.appendChild(rankCard);

    // ۳. دکمه ورود به مسابقه (سه‌بعدی)
    const playBtn = document.createElement("button");
    playBtn.style.cssText = 
        "width: 100%; padding: 20px; background: linear-gradient(180deg, #22c55e, #16a34a);" +
        "border: 4px solid #bbf7d0; border-radius: 20px; color: white;" +
        "font-size: 20px; font-weight: 900; font-family: inherit; cursor: pointer;" +
        "box-shadow: 0 8px 0 #14532d; display: flex; align-items: center; justify-content: center; gap: 10px;" +
        "transition: transform 0.1s, box-shadow 0.1s; margin-top: 10px;";
    
    playBtn.innerHTML = `<span style="font-size: 28px;">⚔️</span><span>ورود به مسابقه لیگ</span>`;
    
    // افکت فشرده شدن دکمه
    playBtn.onmousedown = function() { this.style.transform = "translateY(4px)"; this.style.boxShadow = "0 4px 0 #14532d"; };
    playBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #14532d"; };
    playBtn.onmouseleave = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 8px 0 #14532d"; };
    
    playBtn.onclick = function() {
        if (typeof showLeagueMain === "function") {
            showLeagueMain();
        } else {
            showInfoModal({
                emoji: "🏆", title: "لیگ هفتگی",
                message: "سیستم مسابقات لیگ در حال آماده‌سازی است.\nبه‌زودی می‌توانید با حریفان خود رقابت کنید!",
                color: "#f59e0b", shadow: "#b45309",
                buttonText: "باشه"
            });
        }
    };
    box.appendChild(playBtn);

    // ۴. کادر قوانین لیگ
    const rulesCard = document.createElement("div");
    rulesCard.style.cssText = 
        "background: #f8fafc; border: 3px dashed #cbd5e1; border-radius: 20px;" +
        "padding: 20px; margin-top: 10px; box-shadow: 0 5px 0 #e2e8f0;";
    
    rulesCard.innerHTML = `
        <div style="font-size: 16px; font-weight: 900; color: #334155; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
            <span>📜</span> قوانین لیگ
        </div>
        <ul style="margin: 0; padding-right: 20px; color: #475569; font-size: 13px; font-weight: 800; line-height: 2.2;">
    <li>مسابقات به صورت <b>هفتگی</b> برگزار می‌شود.</li>
    <li>با انجام بازی‌های آفلاین، به ازای هر پاسخ درست <b>۱ امتیاز لیگ</b> می‌گیرید.</li>
    <li>هر بازی لیگ <b>۱ قلب</b> مصرف می‌کند (مگر اینکه اشتراک فعال داشته باشید).</li>
    <li>نفرات اول هر گروه به لیگ بالاتر صعود می‌کنند.</li>
</ul>
    `;
    box.appendChild(rulesCard);

    categoriesDiv.appendChild(box);
}


function showLeagueMessage(title, text, buttonText, action) {
    resetCategoriesDiv();
    const box = document.createElement("div");
    box.style.cssText =
        "max-width:500px;margin:auto;padding:28px;" +
        "background:linear-gradient(135deg,#1e40af,#06b6d4);" +
        "border:4px solid #fbbf24;border-radius:26px;color:white;" +
        "text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.3);";
    box.innerHTML =
        '<div style="font-size:28px;font-weight:900">' + title + '</div>' +
        '<div style="margin:16px 0;line-height:2;font-weight:700">' + text + '</div>';
    
    const btn = document.createElement("button");
    btn.className = "category next";
    btn.textContent = buttonText;
    btn.onclick = action;
    box.appendChild(btn);
    categoriesDiv.appendChild(box);
}

/* ============================================
   خطا
   ============================================ */

function showError(message) {
    setProfilePageMode(false);
    resetCategoriesDiv();
    const error = document.createElement("h3");
    error.textContent = message;
    error.style.cssText = "text-align:center;margin-top:40px;";
    categoriesDiv.appendChild(error);
    const back = document.createElement("button");
    back.textContent = "بازگشت";
    back.className = "category";
    back.style.marginTop = "16px";
    back.onclick = showGameModeScreen;
    categoriesDiv.appendChild(back);
}

/* ============================================
   🚪 خروج از اپ
   ============================================ */

function performAppExit() {
    isExitingApp = true;
    try { if (typeof Music !== "undefined" && Music.stop) Music.stop(); } catch (e) {}
    try { User.hideTopBar(); User.hideBottomBar(); } catch (e) {}
    
    function tryNativeExit() {
        try {
            if (typeof window.Capacitor !== "undefined" &&
                window.Capacitor.Plugins && window.Capacitor.Plugins.App &&
                typeof window.Capacitor.Plugins.App.exitApp === "function") {
                window.Capacitor.Plugins.App.exitApp();
                return true;
            }
        } catch (e) {}
        try { if (typeof window.close === "function") window.close(); } catch (e) {}
        return false;
    }
    
    function showClosedScreen() {
        isExitingApp = false;
        document.body.innerHTML =
            '<div style="min-height:100vh;display:flex;align-items:center;justify-content:center;' +
            'background:linear-gradient(180deg,#0f172a,#1e3a8a);padding:24px;font-family:Tahoma;direction:rtl;">' +
            '<div style="max-width:360px;background:#fff;border-radius:24px;padding:28px;text-align:center;">' +
            '<div style="font-size:56px;">👋</div>' +
            '<div style="font-size:22px;font-weight:900;margin:10px 0;">خداحافظ</div>' +
            '<div style="font-size:14px;color:#64748b;line-height:1.9;">برنامه بسته شد.</div>' +
            '</div></div>';
    }
    
    tryNativeExit();
    setTimeout(showClosedScreen, 250);
}

function setupBackButtonGuard() {
    try { history.pushState({ guard: true }, "", location.href); } catch (e) {}
    
    window.addEventListener("popstate", function () {
        if (isExitingApp) return;
        try { history.pushState({ guard: true }, "", location.href); } catch (e) {}
        
        const quizExitBtn = document.querySelector(".exit-btn");
        if (quizExitBtn) { quizExitBtn.click(); return; }
        
        if (document.getElementById("appExitModal")) return;
        
        const user = Users.loadCurrent();
        if (!user) return;
        
        showExitAppModal(function (shouldExit) {});
    });
}

/* ============================================
   راه‌اندازی
   ============================================ */

function init() {
    if (!document.getElementById("appGlobalLoader")) {
    const loader = document.createElement("div");
    loader.id = "appGlobalLoader";
    loader.style.cssText = "position:fixed;inset:0;z-index:999999;background:linear-gradient(180deg, #0f172a, #1e3a8a);display:flex;flex-direction:column;align-items:center;justify-content:center;color:white;font-family:inherit;direction:rtl;";
    loader.innerHTML = `
        <div style="font-size: 80px; animation: pulse 1.5s infinite; margin-bottom: 20px;">🧠</div>
        <div style="font-size: 24px; font-weight: 900; text-shadow: 0 2px 10px rgba(0,0,0,0.5);">دانشمند</div>
        <div style="font-size: 14px; font-weight: 700; margin-top: 10px; color: #93c5fd;">در حال بارگذاری اطلاعات...</div>
        <div style="width: 50px; height: 50px; border: 4px solid rgba(255,255,255,0.3); border-top-color: #3b82f6; border-radius: 50%; animation: spin 1s linear infinite; margin-top: 20px;"></div>
    `;
    document.body.appendChild(loader);
}
    setupMusicOnClick();
    try { if (typeof Music !== "undefined" && Music.init) Music.init(); } catch (e) {}
    setupBackButtonGuard();

    Users.repairUsernameIfMissing();
    try { Subscription.cleanup(); } catch (e) {}

    (async function syncFromServer() {
    const user = Users.loadCurrent();
    if (user) {
        try {
            const fetchPromise = supabaseFetch("user/get", { method: "GET" });
            const timeoutPromise = new Promise((_, reject) => 
                setTimeout(() => reject(new Error("Timeout")), 3000)
            );
            
            const data = await Promise.race([fetchPromise, timeoutPromise]);
            
            if (data && data.ok && data.user) {
                const merged = Users._mergeWithLocal(data.user);
                Users.saveCurrent(merged);
            }
        } catch (e) {
            console.warn("آفلاین یا سرور کند است — از داده محلی استفاده می‌شود");
        }
    }
    const loaderToRemove = document.getElementById("appGlobalLoader");
if (loaderToRemove) loaderToRemove.remove();
    
    const currentUser = Users.loadCurrent();
    if (currentUser) {
        const avatarIsValid = isValidAvatar(currentUser.avatar, currentUser);
        if (!currentUser.username || currentUser.username.trim().length === 0) {
            showSetUsernameModal(function () {
                if (!avatarIsValid) showAvatarScreen();
                else showHomeScreen();
            }, false);
            return;
        }
        if (!avatarIsValid) {
            Users.updateCurrent({ avatar: AVATARS[0] });
            showAvatarScreen();
        } else {
            showHomeScreen();
        }
    } else {
        showLoginScreen();
    }
})();

}
/* ============================================
   🏆 صفحه اصلی لیگ (طراحی جدید)
   ============================================ */
/* ============================================
   🏆 توابع API لیگ (فرانت‌اند)
   ============================================ */

async function sendGameScoreToLeague(score) {
    try {
        const user = Users.loadCurrent();
        if (!user || !user.leagueJoined) return { ok: false, skipped: true };
        const token = Auth.getToken();
        if (!token) return { ok: false, error: "No token" };
        const response = await fetch(API_BASE + "/league/add-points", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ points: score })
        });
        const data = await response.json();
        if (data.ok && data.weeklyPoints !== undefined) {
            await Users.updateCurrent({ weeklyLeaguePoints: data.weeklyPoints });
        }
        return data;
    } catch (err) {
        console.error("sendGameScoreToLeague error:", err);
        return { ok: false, error: err.message };
    }
}

async function fetchLeagueState() {
    try {
        const token = Auth.getToken();
        if (!token) return null;
        const response = await fetch(API_BASE + "/league/state", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            }
        });
        const data = await response.json();
        return data.ok ? data.state : null;
    } catch (err) {
        console.error("fetchLeagueState error:", err);
        return null;
    }
}

async function joinLeague() {
    try {
        const token = Auth.getToken();
        if (!token) return { ok: false, error: "لطفاً دوباره وارد شوید" };
        const response = await fetch(API_BASE + "/league/join", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            }
        });
        const data = await response.json();
        if (data.ok) {
            await Users.updateCurrent({
                leagueId: "division3",
                leagueJoined: true,
                weeklyLeaguePoints: 0
            });
        }
        return data;
    } catch (err) {
        console.error("joinLeague error:", err);
        return { ok: false, error: "خطای اتصال به سرور" };
    }
}   
async function showLeagueMain() {
    setProfilePageMode(false);
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    User.showBottomBar();
    setActiveTab("league");
    playMusicMain();

    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    User.updateTopBar();

    const box = document.createElement("div");
    box.style.cssText = "max-width: 520px; margin: 0 auto; padding: 10px 4px 30px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box;";

    const loadingEl = document.createElement("div");
    loadingEl.style.cssText = "text-align: center; padding: 80px 20px; color: #64748b; font-weight: 900; font-size: 16px;";
    loadingEl.innerHTML = '<div style="font-size: 60px; margin-bottom: 16px; animation: pulse 1.5s infinite;">⏳</div>در حال بارگذاری لیگ...';
    box.appendChild(loadingEl);
    categoriesDiv.appendChild(box);

    const state = await fetchLeagueState();
    box.innerHTML = "";

    if (!state) {
        const errEl = document.createElement("div");
        errEl.style.cssText = "text-align: center; padding: 40px 20px; color: #dc2626; font-weight: 900; background: #fee2e2; border-radius: 20px; border: 3px solid #f87171;";
        errEl.innerHTML = '<div style="font-size: 50px; margin-bottom: 12px;">❌</div>خطا در بارگذاری لیگ<br><span style="font-size: 12px; opacity: 0.8;">لطفاً اینترنت خود را بررسی کنید</span>';
        box.appendChild(errEl);

        const retryBtn = document.createElement("button");
        retryBtn.textContent = "🔄 تلاش دوباره";
        retryBtn.style.cssText = "width: 100%; padding: 16px; margin-top: 16px; background: linear-gradient(180deg, #3b82f6, #1e40af); color: white; border: 3px solid #93c5fd; border-radius: 16px; font-family: inherit; font-size: 15px; font-weight: 900; cursor: pointer; box-shadow: 0 5px 0 #1e3a8a;";
        retryBtn.onclick = showLeagueMain;
        box.appendChild(retryBtn);
        return;
    }

    const currentLeague = LEAGUES[state.leagueId || "division3"] || LEAGUES.division3;

    const headerCard = document.createElement("div");
    headerCard.style.cssText =
        "background: linear-gradient(180deg, " + currentLeague.color + ", " + currentLeague.color + "cc);" +
        "border: 4px solid rgba(255,255,255,0.5); border-radius: 28px;" +
        "padding: 30px 20px; text-align: center; color: white;" +
        "box-shadow: 0 10px 0 rgba(0,0,0,0.25); position: relative; overflow: hidden;";

    headerCard.innerHTML =
        '<div style="position: absolute; top: -20px; left: -20px; font-size: 100px; opacity: 0.15; transform: rotate(-20deg);">' + currentLeague.emoji + '</div>' +
        '<div style="position: absolute; bottom: -20px; right: -20px; font-size: 100px; opacity: 0.15; transform: rotate(20deg);">🏆</div>' +
        '<div style="font-size: 70px; margin-bottom: 10px; position: relative; filter: drop-shadow(0 6px 0 rgba(0,0,0,0.2));">' + currentLeague.emoji + '</div>' +
        '<div style="font-size: 24px; font-weight: 900; text-shadow: 0 2px 0 rgba(0,0,0,0.3); position: relative;">' + currentLeague.name + '</div>' +
        '<div style="font-size: 14px; font-weight: 800; margin-top: 8px; background: rgba(0,0,0,0.25); display: inline-block; padding: 6px 16px; border-radius: 14px; position: relative;">' +
        toPersianNumber(state.playerCount || 0) + ' بازیکن در حال رقابت</div>';
    box.appendChild(headerCard);

    if (!state.joined) {
        const joinCard = document.createElement("div");
        joinCard.style.cssText =
            "background: linear-gradient(180deg, #fef3c7, #fde68a);" +
            "border: 4px solid #f59e0b; border-radius: 22px; padding: 20px;" +
            "text-align: center; box-shadow: 0 8px 0 #b45309;";
        joinCard.innerHTML =
            '<div style="font-size: 50px; margin-bottom: 10px;">🎯</div>' +
            '<div style="font-size: 18px; font-weight: 900; color: #78350f; margin-bottom: 8px;">هنوز عضو لیگ نشدی!</div>' +
            '<div style="font-size: 13px; font-weight: 700; color: #92400e; line-height: 1.9;">' +
            'با هر پاسخ درست در بازی‌های آفلاین، ۱ امتیاز لیگ می‌گیری<br>' +
            'و با دیگران رقابت می‌کنی!</div>';
        box.appendChild(joinCard);

        const joinBtn = document.createElement("button");
        joinBtn.innerHTML = "🚀 عضویت رایگان در لیگ دسته ۳";
        joinBtn.style.cssText =
            "width: 100%; padding: 18px; background: linear-gradient(180deg, #22c55e, #16a34a);" +
            "border: 4px solid #86efac; border-radius: 20px; color: white;" +
            "font-size: 16px; font-weight: 900; font-family: inherit; cursor: pointer;" +
            "box-shadow: 0 8px 0 #14532d; margin-top: 4px;";
        joinBtn.onclick = async function() {
            joinBtn.disabled = true;
            joinBtn.textContent = "⏳ در حال عضویت...";
            const result = await joinLeague();
            if (result.ok) {
                showInfoModal({
                    emoji: "🎉", title: "خوش اومدی!",
                    message: "با موفقیت در لیگ دسته ۳ عضو شدی!\nحالا با انجام بازی‌های آفلاین امتیاز جمع کن.",
                    color: "#22c55e", shadow: "#14532d",
                    onClose: showLeagueMain
                });
            } else {
                showInfoModal({
                    emoji: "⚠️", title: "خطا",
                    message: result.error || "خطا در عضویت",
                    color: "#dc2626", shadow: "#7f1d1d"
                });
                joinBtn.disabled = false;
                joinBtn.innerHTML = "🚀 عضویت رایگان در لیگ دسته ۳";
            }
        };
        box.appendChild(joinBtn);
    } else {
        const myRankCard = document.createElement("div");
        myRankCard.style.cssText =
            "background: linear-gradient(180deg, #ffffff, #f0f9ff);" +
            "border: 4px solid #3b82f6; border-radius: 22px;" +
            "padding: 18px 20px; box-shadow: 0 8px 0 #1e40af;" +
            "display: flex; align-items: center; justify-content: space-between;";
        myRankCard.innerHTML =
            '<div style="display: flex; align-items: center; gap: 14px;">' +
                '<div style="width: 56px; height: 56px; background: linear-gradient(135deg, #dbeafe, #bfdbfe); border: 3px solid #3b82f6; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 900; color: #1e40af;">' +
                    (state.rank ? toPersianNumber(state.rank) : "?") +
                '</div>' +
                '<div>' +
                    '<div style="font-size: 12px; font-weight: 900; color: #64748b;">رتبه شما</div>' +
                    '<div style="font-size: 15px; font-weight: 900; color: #1e293b; max-width: 150px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">' + escapeHtml(getDisplayName(user)) + '</div>' +
                '</div>' +
            '</div>' +
            '<div style="text-align: left; border-right: 2px dashed #cbd5e1; padding-right: 14px;">' +
                '<div style="font-size: 11px; font-weight: 900; color: #64748b;">امتیاز هفته</div>' +
                '<div style="font-size: 26px; font-weight: 900; color: #f59e0b; text-shadow: 0 2px 0 #fef3c7;">' + toPersianNumber(state.weeklyPoints || 0) + '</div>' +
            '</div>';
        box.appendChild(myRankCard);
    }

    const playBtn = document.createElement("button");
    playBtn.innerHTML = "🎮 برو به بازی آفلاین و امتیاز بگیر";
    playBtn.style.cssText =
        "width: 100%; padding: 20px; background: linear-gradient(180deg, #8b5cf6, #7c3aed);" +
        "border: 4px solid #c4b5fd; border-radius: 20px; color: white;" +
        "font-size: 16px; font-weight: 900; font-family: inherit; cursor: pointer;" +
        "box-shadow: 0 8px 0 #4c1d95; display: flex; align-items: center; justify-content: center; gap: 8px;";
    playBtn.onclick = function() { showGameModeScreen(); };
    box.appendChild(playBtn);

    const leaderboardTitle = document.createElement("div");
    leaderboardTitle.innerHTML = "🏆 جدول رتبه‌بندی";
    leaderboardTitle.style.cssText = "font-size: 18px; font-weight: 900; color: #1e40af; text-align: center; margin-top: 8px;";
    box.appendChild(leaderboardTitle);

    const leaderboardCard = document.createElement("div");
    leaderboardCard.style.cssText =
        "background: #ffffff; border: 4px solid #f59e0b; border-radius: 24px;" +
        "padding: 12px; box-shadow: 0 8px 0 #b45309; display: flex; flex-direction: column; gap: 8px;";

    if (!state.players || state.players.length === 0) {
        const emptyRow = document.createElement("div");
        emptyRow.style.cssText = "text-align: center; font-size: 13px; font-weight: 800; color: #94a3b8; padding: 40px 10px; line-height: 1.9;";
        emptyRow.innerHTML = '😴 هنوز هیچ‌کس امتیازی نگرفته<br><span style="font-size: 11px;">اولین نفر باش!</span>';
        leaderboardCard.appendChild(emptyRow);
    } else {
        state.players.forEach(function(player, idx) {
            const rank = idx + 1;
            const isMe = player.phone === user.phone;
            let medalBg = "#f1f5f9", medalColor = "#cbd5e1", rankEmoji = null;
            if (rank === 1) { medalBg = "#fef3c7"; medalColor = "#fbbf24"; rankEmoji = "🥇"; }
            else if (rank === 2) { medalBg = "#f1f5f9"; medalColor = "#94a3b8"; rankEmoji = "🥈"; }
            else if (rank === 3) { medalBg = "#fed7aa"; medalColor = "#d97706"; rankEmoji = "🥉"; }

            const row = document.createElement("div");
            row.style.cssText =
                "display: flex; align-items: center; justify-content: space-between; gap: 10px;" +
                "background: " + (isMe ? "linear-gradient(90deg, #dbeafe, #eff6ff)" : "#f8fafc") + ";" +
                "border: 2px solid " + (isMe ? "#3b82f6" : "#e2e8f0") + ";" +
                "border-radius: 14px; padding: 10px 12px;" +
                (isMe ? "box-shadow: 0 3px 0 #1e40af;" : "");

            const rightPart = document.createElement("div");
            rightPart.style.cssText = "display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0;";

            const rankBadge = document.createElement("div");
            rankBadge.style.cssText =
                "width: 36px; height: 36px; min-width: 36px; border-radius: 50%;" +
                "background: " + medalBg + "; border: 2px solid " + medalColor + ";" +
                "display: flex; align-items: center; justify-content: center;" +
                "font-size: " + (rankEmoji ? "18px" : "13px") + "; font-weight: 900; color: #78350f;";
            rankBadge.textContent = rankEmoji || toPersianNumber(rank);
            rightPart.appendChild(rankBadge);

            const avatarEl = document.createElement("div");
            avatarEl.style.cssText =
                "width: 36px; height: 36px; min-width: 36px; border-radius: 50%; overflow: hidden;" +
                "background: #e2e8f0; display: flex; align-items: center; justify-content: center; font-size: 20px;";
            avatarEl.innerHTML = getAvatarHTML(player.avatar, 32);
            rightPart.appendChild(avatarEl);

            const nameEl = document.createElement("div");
            nameEl.textContent = player.username || "کاربر ناشناس";
            nameEl.style.cssText =
                "font-size: 13px; font-weight: 900; color: " + (isMe ? "#1e40af" : "#1e293b") + ";" +
                "overflow: hidden; text-overflow: ellipsis; white-space: nowrap;";
            rightPart.appendChild(nameEl);
            row.appendChild(rightPart);

            const scoreEl = document.createElement("div");
            scoreEl.textContent = toPersianNumber(player.weekly_league_points || 0);
            scoreEl.style.cssText =
                "background: " + (isMe ? "#3b82f6" : "#fef3c7") + "; color: " + (isMe ? "white" : "#d97706") + ";" +
                "padding: 5px 12px; border-radius: 10px;" +
                "font-size: 14px; font-weight: 900;" +
                "border: 2px solid " + (isMe ? "#1e40af" : "#fcd34d") + "; min-width: 40px; text-align: center;";
            row.appendChild(scoreEl);
            leaderboardCard.appendChild(row);
        });
    }

    box.appendChild(leaderboardCard);

    const backBtn = document.createElement("button");
    backBtn.innerHTML = "← بازگشت";
    backBtn.style.cssText =
        "width: 100%; padding: 14px; background: linear-gradient(180deg, #94a3b8, #64748b);" +
        "border: 3px solid #cbd5e1; border-radius: 18px; color: white;" +
        "font-size: 14px; font-weight: 900; font-family: inherit; cursor: pointer;" +
        "box-shadow: 0 5px 0 #334155; margin-top: 8px;";
    backBtn.onclick = showLeagueScreen;
    box.appendChild(backBtn);
}
/* ============================================
   🛒 صفحه فروشگاه (طراحی جدید)
   ============================================ */
function showShopScreen() {
    setProfilePageMode(false);
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    categoriesDiv.style.overflow = "auto";
    User.showBottomBar();
    setActiveTab("shop");
    playMusicMain();

    const user = Users.loadCurrent();
    if (!user) { showLoginScreen(); return; }
    User.updateTopBar();

    // ظرف اصلی صفحه
    const box = document.createElement("div");
    box.style.cssText = "max-width: 520px; margin: 0 auto; padding: 10px 4px 30px; display: flex; flex-direction: column; gap: 16px; box-sizing: border-box;";

    // ۱. هدر صفحه
    const header = document.createElement("div");
    header.style.cssText = "text-align: center; margin-bottom: 10px;";
    header.innerHTML = `
        <div style="font-size: 32px; font-weight: 900; color: #d97706; text-shadow: 0 2px 0 #fef3c7; display: flex; align-items: center; justify-content: center; gap: 10px;">
            <span style="font-size: 40px;">🛒</span> فروشگاه
        </div>
        <div style="font-size: 14px; font-weight: 800; color: #b45309; margin-top: 5px;">موجودی شما: ${toPersianNumber(user.coins || 0)} سکه</div>
    `;
    box.appendChild(header);

    // بخش اول: بسته‌های سکه
    const coinsTitle = document.createElement("div");
    coinsTitle.style.cssText = "font-size: 16px; font-weight: 900; color: #1e3a8a; margin-bottom: -5px;";
    coinsTitle.innerHTML = "💳 بسته‌های سکه (پرداخت با تومان)";
    box.appendChild(coinsTitle);

    const grid = document.createElement("div");
    grid.style.cssText = "display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 20px;";

    const packages = [
        { sku: "coins_500", coins: "۵۰۰", price: "۳۹,۰۰۰", title: "بسته کوچک", icon: "🏦", badge: "", badgeColor: "" },
        { sku: "coins_1000", coins: "۱۰۰۰", price: "۶۹,۰۰۰", title: "بسته متوسط", icon: "💰", badge: "۱۰٪ ارزون‌تر", badgeColor: "#dc2626" },
        { sku: "coins_3000", coins: "۳۰۰۰", price: "۱۵۹,۰۰۰", title: "بسته بزرگ", icon: "💎", badge: "⭐ پرفروش‌ترین", badgeColor: "#d97706" },
        { sku: "coins_5000", coins: "۵۰۰۰", price: "۲۴۹,۰۰۰", title: "بسته ویژه", icon: "👑", badge: "🔥 بهترین ارزش", badgeColor: "#dc2626" }
    ];

    packages.forEach(pkg => {
        const card = document.createElement("div");
        card.style.cssText = 
            "position: relative; background: linear-gradient(180deg, #fffbeb, #fef3c7);" +
            "border: 3px solid #f59e0b; border-radius: 20px; padding: 20px 10px;" +
            "box-shadow: 0 8px 0 #b45309; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 10px; overflow: hidden;";
        
        if (pkg.badge) {
            const badge = document.createElement("div");
            badge.textContent = pkg.badge;
            badge.style.cssText = 
                "position: absolute; top: 0; left: 0; background: " + pkg.badgeColor + "; color: white;" +
                "font-size: 10px; font-weight: 900; padding: 4px 12px; border-bottom-right-radius: 12px;";
            card.appendChild(badge);
        }

        const icon = document.createElement("div");
        icon.textContent = pkg.icon;
        icon.style.cssText = "font-size: 50px; filter: drop-shadow(0 6px 0 rgba(0,0,0,0.15)); margin-top: 10px;";
        card.appendChild(icon);

        const coinsText = document.createElement("div");
        coinsText.textContent = pkg.coins + " سکه";
        coinsText.style.cssText = "font-size: 18px; font-weight: 900; color: #78350f;";
        card.appendChild(coinsText);

        const title = document.createElement("div");
        title.textContent = pkg.title;
        title.style.cssText = "font-size: 12px; font-weight: 800; color: #b45309;";
        card.appendChild(title);

        const buyBtn = document.createElement("button");
        buyBtn.textContent = pkg.price + " تومان";
        buyBtn.style.cssText = 
            "width: 100%; padding: 10px; background: linear-gradient(180deg, #22c55e, #16a34a);" +
            "border: 2px solid #86efac; border-radius: 14px; color: white;" +
            "font-family: inherit; font-size: 13px; font-weight: 900; cursor: pointer;" +
            "box-shadow: 0 5px 0 #14532d; transition: transform 0.1s, box-shadow 0.1s; margin-top: 5px;";
        
        buyBtn.onmousedown = function() { this.style.transform = "translateY(3px)"; this.style.boxShadow = "0 2px 0 #14532d"; };
        buyBtn.onmouseup = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 5px 0 #14532d"; };
        buyBtn.onmouseleave = function() { this.style.transform = "translateY(0)"; this.style.boxShadow = "0 5px 0 #14532d"; };

        buyBtn.onclick = function() {
            if (window.AndroidBazaar && typeof window.AndroidBazaar.startPurchase === "function") {
    window.AndroidBazaar.startPurchase(pkg.sku);
} else {
    showInfoModal({
        emoji: "⚠️", title: "خطا",
        message: "پلاگین پرداخت بازار یافت نشد. لطفاً از طریق بازار نصب کنید.",
        color: "#dc2626", shadow: "#7f1d1d"
    });
}
        };
        
        card.appendChild(buyBtn);
        grid.appendChild(card);
    });
    box.appendChild(grid);

    // بخش دوم: آیتم‌های کمکی
    const itemsTitle = document.createElement("div");
    itemsTitle.style.cssText = "font-size: 16px; font-weight: 900; color: #1e3a8a; margin-bottom: -5px;";
    itemsTitle.innerHTML = "🛠️ آیتم‌های کمکی (خرید با سکه)";
    box.appendChild(itemsTitle);

    const itemsGrid = document.createElement("div");
    itemsGrid.style.cssText = "display: grid; grid-template-columns: 1fr 1fr; gap: 14px;";

    const helperItems = [
        { id: "removeTwo", title: "حذف دو گزینه", price: 50, icon: "⏭", color: "#8b5cf6", shadow: "#5b21b6" },
        { id: "extraTime", title: "+۱۰ ثانیه زمان", price: 30, icon: "⏰", color: "#f59e0b", shadow: "#b45309" }
    ];

    helperItems.forEach(item => {
        const card = document.createElement("div");
        card.style.cssText = 
            "background: white; border: 3px solid " + item.color + ";" +
            "border-radius: 20px; padding: 15px 10px; box-shadow: 0 6px 0 " + item.shadow + ";" +
            "display: flex; flex-direction: column; align-items: center; gap: 8px;";
        
        const icon = document.createElement("div");
        icon.textContent = item.icon;
        icon.style.cssText = "font-size: 40px;";
        card.appendChild(icon);

        const title = document.createElement("div");
        title.textContent = item.title;
        title.style.cssText = "font-size: 14px; font-weight: 900; color: #1e293b; text-align: center;";
        card.appendChild(title);

        const price = document.createElement("div");
        price.textContent = toPersianNumber(item.price) + " سکه";
        price.style.cssText = "font-size: 13px; font-weight: 900; color: #d97706;";
        card.appendChild(price);

        const buyBtn = document.createElement("button");
        buyBtn.textContent = "🛒 خرید";
        buyBtn.style.cssText = 
            "width: 100%; padding: 10px; background: linear-gradient(180deg, " + item.color + ", " + item.shadow + ");" +
            "border: 2px solid rgba(255,255,255,0.5); border-radius: 14px; color: white;" +
            "font-family: inherit; font-size: 13px; font-weight: 900; cursor: pointer;" +
            "box-shadow: 0 5px 0 rgba(0,0,0,0.2); transition: transform 0.1s; margin-top: 5px;";
        
        buyBtn.onmousedown = function() { this.style.transform = "translateY(3px)"; };
        buyBtn.onmouseup = function() { this.style.transform = "translateY(0)"; };
        buyBtn.onmouseleave = function() { this.style.transform = "translateY(0)"; };

        buyBtn.onclick = async function() {
            const currentUser = Users.loadCurrent();
            if (!currentUser) return;
            
            if ((currentUser.coins || 0) < item.price) {
                showInfoModal({
                    emoji: "💰", title: "سکه کافی نداری!",
                    message: "برای خرید " + item.title + " به " + toPersianNumber(item.price) + " سکه نیاز داری.",
                    color: "#dc2626", shadow: "#7f1d1d"
                });
                return;
            }

            const ok = await Shop.addCoins(-item.price, "buy_item_" + item.id);
            if (!ok) return;

            await Shop.addItem(item.id, 1);

            showInfoModal({
                emoji: item.icon, title: "خرید موفق!",
                message: item.title + " با موفقیت خریداری شد.\nحالا می‌تونی ازش توی مسابقات استفاده کنی.",
                color: item.color, shadow: item.shadow,
                onClose: showShopScreen
            });
        };
        
        card.appendChild(buyBtn);
        itemsGrid.appendChild(card);
    });
    box.appendChild(itemsGrid);

    // کادر راهنما
    const infoBox = document.createElement("div");
    infoBox.style.cssText = 
        "background: #fffbeb; border: 3px dashed #f59e0b; border-radius: 20px;" +
        "padding: 16px; margin-top: 10px; text-align: center; box-shadow: 0 5px 0 #fde68a;";
    infoBox.innerHTML = `
        <div style="font-size: 14px; font-weight: 900; color: #b45309; margin-bottom: 10px;">💡 راهنما</div>
        <div style="font-size: 13px; font-weight: 800; color: #78350f; line-height: 2;">
            بسته‌های سکه را با <b>پول واقعی (تومان)</b> می‌خرید.<br>
            آیتم‌های کمکی را با <b>سکه‌های داخل بازی</b> می‌خرید.
        </div>
    `;
    box.appendChild(infoBox);

    categoriesDiv.appendChild(box);
}
// ==========================================
// ۱. کدهای پرداخت کافه‌بازار (در فضای اصلی)
// ==========================================

const bazaarProcessingTokens = new Set();

async function processBazaarPurchase(token, sku) {
    if (!token || !sku || bazaarProcessingTokens.has(token)) return;

    bazaarProcessingTokens.add(token);

    try {
        const coinAmounts = {
            coins_500: 500,
            coins_1000: 1000,
            coins_3000: 3000,
            coins_5000: 5000
        };

        const coinAmount = coinAmounts[sku];

        if (!coinAmount) {
            throw new Error("شناسه بسته سکه نامعتبر است");
        }

        if (
            typeof Users === "undefined" ||
            typeof Shop === "undefined" ||
            !window.AndroidBazaar ||
            typeof window.AndroidBazaar.confirmCoinsGranted !== "function"
        ) {
            throw new Error("سامانه پرداخت آماده نیست");
        }

        const user = Users.loadCurrent();

        if (!user) {
            throw new Error("ابتدا وارد حساب کاربری شوید");
        }

        const transactions = Array.isArray(user.transactions)
            ? user.transactions
            : [];

        const existing = transactions.find(
            tx => tx && tx.bazaarToken === token
        );

        if (existing && existing.status === "completed") {
            window.AndroidBazaar.confirmCoinsGranted(token);
            return;
        }

        if (!existing) {
            const pendingTx = {
                id: "bzr_" + token,
                type: "bazaar_coin_purchase",
                amount: coinAmount,
                item: sku,
                bazaarToken: token,
                status: "pending",
                timestamp: Date.now()
            };

            const saved = await Users.updateCurrent({
                transactions: [...transactions, pendingTx]
            });

            if (!saved) {
                throw new Error("ثبت تراکنش خرید ناموفق بود");
            }
        }

        const added = await Shop.addCoins(
            coinAmount,
            "purchase_" + token,
            token
        );

        if (!added) {
            throw new Error("افزودن سکه ناموفق بود");
        }

        const latest = Users.loadCurrent();

        if (!latest) {
            throw new Error("خواندن حساب پس از ثبت سکه ناموفق بود");
        }

        const latestTxs = Array.isArray(latest.transactions)
            ? latest.transactions
            : [];

        const completedTxs = latestTxs.map(tx =>
            tx && tx.bazaarToken === token
                ? { ...tx, status: "completed", completedAt: Date.now() }
                : tx
        );

        const savedCompleted = await Users.updateCurrent({
            transactions: completedTxs
        });

        if (!savedCompleted) {
            throw new Error("ثبت نهایی خرید ناموفق بود");
        }

        window.AndroidBazaar.confirmCoinsGranted(token);

        if (typeof showInfoModal === "function") {
            showInfoModal({
                emoji: "💰",
                title: "خرید موفق!",
                message: coinAmount + " سکه به حسابت اضافه شد.",
                color: "#16a34a",
                shadow: "#14532d",
                onClose: showShopScreen
            });
        }
    } catch (error) {
        console.error("پردازش خرید بازار ناموفق بود:", error);

        if (typeof showInfoModal === "function") {
            showInfoModal({
                emoji: "⚠️",
                title: "بازیابی خرید کامل نشد",
                message: "خریدت را دوباره انجام نده. اتصال و حساب کاربری را بررسی کن و گزارش خطا را بفرست.",
                color: "#dc2626",
                shadow: "#7f1d1d"
            });
        }
    } finally {
        bazaarProcessingTokens.delete(token);
    }
}

window.onBazaarPurchaseSuccess = function(token, sku) {
    processBazaarPurchase(token, sku);
};

window.onBazaarRecoveryPurchase = function(token, sku) {
    processBazaarPurchase(token, sku);
};

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 0); });
} else {
    setTimeout(init, 0);
}