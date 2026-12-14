/* ============================================
   league.js — فرانت‌اند لیگ (نسخه جدید)
   ============================================ */

const LEAGUE_API = "/league";
const FULL_API_URL = "https://daneshmand-app.ir";

const LEAGUE_NAMES = {
    division3: { name: "لیگ دسته ۳", emoji: "🥉", color: "#cd7f32", shadow: "#92400e", fee: 100 },
    division2: { name: "لیگ دسته ۲", emoji: "🥈", color: "#94a3b8", shadow: "#475569", fee: 200 },
    division1: { name: "لیگ دسته ۱", emoji: "🥇", color: "#fbbf24", shadow: "#b45309", fee: 300 },
    premier:   { name: "لیگ برتر",   emoji: "👑", color: "#a855f7", shadow: "#6b21a8", fee: 500 }
};

function _safeEscapeHtml(text) {
    if (typeof escapeHtml === "function") return escapeHtml(text);
    if (text === null || text === undefined) return "";
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}
function _safeToPersianNumber(num) {
    if (typeof toPersianNumber === "function") return toPersianNumber(num);
    const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
    return String(num).replace(/\d/g, d => persian[d]).replace(/,/g, "٬");
}
function _safeGetAvatarHTML(avatarId, size) {
    if (typeof getAvatarHTML === "function") return getAvatarHTML(avatarId, size);
    return "👤";
}

async function leagueRequest(path, options = {}) {
    const token = (typeof Auth !== "undefined" && Auth.getToken) ? Auth.getToken() : null;
    const method = options.method || "GET";
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = "Bearer " + token;
    
    const fetchOptions = { method, headers };
    if (method !== "GET" && method !== "HEAD") {
        fetchOptions.body = options.body ? JSON.stringify(options.body) : "{}";
    }
    
    try {
        const response = await fetch(FULL_API_URL + LEAGUE_API + path, fetchOptions);
        const text = await response.text();
        let data;
        try { data = JSON.parse(text); } catch (_) { data = { ok: false, error: "پاسخ نامعتبر از سرور" }; }
        if (!response.ok && !data.error) data.error = "خطای سرور (" + response.status + ")";
        return data;
    } catch (netErr) {
        return { ok: false, error: "خطای اتصال به سرور" };
    }
}

async function showLeagueMain() {
    if (typeof resetCategoriesDiv !== "function" || typeof User === "undefined" || typeof Users === "undefined") {
        console.error("league.js: توابع وابسته یافت نشد");
        return;
    }
    
    resetCategoriesDiv();
    categoriesDiv.classList.remove("no-scroll");
    categoriesDiv.style.overflow = "auto";
    User.showBottomBar();
    if (typeof setActiveTab === "function") setActiveTab("league");
    if (typeof playMusicMain === "function") playMusicMain();
    
    const user = Users.loadCurrent();
    if (!user) { if (typeof showLoginScreen === "function") showLoginScreen(); return; }
    if (typeof User.updateTopBar === "function") User.updateTopBar();
    
    if ((user.level || 1) < 10) { showLeagueLevelRequired(user.level || 1); return; }
    
    showLeagueLoading();
    const stateRes = await leagueRequest("/state");
    
    if (!stateRes.ok) { showLeagueError(stateRes.error || "خطا در دریافت وضعیت"); return; }
    
    if (!stateRes.state || !stateRes.state.joined) {
        renderLeagueRegister();
        return;
    }
    renderLeagueLeaderboard(stateRes.state);
}

function showLeagueLoading() {
    categoriesDiv.innerHTML = '<div style="max-width:520px;margin:60px auto;padding:40px 20px;text-align:center;"><div style="font-size:70px;animation:pulse 1.5s ease infinite;">🏆</div><div style="font-size:18px;font-weight:900;color:#1e40af;margin-top:16px;">در حال بارگذاری لیگ...</div></div>';
}

function showLeagueError(message) {
    resetCategoriesDiv();
    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:40px auto;padding:24px;text-align:center;background:#fee2e2;border:3px solid #dc2626;border-radius:20px;";
    box.innerHTML = '<div style="font-size:60px;margin-bottom:12px;">⚠️</div><div style="font-size:16px;font-weight:900;color:#991b1b;margin-bottom:16px;">' + _safeEscapeHtml(message) + '</div>';
    categoriesDiv.appendChild(box);
}

function showLeagueLevelRequired(currentLevel) {
    resetCategoriesDiv();
    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:40px auto;padding:30px 24px;text-align:center;";
    box.innerHTML = '<div style="padding:32px 24px;border-radius:28px;background:linear-gradient(135deg,#7c3aed,#a855f7,#c084fc);color:white;border:4px solid #c4b5fd;box-shadow:0 10px 0 #5b21b6;"><div style="font-size:80px;margin-bottom:12px;">🔒</div><div style="font-size:24px;font-weight:900;margin-bottom:8px;">لیگ هنوز باز نشده!</div><div style="font-size:14px;margin-bottom:20px;">برای ورود به لیگ، باید به سطح <b>' + _safeToPersianNumber(10) + '</b> برسی.</div></div>';
    categoriesDiv.appendChild(box);
}

function renderLeagueRegister() {
    resetCategoriesDiv();
    categoriesDiv.innerHTML = "";
    User.showBottomBar();
    
    const user = Users.loadCurrent();
    const userCoins = user ? (user.coins || 0) : 0;
    const fee = 100;

    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:0 auto;padding:20px;";

    const header = document.createElement("div");
    header.style.cssText = "padding:28px 22px;border-radius:26px;text-align:center;color:white;background:linear-gradient(135deg,#1e40af,#3b82f6,#8b5cf6);box-shadow:0 10px 30px rgba(30,64,175,0.4);margin-bottom:18px;";
    header.innerHTML = '<div style="font-size:70px;margin-bottom:10px;">🏆</div><div style="font-size:24px;font-weight:900;">لیگ هفتگی دانشمند</div><div style="font-size:13px;opacity:0.95;margin-top:8px;">هر هفته با بازیکنان دیگه رقابت کن</div>';
    box.appendChild(header);

    const tip = document.createElement("div");
    tip.style.cssText = "margin-top:12px;padding:14px;border-radius:14px;background:#dbeafe;border:2px dashed #3b82f6;text-align:center;font-size:13px;font-weight:800;color:#1e40af;line-height:1.8;";
    tip.innerHTML = 'هزینه ورود: <b>' + _safeToPersianNumber(fee) + ' سکه</b><br>موجودی شما: <b>' + _safeToPersianNumber(userCoins) + ' سکه</b>';
    box.appendChild(tip);

    const joinBtn = document.createElement("button");
    joinBtn.textContent = "🚀 ورود به لیگ دسته ۳";
    joinBtn.style.cssText = "width:100%;padding:16px;margin-top:16px;border-radius:16px;background:linear-gradient(180deg,#22c55e,#16a34a);color:white;border:3px solid #4ade80;font-family:inherit;font-size:15px;font-weight:900;cursor:pointer;box-shadow:0 6px 0 #14532d;";
    
    joinBtn.onclick = async function () {
        if (userCoins < fee) {
            showLeagueError("سکه کافی نداری! برای ورود به لیگ به " + _safeToPersianNumber(fee) + " سکه نیاز داری.");
            return;
        }
        
        showLeagueLoading();
        
        const res = await leagueRequest("/join", { method: "POST" });
        if (!res.ok) {
            showLeagueError(res.error || "خطا در ثبت‌نام");
            return;
        }
        
        if (typeof Shop !== "undefined" && Shop.addCoins) {
            try { await Shop.addCoins(-fee, "league_entry"); } catch(e) { console.error(e); }
        }
        
        categoriesDiv.innerHTML = '<div style="text-align:center; padding:40px;"><div style="font-size:80px;">🎉</div><div style="font-size:22px; font-weight:900;">با موفقیت وارد لیگ شدی!</div></div>';
        setTimeout(showLeagueMain, 1500);
    };
    box.appendChild(joinBtn);
    categoriesDiv.appendChild(box);
}

function renderLeagueLeaderboard(state) {
    resetCategoriesDiv();
    categoriesDiv.innerHTML = "";
    User.showBottomBar();

    const user = Users.loadCurrent();
    const myPhone = user ? user.phone : null;
    const leagueId = state.leagueId || "division3";
    const league = LEAGUE_NAMES[leagueId] || LEAGUE_NAMES.division3;
    const players = state.players || [];

    const box = document.createElement("div");
    box.style.cssText = "max-width:520px;margin:0 auto;padding:20px;";

    const header = document.createElement("div");
    header.style.cssText = "padding:24px 20px;border-radius:24px;text-align:center;color:white;background:linear-gradient(135deg," + league.color + "," + league.shadow + ");box-shadow:0 8px 0 " + league.shadow + ";margin-bottom:16px;";
    header.innerHTML = '<div style="font-size:60px;margin-bottom:8px;">' + league.emoji + '</div><div style="font-size:22px;font-weight:900;">' + league.name + '</div><div style="font-size:13px;opacity:0.95;margin-top:6px;">رتبه شما: ' + _safeToPersianNumber(state.rank || "-") + ' — امتیاز: ' + _safeToPersianNumber(state.weeklyPoints || 0) + '</div>';
    box.appendChild(header);

    const table = document.createElement("div");
    table.style.cssText = "background:white;border:3px solid #3b82f6;border-radius:18px;padding:12px;box-shadow:0 5px 0 #1e40af;";

    if (players.length === 0) {
        table.innerHTML = '<div style="text-align:center;padding:30px;color:#64748b;font-weight:900;">هنوز کسی امتیاز نگرفته! اولین نفر باش 🚀</div>';
    } else {
        players.forEach(function (p, i) {
            const isMe = p.phone === myPhone;
            const row = document.createElement("div");
            row.style.cssText = "display:flex;align-items:center;gap:10px;padding:10px 8px;border-bottom:" + (i < players.length - 1 ? "1px solid #e2e8f0" : "none") + ";" + (isMe ? "background:#dbeafe;border-radius:10px;" : "");
            
            const rank = document.createElement("div");
            rank.textContent = _safeToPersianNumber(i + 1);
            rank.style.cssText = "width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:white;flex-shrink:0;background:#64748b;";
            row.appendChild(rank);

            const name = document.createElement("div");
            name.textContent = p.username || "کاربر";
            name.style.cssText = "flex:1;font-size:13px;font-weight:900;color:" + (isMe ? "#1e40af" : "#1e293b") + ";overflow:hidden;text-overflow:ellipsis;white-space:nowrap;";
            row.appendChild(name);

            const points = document.createElement("div");
            points.textContent = _safeToPersianNumber(p.weekly_league_points || 0);
            points.style.cssText = "font-size:15px;font-weight:900;color:#f59e0b;background:#fef3c7;padding:4px 10px;border-radius:10px;flex-shrink:0;";
            row.appendChild(points);
            table.appendChild(row);
        });
    }
    box.appendChild(table);
    categoriesDiv.appendChild(box);
}

async function sendGameScoreToLeague(score) {
    const user = Users.loadCurrent();
    if (!user || !score) return;
    try {
        const res = await leagueRequest("/add-points", { method: "POST", body: { points: score } });
        if (res && res.ok) await Users.updateCurrent({ weeklyLeaguePoints: res.weeklyPoints });
    } catch (e) { console.error(e); }
}

window.showLeagueMain = showLeagueMain;
window.sendGameScoreToLeague = sendGameScoreToLeague;
