const receptionDateTime = document.getElementById("reception-date").dateTime;
const weddingDate = new Date(receptionDateTime);
const countdown = document.getElementById("countdown");
let countdownInterval;

const siteHeader = document.querySelector(".site-header");
function updateSiteHeader() {
    const showHeader = window.scrollY > 120;
    siteHeader.classList.toggle("is-visible", showHeader);
    siteHeader.inert = !showHeader;
}

window.addEventListener("scroll", updateSiteHeader, { passive: true });
updateSiteHeader();

const invitationCover = document.getElementById("invitation-cover");
const invitationContent = document.getElementById("invitation-content");
const invitationMain = document.getElementById("invitation-main");
const coverCard = invitationCover.querySelector(".cover-card");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function startAutoScroll() {
    if (reducedMotion.matches) return;

    let resumeTimeoutId;
    let startTimeoutId;
    let frameId = 0;
    let previousFrameTime = 0;
    const scrollSpeed = 40;
    const stopOnInteraction = () => pauseAutoScroll();

    function removeInteractionListeners() {
        document.removeEventListener("wheel", stopOnInteraction);
        document.removeEventListener("touchstart", stopOnInteraction);
        document.removeEventListener("pointerdown", stopOnInteraction);
        document.removeEventListener("keydown", stopOnInteraction);
    }

    function stopAutoScroll() {
        window.clearTimeout(startTimeoutId);
        window.clearTimeout(resumeTimeoutId);
        window.cancelAnimationFrame(frameId);
        removeInteractionListeners();
    }

    function pauseAutoScroll() {
        window.clearTimeout(startTimeoutId);
        window.cancelAnimationFrame(frameId);
        frameId = 0;
        previousFrameTime = 0;
        window.clearTimeout(resumeTimeoutId);
        resumeTimeoutId = window.setTimeout(scroll, 2000);
    }

    function scrollFrame(time) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (window.scrollY >= maxScroll - 1) {
            stopAutoScroll();
            return;
        }

        const elapsed = previousFrameTime ? Math.min((time - previousFrameTime) / 1000, 0.05) : 0;
        previousFrameTime = time;
        window.scrollBy({ top: scrollSpeed * elapsed, behavior: "instant" });
        frameId = window.requestAnimationFrame(scrollFrame);
    }

    function scroll() {
        if (frameId) return;
        frameId = window.requestAnimationFrame(scrollFrame);
    }

    document.addEventListener("wheel", stopOnInteraction, { passive: true });
    document.addEventListener("touchstart", stopOnInteraction, { passive: true });
    document.addEventListener("pointerdown", stopOnInteraction);
    document.addEventListener("keydown", stopOnInteraction);
    startTimeoutId = window.setTimeout(scroll, 2000);
}

function playCoverFireworks() {
    const fireworks = document.createElement("div");
    const colors = ["#ffd782", "#fff1cd", "#f28c9d", "#dbaf57"];
    const bursts = [[26, 32, 0], [74, 46, 190], [52, 24, 380]];
    fireworks.className = "cover-fireworks";
    fireworks.setAttribute("aria-hidden", "true");

    for (const [x, y, delay] of bursts) {
        const burst = document.createElement("div");
        burst.className = "firework-burst";
        burst.style.left = `${x}%`;
        burst.style.top = `${y}%`;
        burst.style.setProperty("--burst-delay", `${delay}ms`);

        for (let index = 0; index < 16; index += 1) {
            const spark = document.createElement("span");
            spark.className = "firework-spark";
            spark.style.setProperty("--spark-angle", `${index * 22.5 + delay / 25}deg`);
            spark.style.setProperty("--spark-distance", `${4 + (index % 3) * 1.3}em`);
            spark.style.setProperty("--spark-color", colors[index % colors.length]);
            burst.append(spark);
        }

        fireworks.append(burst);
    }

    invitationCover.append(fireworks);
    return fireworks;
}

function revealInvitation() {
    invitationCover.hidden = true;
    invitationContent.classList.add("is-opening");
    invitationContent.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    updateSiteHeader();
    invitationMain.focus({ preventScroll: true });
    startAutoScroll();
}

document.getElementById("open-invitation").addEventListener("click", () => {
    if (reducedMotion.matches || !coverCard.animate) {
        revealInvitation();
        return;
    }

    const fireworks = playCoverFireworks();
    const opening = coverCard.animate([
        { transform: "perspective(900px) rotateX(0) scale(1)", opacity: 1 },
        { transform: "perspective(900px) rotateX(-25deg) translateY(-30px) scale(.96)", opacity: 0 }
    ], { delay: 780, duration: 420, easing: "ease-in-out", fill: "forwards" });

    function finishOpening() {
        fireworks.remove();
        revealInvitation();
    }

    opening.addEventListener("finish", finishOpening, { once: true });
    opening.addEventListener("cancel", finishOpening, { once: true });
}, { once: true });

function updateCountdown() {
    const remaining = Math.ceil((weddingDate.getTime() - Date.now()) / 1000);
    if (remaining <= 0) {
        countdown.textContent = "Đã đến giờ khai tiệc!";
        window.clearInterval(countdownInterval);
        return;
    }

    const days = Math.floor(remaining / 86400);
    const hours = Math.floor(remaining / 3600) % 24;
    const minutes = Math.floor(remaining / 60) % 60;
    const seconds = remaining % 60;
    countdown.textContent = `${days} ngày ${hours} giờ ${minutes} phút ${seconds} giây`;
}

countdownInterval = window.setInterval(updateCountdown, 1000);
updateCountdown();

function renderWeddingCalendar() {
    const date = receptionDateTime.split("T")[0];
    const [year, month, weddingDay] = date.split("-").map(Number);
    const firstColumn = (new Date(Date.UTC(year, month - 1, 1)).getUTCDay() + 6) % 7;
    const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
    const calendar = document.getElementById("wedding-calendar-days");
    document.getElementById("wedding-calendar-month").textContent = `Tháng ${month} / ${year}`;

    for (let weekStart = 1 - firstColumn; weekStart <= daysInMonth; weekStart += 7) {
        const row = calendar.insertRow();
        for (let column = 0; column < 7; column += 1) {
            const day = weekStart + column;
            const cell = row.insertCell();
            if (day === weddingDay) {
                const marker = document.createElement("time");
                marker.className = "calendar-wedding-day";
                marker.dateTime = date;
                marker.setAttribute("aria-label", `${day}, ngày cưới`);
                marker.textContent = day;
                cell.append(marker);
            } else if (day >= 1 && day <= daysInMonth) {
                cell.textContent = day;
            }
        }
    }
}

renderWeddingCalendar();

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => revealObserver.observe(element));
} else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
}

const rsvpForm = document.getElementById("rsvp-form");
const responseMessage = document.getElementById("response-message");

rsvpForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(rsvpForm);
    const guestName = formData.get("name").trim();
    const attending = formData.get("attending");
    const response = attending === "yes"
        ? `Cảm ơn ${guestName}! Chúng mình rất mong được gặp bạn.`
        : `Cảm ơn ${guestName} đã gửi lời chúc đến chúng mình.`;

    responseMessage.textContent = response;
    rsvpForm.reset();
});

const calendarButton = document.getElementById("calendar-button");
calendarButton.addEventListener("click", () => {
    const escapeCalendarText = (value) => value
        .replace(/\\/g, "\\\\")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;")
        .replace(/\n/g, "\\n");
    const calendarEvent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Wedding Invitation//Thanh Son and Tra My//VI",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        `UID:${Date.now()}-thanhson-tramy@wedding-invitation`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
        "DTSTART:20270115T040000Z",
        "DTEND:20270115T060000Z",
        `SUMMARY:${escapeCalendarText("Lễ cưới Nguyễn Thanh Sơn & Nguyễn Thị Trà My")}`,
        `LOCATION:${escapeCalendarText("Nhà hàng 90, 587 Nguyễn Huệ, Phường Kon Tum, Tỉnh Quảng Ngãi")}`,
        `DESCRIPTION:${escapeCalendarText("Đón khách lúc 10:30, khai tiệc lúc 11:00 (giờ Việt Nam).")}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");
    const file = new Blob([calendarEvent], { type: "text/calendar;charset=utf-8" });
    const downloadUrl = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "thanh-son-tra-my.ics";
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
});

const guestbookForm = document.getElementById("guestbook-form");
const guestbookMessages = document.getElementById("guestbook-messages");
const guestbookStatus = document.getElementById("guestbook-status");
const guestbookStorageKey = "thanhson-tramy-guestbook";

function renderGuestbook(messages) {
    guestbookMessages.replaceChildren();
    messages.slice(-20).reverse().forEach((message) => {
        const entry = document.createElement("article");
        const name = document.createElement("strong");
        const note = document.createElement("p");

        entry.className = "guestbook-entry";
        name.textContent = message.name;
        note.textContent = message.message;
        entry.append(name, note);
        guestbookMessages.append(entry);
    });
}

function readGuestbook() {
    try {
        const savedMessages = localStorage.getItem(guestbookStorageKey);
        if (!savedMessages) return [];

        const parsedMessages = JSON.parse(savedMessages);
        if (!Array.isArray(parsedMessages)) {
            throw new TypeError("Sổ lưu bút trên thiết bị có định dạng không hợp lệ.");
        }

        return parsedMessages.filter((message) =>
            message &&
            typeof message.name === "string" &&
            typeof message.message === "string"
        );
    } catch (error) {
        guestbookStatus.textContent = "Không thể đọc sổ lưu bút trên thiết bị này.";
        console.error("Could not read the local guestbook:", error);
        return [];
    }
}

let savedGuestbookMessages = readGuestbook();
renderGuestbook(savedGuestbookMessages);

guestbookForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(guestbookForm);
    const message = {
        name: formData.get("name").trim(),
        message: formData.get("message").trim()
    };

    if (!message.name || !message.message) return;

    savedGuestbookMessages = [...savedGuestbookMessages, message].slice(-50);
    try {
        localStorage.setItem(guestbookStorageKey, JSON.stringify(savedGuestbookMessages));
        renderGuestbook(savedGuestbookMessages);
        guestbookStatus.textContent = "Cảm ơn bạn đã gửi lời chúc!";
        guestbookForm.reset();
    } catch (error) {
        savedGuestbookMessages = readGuestbook();
        guestbookStatus.textContent = "Không thể lưu lời chúc. Vui lòng kiểm tra cài đặt trình duyệt.";
        console.error("Could not save the local guestbook:", error);
    }
});

const photoDialog = document.getElementById("photo-dialog");
const photoDialogImage = document.getElementById("photo-dialog-image");
const photoDialogClose = document.querySelector(".photo-dialog-close");

document.querySelectorAll(".gallery-photo img").forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `Mở ảnh: ${image.alt}`);

    const openImage = () => {
        photoDialogImage.src = image.src;
        photoDialogImage.alt = image.alt;
        if (typeof photoDialog.showModal === "function") {
            photoDialog.showModal();
        } else {
            photoDialog.setAttribute("open", "");
        }
    };

    image.addEventListener("click", openImage);
    image.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage();
        }
    });
});

function closePhotoDialog() {
    if (typeof photoDialog.close === "function") {
        photoDialog.close();
    } else {
        photoDialog.removeAttribute("open");
    }
}

photoDialogClose.addEventListener("click", closePhotoDialog);
photoDialog.addEventListener("click", (event) => {
    if (event.target === photoDialog) closePhotoDialog();
});

const giftDialog = document.getElementById("gift-dialog");
const openGiftButton = document.getElementById("open-gift");
const closeGiftButton = document.querySelector(".gift-dialog-close");

function openGiftDialog() {
    if (typeof giftDialog.showModal === "function") {
        giftDialog.showModal();
    } else {
        giftDialog.setAttribute("open", "");
    }
}

function closeGiftDialog() {
    if (typeof giftDialog.close === "function") {
        giftDialog.close();
    } else {
        giftDialog.removeAttribute("open");
    }
}

openGiftButton.addEventListener("click", openGiftDialog);
closeGiftButton.addEventListener("click", closeGiftDialog);
giftDialog.addEventListener("click", (event) => {
    if (event.target === giftDialog) closeGiftDialog();
});
