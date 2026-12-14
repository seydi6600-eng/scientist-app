/* ============================================
   speedLeague.js — نسخه نهایی (ضد کرش)
   ============================================ */

const SpeedLeague = {
    _currentMatch: null,
    _pollTimer: null,
    _countdownInterval: null,
    _globalTimer: null,
    _questions: [],
    _currentQIndex: 0,
    _qStartTime: 0,
    _isAnswering: false,

    async showScreen() {
        try {
            setProfilePageMode(false);
            resetCategoriesDiv();
            categoriesDiv.classList.remove("no-scroll");
            User.showBottomBar();
            setActiveTab("home"); 
            playMusicMain();

            this._clearAllTimers();
            this._renderLoading();

            // درخواست واقعی به سرور
            const res = await supabaseFetch(SPEED_LEAGUE_API_BASE + "/list", { method: "GET" });

            if (!res || !res.ok) {
                this._renderError(res && res.error ? res.error : "خطا در ارتباط با سرور");
                return;
            }

            this._renderMatchList(res.matches || []);
        } catch (err) {
            // اگر هر خطایی رخ داد، به جای صفحه خالی، خطا را نشان بده
            console.error("SpeedLeague Crash:", err);
            this._renderError("خطای داخلی سیستم: " + err.message);
        }
    },

    _renderMatchList(matches) {
        try {
            categoriesDiv.innerHTML = "";
            
            const header = document.createElement("div");
            header.style.cssText = "text-align:center; padding: 20px 10px;";
            header.innerHTML =
                '<div style="font-size: 50px; animation: logoBounce 2s infinite;">🏁</div>' +
                '<div style="font-size: 24px; font-weight: 900; color: #1e3a8a; margin-top: 10px;">لیگ سرعت دانشمندان</div>' +
                '<div style="font-size: 13px; color: #64748b; font-weight: 700; margin-top: 5px;">در کوتاه‌ترین زمان، بیشترین پاسخ صحیح!</div>';
            categoriesDiv.appendChild(header);

            if (!matches || matches.length === 0) {
                categoriesDiv.innerHTML += '<div style="text-align:center; padding:40px; color:#64748b; font-weight:900;">در حال حاضر مسابقه‌ای وجود ندارد. لطفاً بعداً مراجعه کنید.</div>';
                return;
            }

            matches.forEach(match => this._renderMatchCard(match));
        } catch (e) {
            this._renderError("خطا در رسم لیست: " + e.message);
        }
    },

    _renderMatchCard(match) {
        try {
            const card = document.createElement("div");
            card.style.cssText = 
                "background: white; border: 3px solid #cbd5e1; border-radius: 20px;" +
                "padding: 16px; margin-bottom: 15px; box-shadow: 0 6px 0 #94a3b8;";

            const startDate = new Date(match.scheduled_at);
            const timeStr = toPersianNumber(startDate.getHours()).padStart(2, "۰") + ":" + 
                            toPersianNumber(startDate.getMinutes()).padStart(2, "۰");
            
            const playersCount = match.registered_count || 0;
            const maxPlayers = SPEED_LEAGUE_MAX_PLAYERS;
            const isRegistered = match.my_registration && match.my_registration.status !== "cancelled";

            card.innerHTML =
                '<div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">' +
                    '<div style="font-size: 18px; font-weight: 900; color: #1e293b;">⏰ ساعت ' + timeStr + '</div>' +
                    '<div style="font-size: 14px; font-weight: 900; color: #16a34a;">' +
                        toPersianNumber(playersCount) + ' / ' + toPersianNumber(maxPlayers) +
                    '</div>' +
                '</div>' +
                '<div style="height: 10px; background: #e2e8f0; border-radius: 6px; overflow: hidden; margin-bottom: 12px;">' +
                    '<div style="height: 100%; width: ' + (playersCount / maxPlayers * 100) + '%; background: linear-gradient(90deg, #3b82f6, #8b5cf6);"></div>' +
                '</div>' +
                '<div style="font-size: 13px; font-weight: 700; color: #64748b;">ورودی: ' + toPersianNumber(SPEED_LEAGUE_ENTRY_COST) + ' سکه</div>';

            const btn = document.createElement("button");
            btn.style.cssText =
                "width: 100%; margin-top: 15px; padding: 14px; border-radius: 14px;" +
                "font-size: 15px; font-weight: 900; font-family: inherit; cursor: pointer;" +
                "border: 3px solid;";

            if (isRegistered) {
                btn.textContent = "✅ ثبت‌نام شده (ورود به مسابقه)";
                btn.style.cssText += "background: linear-gradient(180deg, #3b82f6, #2563eb); color: white; border-color: #60a5fa; box-shadow: 0 5px 0 #1e3a8a;";
                btn.onclick = () => this._showMatchDetail(match);
            } else if (playersCount >= maxPlayers) {
                btn.textContent = "ظرفیت تکمیل است";
                btn.disabled = true;
                btn.style.cssText += "background: #cbd5e1; color: #64748b; border-color: #94a3b8;";
            } else {
                btn.textContent = "🎬 ثبت‌نام (تماشای تبلیغ)";
                btn.style.cssText += "background: linear-gradient(180deg, #22c55e, #16a34a); color: white; border-color: #4ade80; box-shadow: 0 5px 0 #14532d;";
                btn.onclick = () => this._preRegister(match, btn);
            }

            card.appendChild(btn);
            categoriesDiv.appendChild(card);
        } catch (e) {
            this._renderError("خطا در کارت مسابقه: " + e.message);
        }
    },

    async _preRegister(match, btnElement) {
        try {
            const user = Users.loadCurrent();
            
            if (!user || (user.coins || 0) < SPEED_LEAGUE_ENTRY_COST) {
                alert("❌ حداقل " + toPersianNumber(SPEED_LEAGUE_ENTRY_COST) + " سکه نیاز است.");
                return;
            }

            await this._showRealisticAd();

            btnElement.disabled = true;
            btnElement.textContent = "⏳ در حال ثبت‌نام...";

            const res = await supabaseFetch(SPEED_LEAGUE_API_BASE + "/register", {
                method: "POST",
                body: JSON.stringify({ match_id: match.id })
            });

            if (!res || !res.ok) {
                alert("❌ " + (res && res.error ? res.error : "خطا در ثبت‌نام"));
                btnElement.disabled = false;
                btnElement.textContent = "🎬 ثبت‌نام (تماشای تبلیغ)";
                return;
            }

            alert("✅ ثبت‌نام شما با موفقیت انجام شد!");
            this.showScreen(); 
        } catch (e) {
            alert("خطا در ثبت نام: " + e.message);
        }
    },

    _showRealisticAd() {
        return new Promise(resolve => {
            const adModal = document.createElement("div");
            adModal.style.cssText = "position:fixed; inset:0; background:#0f172a; z-index:99999; display:flex; flex-direction:column; align-items:center; justify-content:center; color:white; font-family:inherit;";
            
            adModal.innerHTML = `
                <div style="font-size:60px; margin-bottom:20px;">🎬</div>
                <div style="font-size:20px; font-weight:900; margin-bottom:10px;">در حال پخش تبلیغ...</div>
                <div style="font-size:14px; color:#94a3b8; margin-bottom:30px;">لطفاً تا پایان تبلیغ صبر کنید</div>
                <div id="adTimer" style="font-size:48px; font-weight:900; color:#fbbf24; background:rgba(255,255,255,0.1); padding:10px 30px; border-radius:20px;">۳</div>
            `;
            document.body.appendChild(adModal);

            let timeLeft = 3;
            const interval = setInterval(() => {
                timeLeft--;
                const timerEl = document.getElementById("adTimer");
                if (timerEl) timerEl.textContent = toPersianNumber(timeLeft);
                
                if (timeLeft <= 0) {
                    clearInterval(interval);
                    adModal.remove();
                    resolve(); 
                }
            }, 1000);
        });
    },

    async _showMatchDetail(match) {
        try {
            this._renderDetail(match);
            this._startLocalCountdown(match.seconds_to_start || 0);
            
            if (this._pollTimer) clearInterval(this._pollTimer);
            this._pollTimer = setInterval(async () => {
                const res = await supabaseFetch(SPEED_LEAGUE_API_BASE + "/status?match_id=" + match.id, { method: "GET" });
                if (res && res.ok) {
                    const countEl = document.getElementById("detailPlayerCount");
                    if (countEl) countEl.textContent = toPersianNumber(res.match.registered_count) + ' / 10 نفر';

                    if (res.match.status === "starting" || res.match.status === "live") {
                        this._clearAllTimers();
                        this._goToMatchPlay(res.match);
                    }
                }
            }, 3000);
        } catch (e) {
            this._renderError("خطا در نمایش جزئیات: " + e.message);
        }
    },

    _renderDetail(match) {
        categoriesDiv.innerHTML = "";
        const box = document.createElement("div");
        box.style.cssText = "text-align: center; padding: 30px 20px;";
        box.innerHTML =
            '<div style="font-size: 60px; animation: logoBounce 2s infinite;">🏁</div>' +
            '<div style="font-size: 22px; font-weight: 900; color: #1e3a8a; margin-top: 15px;">در انتظار شروع مسابقه</div>' +
            '<div id="matchCountdownDisplay" style="font-size: 48px; font-weight: 900; color: #dc2626; margin: 20px 0; font-family: monospace;">' +
                this._formatCountdown(match.seconds_to_start || 0) +
            '</div>' +
            '<div id="detailPlayerCount" style="font-size: 16px; font-weight: 900; color: #16a34a; background: #dcfce7; padding: 10px; border-radius: 12px; display:inline-block;">' +
                toPersianNumber(match.registered_count) + ' / ' + toPersianNumber(SPEED_LEAGUE_MAX_PLAYERS) + ' نفر' +
            '</div>' +
            '<div style="margin-top:20px; font-weight:700; color:#64748b;">منتظر ورود سایر بازیکنان...</div>';
        categoriesDiv.appendChild(box);
    },

    _startLocalCountdown(initialSeconds) {
        if (this._countdownInterval) clearInterval(this._countdownInterval);
        let sec = initialSeconds;
        const el = document.getElementById("matchCountdownDisplay");
        
        this._countdownInterval = setInterval(() => {
            sec--;
            if (sec <= 0) {
                clearInterval(this._countdownInterval);
                if (el) el.textContent = "شروع!";
                return;
            }
            if (el) el.textContent = this._formatCountdown(sec);
        }, 1000);
    },

    _formatCountdown(sec) {
        if (sec <= 0) return "شروع!";
        const m = Math.floor(sec / 60);
        const s = sec % 60;
        return toPersianNumber(m) + ":" + toPersianNumber(s).padStart(2, "۰");
    },

    async _goToMatchPlay(match) {
        try {
            this._currentMatch = match;
            categoriesDiv.innerHTML = '<div style="text-align:center; padding:60px; font-size:20px; font-weight:900; color:#1e3a8a;">در حال دریافت سوالات... ⏳</div>';
            
            const res = await supabaseFetch(SPEED_LEAGUE_API_BASE + "/get-questions?match_id=" + match.id, { method: "GET" });
            
            if (!res || !res.ok || !res.questions) {
                this._renderError("خطا در دریافت سوالات!");
                return;
            }
            
            this._questions = res.questions;
            this._currentQIndex = 0;
            this._isAnswering = false;
            this._startGlobalTimer();
            this._renderQuestion();
        } catch (e) {
            this._renderError("خطا در شروع بازی: " + e.message);
        }
    },

    _startGlobalTimer() {
        const timerEl = document.createElement("div");
        timerEl.id = "speedLeagueGlobalTimer";
        timerEl.style.cssText = "position: fixed; top: 60px; left: 50%; transform: translateX(-50%); background: rgba(15, 23, 42, 0.9); color: #fbbf24; font-family: monospace; font-size: 20px; font-weight: 900; padding: 8px 16px; border-radius: 20px; z-index: 9999; border: 2px solid #fbbf24;";
        document.body.appendChild(timerEl);

        let elapsed = 0;
        const totalSecs = SPEED_LEAGUE_TOTAL_MINUTES * 60;

        this._globalTimer = setInterval(() => {
            elapsed++;
            const remaining = totalSecs - elapsed;
            if (remaining <= 0) {
                clearInterval(this._globalTimer);
                this._finishMatch("timeout");
                return;
            }
            const h = Math.floor(remaining / 3600);
            const m = Math.floor((remaining % 3600) / 60);
            const s = remaining % 60;
            timerEl.textContent = "⏳ " + toPersianNumber(h) + ":" + toPersianNumber(m).padStart(2, "۰") + ":" + toPersianNumber(s).padStart(2, "۰");
        }, 1000);
    },

    _renderQuestion() {
        try {
            if (this._currentQIndex >= this._questions.length) {
                this._finishMatch("completed");
                return;
            }

            this._isAnswering = false;
            const q = this._questions[this._currentQIndex];
            this._qStartTime = Date.now();
            
            categoriesDiv.innerHTML = ""; 
            const qBox = document.createElement("div");
            qBox.style.cssText = "max-width: 500px; margin: 80px auto 0; padding: 20px; display: flex; flex-direction: column; gap: 15px;";

            const header = document.createElement("div");
            header.style.cssText = "display: flex; justify-content: space-between; font-weight: 900; color: #64748b; font-size: 16px;";
            header.innerHTML = '<span>سوال ' + toPersianNumber(this._currentQIndex + 1) + ' از ' + toPersianNumber(this._questions.length) + '</span><span id="speedLeagueQTimer" style="color: #dc2626; font-size: 20px; font-weight: 900;">' + toPersianNumber(SPEED_LEAGUE_QUESTION_SECONDS) + '</span>';
            qBox.appendChild(header);

            const qText = document.createElement("div");
            qText.style.cssText = "background: white; border: 3px solid #3b82f6; border-radius: 20px; padding: 20px; font-size: 16px; font-weight: 900; color: #1e293b; text-align: center; box-shadow: 0 6px 0 #1e40af; margin-bottom: 10px;";
            qText.textContent = q.question;
            qBox.appendChild(qText);

            q.answers.forEach((ansText, idx) => {
                const btn = document.createElement("button");
                btn.className = "sl-ans-btn";
                btn.style.cssText = "width: 100%; padding: 16px; border-radius: 16px; background: white; border: 3px solid #cbd5e1; font-family: inherit; font-size: 15px; font-weight: 900; color: #1e293b; cursor: pointer; box-shadow: 0 5px 0 #94a3b8; text-align: right; transition: all 0.2s ease;";
                btn.textContent = toPersianNumber(idx + 1) + ". " + ansText;
                btn.onmousedown = () => { btn.style.transform = "translateY(4px)"; btn.style.boxShadow = "0 1px 0 #94a3b8"; };
                btn.onmouseup = () => { btn.style.transform = "translateY(0)"; btn.style.boxShadow = "0 5px 0 #94a3b8"; };
                btn.onclick = () => this._handleAnswer(idx, q.correct);
                qBox.appendChild(btn);
            });

            categoriesDiv.appendChild(qBox);

            let qTime = SPEED_LEAGUE_QUESTION_SECONDS;
            const qTimerEl = document.getElementById("speedLeagueQTimer");
            
            if (this._countdownInterval) clearInterval(this._countdownInterval);
            this._countdownInterval = setInterval(() => {
                qTime--;
                if (qTimerEl) qTimerEl.textContent = toPersianNumber(qTime);
                if (qTime <= 0) {
                    clearInterval(this._countdownInterval);
                    if (!this._isAnswering) this._handleAnswer(-1, q.correct); 
                }
            }, 1000);
        } catch (e) {
            this._renderError("خطا در نمایش سوال: " + e.message);
        }
    },

    _handleAnswer(answerIndex, correctIndex) {
        if (this._isAnswering) return; 
        this._isAnswering = true;
        if (this._countdownInterval) clearInterval(this._countdownInterval);
        
        const buttons = document.querySelectorAll(".sl-ans-btn");

        buttons.forEach((btn, idx) => {
            btn.disabled = true;
            btn.onmousedown = null;
            btn.onmouseup = null;
            
            if (idx === correctIndex) {
                btn.style.background = "#22c55e";
                btn.style.color = "white";
                btn.style.borderColor = "#16a34a";
                btn.style.boxShadow = "0 5px 0 #14532d";
                btn.style.opacity = "1";
            } else if (idx === answerIndex && answerIndex !== -1) {
                btn.style.background = "#ef4444";
                btn.style.color = "white";
                btn.style.borderColor = "#dc2626";
                btn.style.boxShadow = "0 5px 0 #7f1d1d";
                btn.style.opacity = "1";
            } else {
                btn.style.opacity = "0.5";
            }
        });

        const q = this._questions[this._currentQIndex];
        const timeTakenMs = Date.now() - this._qStartTime;
        
        supabaseFetch(SPEED_LEAGUE_API_BASE + "/submit-answer", {
            method: "POST",
            body: JSON.stringify({
                match_id: this._currentMatch.id,
                question_index: this._currentQIndex,
                answer_index: answerIndex,
                is_correct: (answerIndex === q.correct),
                time_ms: timeTakenMs
            })
        }).catch(() => {});

        setTimeout(() => {
            this._currentQIndex++;
            this._renderQuestion();
        }, 1500);
    },

    async _finishMatch(reason) {
        try {
            this._clearAllTimers();
            categoriesDiv.innerHTML = '<div style="text-align:center; padding:60px; font-size:20px; font-weight:900; color:#1e3a8a;">در حال دریافت نتایج... ⏳</div>';
            
            const res = await supabaseFetch(SPEED_LEAGUE_API_BASE + "/results?match_id=" + this._currentMatch.id, { method: "GET" });
            
            if (res && res.ok) {
                this._renderResults(res.leaderboard || [], res.my_result);
            } else {
                this._renderError("خطا در دریافت نتایج.");
            }
        } catch (e) {
            this._renderError("خطا در پایان بازی: " + e.message);
        }
    },

    _renderResults(leaderboard, myResult) {
        categoriesDiv.innerHTML = "";
        const box = document.createElement("div");
        box.style.cssText = "max-width: 500px; margin: 20px auto; padding: 20px;";
        
        box.innerHTML = '<div style="text-align:center; margin-bottom: 20px;"><div style="font-size: 50px;">🏆</div><div style="font-size: 22px; font-weight: 900; color: #1e3a8a; margin-top: 10px;">پایان مسابقه!</div></div>';

        if (myResult) {
            const myRank = myResult.rank;
            let rankColor = myRank === 1 ? "#fbbf24" : (myRank === 2 ? "#cbd5e1" : (myRank === 3 ? "#d97706" : "#64748b"));
            const myCard = document.createElement("div");
            myCard.style.cssText = "background: white; border: 4px solid " + rankColor + "; border-radius: 20px; padding: 16px; margin-bottom: 20px; text-align: center; box-shadow: 0 8px 0 " + rankColor + ";";
            myCard.innerHTML = '<div style="font-size: 16px; font-weight: 900; color: #64748b;">رتبه شما</div><div style="font-size: 40px; font-weight: 900; color: ' + rankColor + '; margin: 10px 0;">' + toPersianNumber(myRank) + '</div><div style="font-size: 14px; font-weight: 900; color: #1e293b;">پاسخ صحیح: ' + toPersianNumber(myResult.correct_count) + ' از ' + toPersianNumber(this._questions.length) + '</div>';
            if (myResult.reward > 0) myCard.innerHTML += '<div style="margin-top: 10px; font-size: 16px; font-weight: 900; color: #16a34a;">🎁 جایزه: ' + toPersianNumber(myResult.reward) + ' سکه</div>';
            box.appendChild(myCard);
        }

        leaderboard.forEach((player, index) => {
            const row = document.createElement("div");
            row.style.cssText = "display: flex; justify-content: space-between; align-items: center; padding: 12px; background: " + (player.is_me ? "#e0f2fe" : "#f8fafc") + "; border: 2px solid " + (player.is_me ? "#38bdf8" : "#e2e8f0") + "; border-radius: 12px; margin-bottom: 8px; font-weight: 900; color: #334155;";
            const rank = player.rank || (index + 1);
            let medal = rank === 1 ? "🥇" : (rank === 2 ? "🥈" : (rank === 3 ? "🥉" : toPersianNumber(rank)));
            row.innerHTML = '<div style="display:flex; align-items:center; gap:10px;"><span style="font-size:20px; width:30px; text-align:center;">' + medal + '</span><span>' + escapeHtml(player.username) + '</span></div><div style="font-size: 13px; color: #64748b;">' + toPersianNumber(player.correct_count) + ' صحیح</div>';
            box.appendChild(row);
        });

        const backBtn = document.createElement("button");
        backBtn.textContent = "بازگشت به لیست مسابقات";
        backBtn.style.cssText = "width: 100%; padding: 16px; margin-top: 20px; border-radius: 16px; background: linear-gradient(180deg, #3b82f6, #2563eb); color: white; border: 3px solid #60a5fa; font-size: 16px; font-weight: 900; font-family: inherit; cursor: pointer; box-shadow: 0 6px 0 #1e3a8a;";
        backBtn.onclick = () => this.showScreen();
        box.appendChild(backBtn);
        categoriesDiv.appendChild(box);
    },

    _clearAllTimers() {
        if (this._pollTimer) { clearInterval(this._pollTimer); this._pollTimer = null; }
        if (this._countdownInterval) { clearInterval(this._countdownInterval); this._countdownInterval = null; }
        if (this._globalTimer) { clearInterval(this._globalTimer); this._globalTimer = null; }
        const globalTimer = document.getElementById("speedLeagueGlobalTimer");
        if (globalTimer) globalTimer.remove();
    },

    _renderLoading() {
        categoriesDiv.innerHTML = '<div style="text-align: center; padding: 60px 20px; color: #3b82f6; font-size: 18px; font-weight: 900;">⏳ در حال دریافت اطلاعات...</div>';
    },

    _renderError(msg) {
        categoriesDiv.innerHTML = 
            '<div style="text-align: center; padding: 40px 20px;">' +
                '<div style="font-size: 50px; margin-bottom: 10px;">🚧</div>' +
                '<div style="color: #dc2626; font-size: 16px; font-weight: 900;">' + escapeHtml(msg) + '</div>' +
                '<br><button onclick="SpeedLeague.showScreen()" style="padding:12px 24px; border-radius:12px; border:none; background:#3b82f6; color:white; font-weight:900; font-family:inherit; cursor:pointer;">تلاش مجدد</button>' +
            '</div>';
    }
};