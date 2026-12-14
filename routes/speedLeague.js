const express = require("express");
const router = express.Router();
const { query } = require("../db");
const jwt = require("jsonwebtoken");
const config = require("../config"); 

// میان‌افزار چک کردن توکن
function authenticate(req, res, next) {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ ok: false, error: "لطفا وارد شوید" });
    
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, config.JWT_SECRET);
        req.user = decoded; 
        next();
    } catch (err) {
        return res.status(401).json({ ok: false, error: "توکن نامعتبر است" });
    }
}

// تابع تولید سوالات تصادفی
function getRandomQuestions() {
    const bank = [
        { question: "کدام سیاره به سیاره سرخ معروف است؟", answers: ["مریخ", "زهره", "مشتری", "زحل"], correct: 0 },
        { question: "نماد شیمیایی طلا چیست؟", answers: ["Ag", "Au", "Fe", "Cu"], correct: 1 },
        { question: "سریع‌ترین حیوان خشکی‌زی کدام است؟", answers: ["شیر", "یوزپلنگ", "اسب", "آهو"], correct: 1 },
        { question: "نویسنده کتاب «بوف کور» کیست؟", answers: ["صادق هدایت", "احمد شاملو", "سیمین دانشور", "هوشنگ گلشیری"], correct: 0 },
        { question: "کدام گاز بیشترین درصد جو زمین را تشکیل می‌دهد؟", answers: ["اکسیژن", "دی‌اکسید کربن", "نیتروژن", "آرگون"], correct: 2 },
        { question: "پایتخت استرالیا کدام شهر است؟", answers: ["سیدنی", "ملبورن", "کانبرا", "پرت"], correct: 2 },
        { question: "در بازی شطرنج، مهره اسب با چه حرکتی حرکت می‌کند؟", answers: ["مستقیم", "ضربدری", "L شکل", "مورب"], correct: 2 },
        { question: "بزرگترین اندام داخلی بدن انسان کدام است؟", answers: ["قلب", "کبد", "شش", "کلیه"], correct: 1 },
        { question: "کدام یک از موارد زیر زبان برنامه‌نویسی نیست؟", answers: ["پایتون", "جاوا", "اچ‌تی‌ام‌ال", "سی پلاس پلاس"], correct: 2 },
        { question: "سال میلادی سقوط دیوار برلین چه سالی بود؟", answers: ["۱۹۸۵", "۱۹۸۹", "۱۹۹۱", "۱۹۹۳"], correct: 1 },
        { question: "سیاره‌ای که حلقه‌های معروف دارد کدام است؟", answers: ["زحل", "مشتری", "اورانوس", "نپتون"], correct: 0 },
        { question: "چه کسی قانون جاذبه را کشف کرد؟", answers: ["آلبرت انیشتین", "گالیله", "ایزاک نیوتن", "نیکولا تسلا"], correct: 2 }
    ];
    return bank.sort(() => Math.random() - 0.5).slice(0, 10);
}

// ۱. دریافت لیست مسابقات
router.get("/list", authenticate, async (req, res) => {
    try {
        const now = Date.now();
        const user_phone = req.user.phone;
        
        let matchesRes = await query(`SELECT * FROM speed_matches WHERE status = 'open' AND start_time > $1`, [now]);
        
        // اگر مسابقه‌ای نبود، یک مسابقه جدید بساز (۱۵ دقیقه بعد)
        if (matchesRes.rows.length === 0) {
            const newMatch = await query(
                `INSERT INTO speed_matches (status, start_time, created_at) VALUES ('open', $1, $2) RETURNING *`,
                [now + 15 * 60 * 1000, now]
            );
            matchesRes = { rows: newMatch.rows };
        }

        const match = matchesRes.rows[0];
        
        // گرفتن تعداد واقعی بازیکنان
        const countRes = await query(`SELECT COUNT(*) FROM speed_registrations WHERE match_id = $1`, [match.id]);
        const registeredCount = parseInt(countRes.rows[0].count);

        // چک کردن اینکه آیا خود این کاربر ثبت‌نام کرده است یا نه
        const myRegRes = await query(
            `SELECT * FROM speed_registrations WHERE match_id = $1 AND user_phone = $2`,
            [match.id, user_phone]
        );
        const myRegistration = myRegRes.rows.length > 0 ? { status: "preregistered" } : null;

        res.json({
            ok: true,
            matches: [{
                id: match.id,
                scheduled_at: new Date(Number(match.start_time)).toISOString(),
                registered_count: registeredCount,
                seconds_to_start: Math.max(0, Math.floor((match.start_time - now) / 1000)),
                my_registration: myRegistration 
            }]
        });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// ۲. ثبت‌نام در مسابقه
router.post("/register", authenticate, async (req, res) => {
    const { match_id } = req.body;
    const user_phone = req.user.phone;

    try {
        const matchRes = await query(`SELECT * FROM speed_matches WHERE id = $1`, [match_id]);
        const match = matchRes.rows[0];
        if (!match || match.status !== 'open') return res.status(400).json({ ok: false, error: "مسابقه باز نیست" });

        const countRes = await query(`SELECT COUNT(*) FROM speed_registrations WHERE match_id = $1`, [match_id]);
        if (parseInt(countRes.rows[0].count) >= 10) return res.status(400).json({ ok: false, error: "ظرفیت تکمیل است" });

        // ثبت‌نام
        await query(`INSERT INTO speed_registrations (match_id, user_phone, joined_at) VALUES ($1, $2, $3) ON CONFLICT DO NOTHING`, [match_id, user_phone, Date.now()]);
        
        // اگر ۱۰ نفر شدند، وضعیت مسابقه را تغییر بده
        const newCountRes = await query(`SELECT COUNT(*) FROM speed_registrations WHERE match_id = $1`, [match_id]);
        if (parseInt(newCountRes.rows[0].count) >= 10) {
            await query(`UPDATE speed_matches SET status = 'starting' WHERE id = $1`, [match_id]);
        }

        res.json({ ok: true, message: "ثبت‌نام موفق" });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// ۳. وضعیت مسابقه (برای شمارش معکوس)
router.get("/status", authenticate, async (req, res) => {
    try {
        const matchRes = await query(`SELECT * FROM speed_matches WHERE id = $1`, [req.query.match_id]);
        const match = matchRes.rows[0];
        if (!match) return res.status(404).json({ ok: false });

        const countRes = await query(`SELECT COUNT(*) FROM speed_registrations WHERE match_id = $1`, [match.id]);

        res.json({
            ok: true,
            match: {
                id: match.id,
                status: match.status,
                registered_count: parseInt(countRes.rows[0].count),
                seconds_to_start: Math.max(0, Math.floor((match.start_time - Date.now()) / 1000))
            }
        });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// ۴. دریافت سوالات
router.get("/get-questions", authenticate, async (req, res) => {
    try {
        // تولید ۱۰ سوال تصادفی
        const questions = getRandomQuestions();
        res.json({ ok: true, questions });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// ۵. ثبت پاسخ
router.post("/submit-answer", authenticate, async (req, res) => {
    const { match_id, question_index, is_correct, time_ms } = req.body;
    const user_phone = req.user.phone;

    try {
        await query(
            `INSERT INTO speed_answers (match_id, user_phone, question_index, is_correct, time_ms) 
             VALUES ($1, $2, $3, $4, $5) ON CONFLICT DO NOTHING`,
            [match_id, user_phone, question_index, is_correct, time_ms]
        );
        res.json({ ok: true });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

// ۶. دریافت نتایج
router.get("/results", authenticate, async (req, res) => {
    const match_id = req.query.match_id;
    try {
        const resultQuery = `
            SELECT r.user_phone, u.username, u.avatar,
                   COUNT(a.id) FILTER (WHERE a.is_correct = true) as correct_count,
                   COALESCE(SUM(a.time_ms), 0) as total_time
            FROM speed_registrations r
            LEFT JOIN speed_answers a ON r.match_id = a.match_id AND r.user_phone = a.user_phone
            LEFT JOIN users u ON r.user_phone = u.phone
            WHERE r.match_id = $1
            GROUP BY r.user_phone, u.username, u.avatar
            ORDER BY correct_count DESC, total_time ASC
        `;
        const result = await query(resultQuery, [match_id]);
        
        const leaderboard = result.rows.map((row, index) => ({
            rank: index + 1,
            username: row.username || row.user_phone,
            correct_count: parseInt(row.correct_count),
            is_me: row.user_phone === req.user.phone
        }));

        const myRow = result.rows.find(r => r.user_phone === req.user.phone);
        const myResult = myRow ? {
            rank: leaderboard.find(l => l.is_me).rank,
            correct_count: parseInt(myRow.correct_count),
            reward: leaderboard.find(l => l.is_me).rank === 1 ? 500 : (leaderboard.find(l => l.is_me).rank === 2 ? 300 : (leaderboard.find(l => l.is_me).rank === 3 ? 200 : 0))
        } : null;

        await query(`UPDATE speed_matches SET status = 'finished' WHERE id = $1`, [match_id]);

        res.json({ ok: true, leaderboard, my_result: myResult });
    } catch (err) {
        res.status(500).json({ ok: false, error: err.message });
    }
});

module.exports = router;
