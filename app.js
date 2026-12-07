const CONFIG = {
    ALPINE_APP_PATH: "alpine_pocket_bot/app",
    DEBIAN_APP_PATH: "debian_pocket_bot/app",
    ARCH_APP_PATH: "arch_mini_terminal_bot/arch",
    CHANNEL_USERNAME: "linux_pocket_channel",
    LOCAL_ALPINE_URL: "https://" + ["tux4321", "github", "io"].join(".") + "/alpine-mini-bot/",
    LOCAL_DEBIAN_URL: "https://" + ["tux4321", "github", "io"].join(".") + "/debian-mini-bot/",
    LOCAL_ARCH_URL: "https://" + ["tux4321", "github", "io"].join(".") + "/arch-mini-bot/"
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

function openMiniApp(appPath, fallbackUrl) {
    haptic("medium");
    const appLink = `${tgBaseUrl}${appPath}`;
    if (tg && typeof tg.openTelegramLink === "function") {
        tg.openTelegramLink(appLink);
    } else {
        window.location.href = fallbackUrl;
    }
}

document.getElementById("btn-launch-alpine").addEventListener("click", () => {
    openMiniApp(CONFIG.ALPINE_APP_PATH, CONFIG.LOCAL_ALPINE_URL);
});

document.getElementById("btn-launch-debian").addEventListener("click", () => {
    openMiniApp(CONFIG.DEBIAN_APP_PATH, CONFIG.LOCAL_DEBIAN_URL);
});

document.getElementById("btn-launch-arch").addEventListener("click", () => {
    openMiniApp(CONFIG.ARCH_APP_PATH, CONFIG.LOCAL_ARCH_URL);
});

document.getElementById("btn-channel").addEventListener("click", () => {
    haptic("light");
    const channelUrl = `${tgBaseUrl}${CONFIG.CHANNEL_USERNAME}`;
    if (tg && typeof tg.openTelegramLink === "function") {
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
        statusEl.textContent = "Приём донатов в Stars подключится после переезда на Telegram Serverless!";
    });
});
