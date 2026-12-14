let isSendingOtp = false;

window.sendSmsCode = async function(phone) {
    if (isSendingOtp) {
        return { ok: false, error: "لطفاً صبر کنید، درخواست قبلی در حال ارسال است." };
    }
    isSendingOtp = true;
    
    try {
        const res = await fetch("https://daneshmand-app.ir/api/send-otp", {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone: phone })
        });
        return await res.json();
    } catch (e) { 
        return { ok: false, error: "خطای شبکه" }; 
    } finally {
        // بعد از ۳ ثانیه قفل باز میشه
        setTimeout(() => { isSendingOtp = false; }, 3000);
    }
};

window.verifySmsCode = async function(phone, code, actionType, username, password) {
    try {
        const res = await fetch("https://daneshmand-app.ir/api/verify-otp", {
            method: "POST", headers: { "Content-Type": "application/json" }, 
            body: JSON.stringify({ phone: phone, code: code, actionType: actionType, username: username, password: password })
        });
        return await res.json();
    } catch (e) { return { ok: false, error: "خطای شبکه" }; }
};