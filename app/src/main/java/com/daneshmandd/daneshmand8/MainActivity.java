package com.daneshmandd.daneshmand8;

import android.content.SharedPreferences;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.appcompat.app.AppCompatActivity;

import org.json.JSONException;
import org.json.JSONObject;

import java.util.Iterator;

import ir.cafebazaar.poolakey.Connection;
import ir.cafebazaar.poolakey.Payment;
import ir.cafebazaar.poolakey.config.PaymentConfiguration;
import ir.cafebazaar.poolakey.config.SecurityCheck;
import ir.cafebazaar.poolakey.entity.PurchaseInfo;
import ir.cafebazaar.poolakey.request.PurchaseRequest;
import kotlin.Unit;
import ir.tapsell.mediation.Tapsell;

public class MainActivity extends AppCompatActivity {

    private static final String TAG = "MainActivity";
    private static final String PREFS = "bazaar_purchase_state";
    private static final String KEY_PENDING = "pending_purchases";

    private static final String RSA_PUBLIC_KEY =
            "MIHNMA0GCSqGSIb3DQEBAQUAA4G7ADCBtwKBrwC3ml3p05f4HuLrstqLnr/ROe1LqwTSp++WJh0xAnKttzInjR/BiwrXflBhuNpboGSZGKaOq8Pa6leoHfzZW1e0URsGJKohifOP/w+6TY4mZtaHuQqe16SCTJMXvY4mskhabFf1KiWKkN7lY+7w1Ly3DKG2OKQak1D1tsXqSUqHaTkH/rfyUpQMXk+5UKz7lw4E9M/YkYknoizwTA9onK8sIBOORBzN6pcKn6P2paUCAwEAAQ==";

    private static final String TAPSELL_ZONE_ID =
            "6ae62303187ee67e6b59be2f";

    private WebView webView;
    private Payment payment;
    private Connection paymentConnection;
    private SharedPreferences preferences;

    private volatile boolean billingConnected = false;
    private volatile boolean pageReady = false;

    // مخفی کردن نوار وضعیت و نوار ناوبری گوشی
    private void hideSystemBars() {
        getWindow().getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
        );
    }

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        hideSystemBars();

        preferences = getSharedPreferences(PREFS, MODE_PRIVATE);

        webView = new WebView(this);
        setContentView(webView);

        webView.getSettings().setJavaScriptEnabled(true);
        webView.getSettings().setDomStorageEnabled(true);

        webView.getSettings().setAllowFileAccess(false);
        webView.getSettings().setAllowContentAccess(false);

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);

                if ("file:///android_asset/index.html".equals(url)) {
                    pageReady = true;
                    dispatchPendingPurchases();
                }
            }
        });

        webView.addJavascriptInterface(new BazaarBridge(), "AndroidBazaar");
        webView.addJavascriptInterface(new AdsBridge(), "AndroidAds");

        webView.loadUrl("file:///android_asset/index.html");

        setupBazaar();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);

        if (hasFocus) {
            hideSystemBars();
        }
    }

    private void setupBazaar() {
        try {
            PaymentConfiguration config = new PaymentConfiguration(
                    new SecurityCheck.Enable(RSA_PUBLIC_KEY)
            );

            payment = new Payment(this, config);

            paymentConnection = payment.connect(callback -> {

                callback.connectionSucceed(() -> {
                    billingConnected = true;
                    Log.d(TAG, "اتصال کافه‌بازار برقرار شد");

                    runOnUiThread(() -> {
                        recoverPurchasedProducts();
                        dispatchPendingPurchases();
                    });

                    return Unit.INSTANCE;
                });

                callback.connectionFailed(error -> {
                    billingConnected = false;
                    Log.e(TAG, "اتصال کافه‌بازار ناموفق بود", error);
                    return Unit.INSTANCE;
                });

                callback.disconnected(() -> {
                    billingConnected = false;
                    Log.w(TAG, "اتصال کافه‌بازار قطع شد");
                    return Unit.INSTANCE;
                });

                return Unit.INSTANCE;
            });

        } catch (Exception e) {
            billingConnected = false;
            Log.e(TAG, "راه‌اندازی پرداخت ناموفق بود", e);
        }
    }

    private synchronized boolean savePendingPurchase(
            String token, String sku, boolean recovery) {

        if (token == null || token.trim().isEmpty()
                || sku == null || sku.trim().isEmpty()) {
            return false;
        }

        try {
            JSONObject purchases = new JSONObject(
                    preferences.getString(KEY_PENDING, "{}"));

            if (purchases.has(token)) {
                return true;
            }

            JSONObject item = new JSONObject();
            item.put("sku", sku);
            item.put("recovery", recovery);
            item.put("createdAt", System.currentTimeMillis());

            purchases.put(token, item);

            return preferences.edit()
                    .putString(KEY_PENDING, purchases.toString())
                    .commit();

        } catch (JSONException e) {
            Log.e(TAG, "ذخیره خرید ناموفق بود", e);
            return false;
        }
    }

    private void recoverPurchasedProducts() {
        if (payment == null || !billingConnected) {
            return;
        }

        payment.getPurchasedProducts(callback -> {

            callback.querySucceed(products -> {
                if (products != null) {
                    for (PurchaseInfo info : products) {
                        String token = info.getPurchaseToken();
                        String sku = info.getProductId();

                        if (savePendingPurchase(token, sku, true)) {
                            Log.d(TAG, "خرید برای بازیابی ثبت شد: " + sku);
                        } else {
                            Log.e(TAG, "ذخیره خرید بازیابی‌شده ناموفق بود: " + sku);
                        }
                    }

                    runOnUiThread(this::dispatchPendingPurchases);
                }

                return Unit.INSTANCE;
            });

            callback.queryFailed(error -> {
                Log.e(TAG, "بازیابی خریدها ناموفق بود", error);
                return Unit.INSTANCE;
            });

            return Unit.INSTANCE;
        });
    }

    private void dispatchPendingPurchases() {
        if (webView == null || !pageReady) {
            return;
        }

        String json = preferences.getString(KEY_PENDING, "{}");

        try {
            JSONObject purchases = new JSONObject(json);
            Iterator<String> keys = purchases.keys();

            while (keys.hasNext()) {
                String token = keys.next();
                JSONObject item = purchases.optJSONObject(token);

                if (item == null) {
                    continue;
                }

                String sku = item.optString("sku", "");
                boolean recovery = item.optBoolean("recovery", false);

                String tokenJson = JSONObject.quote(token);
                String skuJson = JSONObject.quote(sku);

                String function = recovery
                        ? "onBazaarRecoveryPurchase"
                        : "onBazaarPurchaseSuccess";

                String script =
                        "(function() {" +
                        "if (typeof window." + function + " === 'function') {" +
                        "window." + function + "(" + tokenJson + "," + skuJson + ");" +
                        "}" +
                        "})();";

                webView.evaluateJavascript(script, null);
            }

        } catch (JSONException e) {
            Log.e(TAG, "خواندن صف خرید ناموفق بود", e);
        }
    }

    private synchronized boolean removePendingPurchase(String token) {
        if (token == null || token.trim().isEmpty()) {
            return false;
        }

        try {
            JSONObject purchases = new JSONObject(
                    preferences.getString(KEY_PENDING, "{}"));

            if (!purchases.has(token)) {
                return true;
            }

            purchases.remove(token);

            return preferences.edit()
                    .putString(KEY_PENDING, purchases.toString())
                    .commit();

        } catch (JSONException e) {
            Log.e(TAG, "به‌روزرسانی صف خرید ناموفق بود", e);
            return false;
        }
    }

    private void consumePurchaseAfterGrant(String token) {
        if (payment == null || !billingConnected
                || token == null || token.trim().isEmpty()) {
            Log.w(TAG, "مصرف خرید انجام نشد؛ اتصال یا توکن معتبر نیست");
            return;
        }

        payment.consumeProduct(token, callback -> {

            callback.consumeSucceed(() -> {
                Log.d(TAG, "مصرف خرید موفق بود");

                boolean removed = removePendingPurchase(token);

                if (!removed) {
                    Log.e(TAG, "مصرف موفق بود اما حذف خرید از صف ناموفق شد");
                }

                return Unit.INSTANCE;
            });

            callback.consumeFailed(error -> {
                Log.e(TAG, "مصرف خرید ناموفق بود؛ خرید در صف باقی می‌ماند", error);
                return Unit.INSTANCE;
            });

            return Unit.INSTANCE;
        });
    }

    public class BazaarBridge {

        @JavascriptInterface
        public void startPurchase(String sku) {
            if (sku == null || sku.trim().isEmpty()) {
                sendPurchaseFailed("شناسه محصول معتبر نیست");
                return;
            }

            runOnUiThread(() -> {
                if (payment == null || !billingConnected) {
                    sendPurchaseFailed("اتصال به کافه‌بازار برقرار نیست");
                    return;
                }

                try {
                    PurchaseRequest request =
                            new PurchaseRequest(sku, "payload", null);

                    payment.purchaseProduct(
                            getActivityResultRegistry(),
                            request,
                            callback -> {

                                callback.purchaseFlowBegan(() -> {
                                    Log.d(TAG, "فرایند خرید آغاز شد");
                                    return Unit.INSTANCE;
                                });

                                callback.failedToBeginFlow(error -> {
                                    Log.e(TAG, "شروع فرایند خرید ناموفق بود", error);
                                    sendPurchaseFailed("شروع فرایند خرید ناموفق بود");
                                    return Unit.INSTANCE;
                                });

                                callback.purchaseSucceed(info -> {
                                    String token = info.getPurchaseToken();
                                    String productId = info.getProductId();

                                    if (savePendingPurchase(token, productId, false)) {
                                        runOnUiThread(BazaarBridge.this::dispatch);
                                    } else {
                                        Log.e(TAG, "ذخیره خرید موفق نشد");
                                        sendPurchaseFailed(
                                                "ثبت خرید ناموفق بود؛ برنامه را باز کنید تا بازیابی انجام شود");
                                    }

                                    return Unit.INSTANCE;
                                });

                                callback.purchaseCanceled(() -> {
                                    sendPurchaseFailed("خرید لغو شد");
                                    return Unit.INSTANCE;
                                });

                                callback.purchaseFailed(error -> {
                                    Log.e(TAG, "خرید ناموفق بود", error);
                                    sendPurchaseFailed("پرداخت ناموفق بود");
                                    return Unit.INSTANCE;
                                });

                                return Unit.INSTANCE;
                            }
                    );

                } catch (Exception e) {
                    Log.e(TAG, "اجرای خرید ناموفق بود", e);
                    sendPurchaseFailed("خطا هنگام شروع خرید");
                }
            });
        }

        private void dispatch() {
            dispatchPendingPurchases();
        }

        @JavascriptInterface
        public void confirmCoinsGranted(String token) {
            if (token == null || token.trim().isEmpty()) {
                return;
            }

            runOnUiThread(() -> {
                if (webView == null) {
                    return;
                }

                consumePurchaseAfterGrant(token);
            });
        }
    }

    private void sendPurchaseFailed(String message) {
        if (webView == null) {
            return;
        }

        String messageJson = JSONObject.quote(
                message == null ? "خطای نامشخص" : message);

        webView.post(() -> {
            if (webView != null) {
                webView.evaluateJavascript(
                        "if (typeof window.onBazaarPurchaseFailed === 'function') {" +
                        "window.onBazaarPurchaseFailed(" + messageJson + ");" +
                        "}",
                        null
                );
            }
        });
    }

    public class AdsBridge {

        @JavascriptInterface
        public void showRewardedAd() {
            runOnUiThread(() -> {

                Tapsell.requestRewardedAd(
                        TAPSELL_ZONE_ID,
                        new ir.tapsell.mediation.ad.request.RequestResultListener() {

                            @Override
                            public void onSuccess(
                                    @androidx.annotation.NonNull String adId) {

                                Tapsell.showRewardedAd(
                                        adId,
                                        MainActivity.this,
                                        new ir.tapsell.mediation.ad.AdStateListener.Rewarded() {

                                            @Override
                                            public void onAdImpression() {}

                                            @Override
                                            public void onAdClicked() {}

                                            @Override
                                            public void onAdClosed(
                                                    @androidx.annotation.NonNull
                                                    ir.tapsell.mediation.ad.show.AdShowCompletionState state) {}

                                            @Override
                                            public void onRewarded() {
                                                if (webView != null) {
                                                    webView.post(() -> {
                                                        if (webView != null) {
                                                            webView.evaluateJavascript(
                                                                    "if (typeof window.onAdRewarded === 'function') window.onAdRewarded();",
                                                                    null
                                                            );
                                                        }
                                                    });
                                                }
                                            }

                                            @Override
                                            public void onAdFailed(
                                                    @androidx.annotation.NonNull String message) {
                                                sendAdFailed("نمایش تبلیغ ناموفق بود");
                                            }
                                        }
                                );
                            }

                            @Override
                            public void onFailure(String message) {
                                sendAdFailed("تبلیغی برای نمایش وجود ندارد");
                            }
                        }
                );
            });
        }
    }

    private void sendAdFailed(String msg) {
        if (webView == null) {
            return;
        }

        String messageJson = JSONObject.quote(msg);

        webView.post(() -> {
            if (webView != null) {
                webView.evaluateJavascript(
                        "if (typeof window.onAdFailed === 'function') {" +
                        "window.onAdFailed(" + messageJson + ");" +
                        "}",
                        null
                );
            }
        });
    }

    @Override
    protected void onDestroy() {
        pageReady = false;
        billingConnected = false;

        if (paymentConnection != null) {
            paymentConnection.disconnect();
            paymentConnection = null;
        }

        if (webView != null) {
            webView.removeJavascriptInterface("AndroidBazaar");
            webView.removeJavascriptInterface("AndroidAds");
            webView.destroy();
            webView = null;
        }

        super.onDestroy();
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null && webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}