// ==========================================
// سیستم پرداخت کافه‌بازار (فایل bazaar.js)
// ==========================================
const bazaarProcessingTokens = new Set();

async function processBazaarPurchase(token, sku) {
    if (!token || !sku || bazaarProcessingTokens.has(token)) {
        return;
    }

    const coinAmounts = {
        coins_500: 500,
        coins_1000: 1000,
        coins_3000: 3000,
        coins_5000: 5000
    };

    const coinAmount = coinAmounts[sku];

    if (!coinAmount) {
        console.error("شناسه محصول بازار نامعتبر است:", sku);
        return;
    }

    if (
        typeof Users === "undefined" ||
        typeof Shop === "undefined" ||
        typeof AndroidBazaar === "undefined" ||
        typeof AndroidBazaar.confirmCoinsGranted !== "function"
    ) {
        console.error("امکانات لازم برای پردازش خرید بازار در دسترس نیست.");
        return;
    }

    bazaarProcessingTokens.add(token);

    try {
        const user = Users.loadCurrent();

        if (!user) {
            throw new Error("کاربر فعلی پیدا نشد.");
        }

        const transactions = user.transactions || [];

        const existing = transactions.find(
            tx => tx.bazaarToken === token
        );

        // خریدی که قبلاً کامل شده، نباید دوباره سکه بگیرد.
        if (existing && existing.status === "completed") {
            AndroidBazaar.confirmCoinsGranted(token);
            return;
        }

        // ثبت اولیه خرید برای امکان بازیابی.
        if (!existing) {
            const pendingTransaction = {
                id: "bzr_" + token,
                type: "bazaar_coin_purchase",
                amount: coinAmount,
                item: sku,
                bazaarToken: token,
                status: "pending",
                timestamp: Date.now()
            };

            await Users.updateCurrent({
                transactions: [...transactions, pendingTransaction]
            });
        }

        // افزودن سکه به حساب کاربر
        const success = await Shop.addCoins(
            coinAmount,
            "purchase_" + token
        );

        if (success !== true) {
            throw new Error("افزودن سکه موفق نبود.");
        }

        const updatedUser = Users.loadCurrent();

        if (!updatedUser) {
            throw new Error("اطلاعات کاربر پس از افزودن سکه در دسترس نیست.");
        }

        const updatedTransactions = (updatedUser.transactions || []).map(tx =>
            tx.bazaarToken === token
                ? {
                    ...tx,
                    status: "completed",
                    completedAt: Date.now()
                }
                : tx
        );

        await Users.updateCurrent({
            transactions: updatedTransactions
        });

        // فقط بعد از ثبت وضعیت تکمیل خرید، تأیید به اندروید ارسال می‌شود.
        AndroidBazaar.confirmCoinsGranted(token);

        showInfoModal({
            emoji: "🎉",
            title: "خرید موفق!",
            message: toPersianNumber(coinAmount) + " سکه به حساب شما اضافه شد.",
            color: "#22c55e",
            shadow: "#14532d",
            onClose: showShopScreen
        });

    } catch (error) {
        console.error("خطا در پردازش خرید بازار:", error);

        showInfoModal({
            emoji: "⚠️",
            title: "بررسی خرید",
            message: "پردازش خرید کامل نشد. لطفاً دوباره برنامه را باز کنید.",
            color: "#f59e0b",
            shadow: "#78350f"
        });

    } finally {
        bazaarProcessingTokens.delete(token);
    }
}

// 👇 توابعی که از سمت جاوا (اندروید) فراخوانی می‌شوند 👇
window.onBazaarPurchaseSuccess = function(token, sku) {
    processBazaarPurchase(token, sku);
};

window.onBazaarRecoveryPurchase = function(token, sku) {
    console.log("بازیابی خرید کافه‌بازار:", sku);
    processBazaarPurchase(token, sku);
};

window.onBazaarPurchaseFailed = function(error) {
    showInfoModal({
        emoji: "❌",
        title: "خرید انجام نشد",
        message: "پرداخت ناموفق بود: " + (error || "خطای نامشخص"),
        color: "#dc2626",
        shadow: "#7f1d1d"
    });
};