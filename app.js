const CONFIG = {
    ALPINE_BOT_USERNAME: "alpine_pocket_bot",
    CHANNEL_USERNAME: "linux_pocket_news",
    LOCAL_ALPINE_URL: "http://localhost:8085"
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

// === Донаты Stars ===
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

// === Раздел МАНЫ (Обучалка) ===
const MANS_DATA = {
    start: [
        {
            title: "1. Вход в систему (Login)",
            desc: "Когда загрузка дойдёт до localhost login:, введите имя суперпользователя (пароль не требуется):",
            cmd: "root"
        },
        {
            title: "2. Включить интернет и репозитории",
            desc: "Настраивает виртуальную сеть DHCP и подключает все 25 000+ пакетов Alpine (main + community):",
            cmd: "setup-interfaces -a && ifup eth0 && setup-apkrepos -c -1 && apk update"
        },
        {
            title: "3. Точки сохранения (💾 / ⏪)",
            desc: "Нажмите 💾 вверху экрана после настройки сети. Если сломаете систему — нажмите ⏪ для мгновенного отката.",
            cmd: "free -m"
        }
    ],
    pkg: [
        {
            title: "Установить Python 3",
            desc: "Полноценный интерпретатор Python прямо в кармане:",
            cmd: "apk add --no-cache python3 && python3"
        },
        {
            title: "Установить Vim, Git и Htop",
            desc: "Классический набор разработчика и мониторинг ресурсов:",
            cmd: "apk add --no-cache vim git htop"
        },
        {
            title: "Поиск любого пакета",
            desc: "Найти нужную утилиту в базе пакетов Alpine:",
            cmd: "apk search nano"
        }
    ],
    files: [
        {
            title: "Просмотр файлов и папок",
            desc: "Показать все файлы (включая скрытые) с правами доступа:",
            cmd: "ls -la"
        },
        {
            title: "Создать папку и перейти в неё",
            desc: "Создание рабочей директории для ваших скриптов:",
            cmd: "mkdir -p ~/projects && cd ~/projects"
        },
        {
            title: "Быстро создать и запустить скрипт",
            desc: "Записывает Hello World на Python и сразу запускает его:",
            cmd: "echo 'print(\"Hello from Telegram Linux!\")' > hello.py && python3 hello.py"
        }
    ],
    gui: [
        {
            title: "Запуск графического рабочего стола (JWM)",
            desc: "Расширяет диск в ОЗУ, ставит X-сервер с оконным менеджером JWM и запускает графику:",
            cmd: "mount -t tmpfs -o remount,size=190M tmpfs / && apk add --no-cache xorg-server xf86-video-fbdev xf86-input-libinput jwm xterm font-misc-misc xinit && startx /usr/bin/jwm"
        }
    ]
};

const mansModal = document.getElementById("mans-modal");
const mansBody = document.getElementById("mans-body");

function renderManTab(tabKey) {
    mansBody.innerHTML = "";
    const items = MANS_DATA[tabKey] || [];
    items.forEach(item => {
        const card = document.createElement("div");
        card.className = "man-item";
        card.innerHTML = `
            <div class="man-item-title">${item.title}</div>
            <div class="man-item-desc">${item.desc}</div>
            <div class="man-cmd-box">
                <code>${item.cmd}</code>
                <button class="copy-cmd-btn">📋 Копировать</button>
            </div>
        `;
        const copyBtn = card.querySelector(".copy-cmd-btn");
        copyBtn.addEventListener("click", async () => {
            haptic("medium");
            try {
                await navigator.clipboard.writeText(item.cmd);
                copyBtn.textContent = "✅ Скопировано";
                setTimeout(() => { copyBtn.textContent = "📋 Копировать"; }, 1500);
            } catch {
                copyBtn.textContent = "⚠️ Выделите вручную";
            }
        });
        mansBody.appendChild(card);
    });
}

document.getElementById("btn-mans").addEventListener("click", () => {
    haptic("light");
    renderManTab("start");
    mansModal.classList.remove("hidden");
});

document.getElementById("btn-close-mans").addEventListener("click", () => {
    haptic("light");
    mansModal.classList.add("hidden");
});

mansModal.addEventListener("click", (e) => {
    if (e.target === mansModal) mansModal.classList.add("hidden");
});

document.querySelectorAll(".man-tab").forEach(tab => {
    tab.addEventListener("click", () => {
        haptic("light");
        document.querySelectorAll(".man-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        renderManTab(tab.dataset.tab);
    });
});
