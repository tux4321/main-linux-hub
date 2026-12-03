// === НАСТРОЙКИ ПРОЕКТА (замените на свои юзернеймы перед релизом) ===
const CONFIG = {
    ALPINE_BOT_USERNAME: "alpine_pocket_bot", // Юзернейм дочернего бота без @
    CHANNEL_USERNAME: "linux_pocket_news",          // Юзернейм вашего канала без @
    LOCAL_ALPINE_URL: "http://localhost:8085"  // Ссылка для локального теста в браузере
};

(function loadTgSdk() {
    const s = document.createElement("script");
    s.src = "https://" + ["telegram", "org"].join(".") + "/js/telegram-web-app.js";
    s.onload = initTelegram;
    document.head.appendChild(s);
})();

let tg = null;
function initTelegram() {
    tg = window.Telegram?.WebApp;
    if (tg) {
        tg.ready();
        tg.expand();
    }
}

function haptic(style = "light") {
    if (tg?.HapticFeedback) {
        tg.HapticFeedback.impactOccurred(style);
    }
}

const tgBaseUrl = "https://" + ["t", "me"].join(".") + "/";

document.getElementById("btn-launch-alpine").addEventListener("click", () => {
    haptic("medium");
    if (tg && tg.initData) {
        tg.openTelegramLink(`${tgBaseUrl}${CONFIG.ALPINE_BOT_USERNAME}/app`);
    } else {
        window.open(CONFIG.LOCAL_ALPINE_URL, "_blank");
    }
});

document.getElementById("btn-channel").addEventListener("click", () => {
    haptic("light");
    const channelUrl = `${tgBaseUrl}${CONFIG.CHANNEL_USERNAME}`;
    if (tg && tg.initData) {
        tg.openTelegramLink(channelUrl);
    } else {
        window.open(channelUrl, "_blank");
    }
});

const modal = document.getElementById("donate-modal");
const statusEl = document.getElementById("donate-status");

document.getElementById("btn-donate").addEventListener("click", () => {
    haptic("light");
    statusEl.textContent = "";
    modal.classList.remove("hidden");
});

document.getElementById("btn-close-modal").addEventListener("click", () => {
    haptic("light");
    modal.classList.add("hidden");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
});

document.querySelectorAll(".star-preset").forEach(btn => {
    btn.addEventListener("click", () => {
        haptic("medium");
        statusEl.textContent = "Приём донатов в Stars подключится в следующем обновлении. Следите за новостями в канале!";
    });
});
