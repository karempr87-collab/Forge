import { app, SDK } from "./firebase.js";
import {
  h, icon, safeUrl, appIcon, byOrder, isOwner, avatar, shrink, uploadToImgbb,
  ratingStats, ratingBadge, timeAgo, CATEGORIES, categoryLabel, appCategory, compareVersions
} from "./common.js";
const A = await import(SDK + "firebase-auth.js");
const F = await import(SDK + "firebase-firestore.js");

const MAX_COMMENT = 500;
const T = {
  ar: {
    home: "الرئيسية", apps: "البرامج", search: "ابحث باسم البرنامج أو وصفه", all: "الكل",
    available: "متاح الآن", dev: "قيد التطوير", featured: "البرنامج المميز",
    details: "التفاصيل", download: "تحميل", soon: "التحميل مش متاح لسه",
    features: "المميزات", about: "عن البرنامج", back: "رجوع",
    loading: "جاري التحميل...", none: "مفيش برامج مطابقة",
    error: "تعذر تحميل البرامج. اتأكد من الإنترنت وحدّث الصفحة.",
    missing: "البرنامج ده مش موجود", why: "ليه Forge؟",
    why1: "برامج خفيفة", why2: "مجانية", why3: "بتحترم خصوصيتك",
    win: "البرنامج ده بيشتغل على ويندوز. انسخ اللينك وافتحه من الكمبيوتر.",
    copy: "نسخ رابط الصفحة", share: "مشاركة", copied: "تم نسخ الرابط",
    tiktok: "تيك توك", other: "EN", close: "إغلاق", shot: "صورة من البرنامج",
    // auth & profile
    login: "دخول", logout: "تسجيل الخروج", profile: "البروفايل", admin: "لوحة التحكم",
    signinTitle: "تسجيل الدخول", signupTitle: "إنشاء حساب جديد",
    signinTab: "دخول", signupTab: "حساب جديد",
    googleBtn: "المتابعة بحساب جوجل", orEmail: "أو بالإيميل وكلمة السر",
    nameLbl: "الاسم", emailLbl: "الإيميل", passLbl: "كلمة السر",
    forgot: "نسيت كلمة السر", resetSent: "لو الإيميل مسجل هتوصلك رسالة لاستعادة كلمة السر",
    signedIn: "أهلاً بيك يا ", signedOut: "تم تسجيل الخروج",
    needAuthProfile: "سجّل دخول عشان تعدّل البروفايل بتاعك",
    profileTitle: "البروفايل الشخصي", changePhoto: "تغيير الصورة",
    uploading: "جاري رفع الصورة...", photoUploaded: "اترفعت الصورة — متنساش تدوس حفظ",
    photoUrlLbl: "أو رابط صورة جاهز (https://)", useLink: "استخدام",
    resetGoogle: "استعادة صورة جوجل", removePhoto: "إزالة الصورة",
    save: "حفظ التغييرات", saving: "جاري الحفظ...", saved: "اتحفظت بيانات البروفايل",
    nameReq: "الاسم مطلوب (من 1 لـ 40 حرف)", urlHttps: "الرابط لازم يبدأ بـ https://",
    noImgbb: "رفع الصور مش متفعّل لسه من لوحة التحكم. تقدر تحط رابط صورة https:// مباشر.",
    imgbbFail: "فشل رفع الصورة: ", notImage: "الملف ده مش صورة مدعومة",
    joined: "عضو في Forge", accountNote: "الاسم والصورة دي هيظهروا جنب تعليقاتك وردودك لكل المستخدمين.",
    // favorites, library & downloads
    library: "مكتبتي", favorites: "المفضلة", myDownloads: "تحميلاتي", mySubmissions: "طلباتي",
    favAdd: "أضف للمفضلة", favRemove: "شيل من المفضلة",
    favAdded: "اتضاف للمفضلة", favRemoved: "اتشال من المفضلة",
    favLogin: "سجّل دخول عشان تضيف البرنامج للمفضلة",
    needAuthLibrary: "سجّل دخول عشان تشوف مفضلتك وتحميلاتك وطلبات النشر.",
    noFavorites: "لسه ماضفتش برامج للمفضلة. اضغط على القلب جنب أي برنامج.",
    noDownloads: "لسه ماحملتش برامج من المتجر.",
    noSubmissions: "لسه ماقدمتش طلبات نشر. جرّب زر «انشر تطبيقك»!",
    downloadedVer: "الإصدار المحمّل:", downloadedOn: "تاريخ التحميل:",
    // updates bell
    updates: "التحديثات", noUpdates: "كل برامجك محدّثة لآخر إصدار!",
    updateAvail: "تحديث متاح", updateBtn: "تحديث", updateRecorded: "اتسجّل الإصدار الجديد",
    // submissions
    submitApp: "انشر تطبيقك", submitTitle: "نشر تطبيق جديد",
    submitNote: "طلبك هيتراجع من إدارة Forge قبل ما يظهر في المتجر.",
    needAuthSubmit: "سجّل دخول عشان تقدر تنشر تطبيقك في Forge.",
    subNameAr: "اسم التطبيق بالعربي *", subNameEn: "اسم التطبيق بالإنجليزي (اختياري)",
    subShortAr: "وصف مختصر بالعربي *", subShortEn: "وصف مختصر بالإنجليزي (اختياري)",
    subDescAr: "الوصف الكامل بالعربي (اختياري)", subDescEn: "الوصف الكامل بالإنجليزي (اختياري)",
    subCategory: "التصنيف *", subVersion: "رقم الإصدار *", subSize: "الحجم (اختياري)",
    subUrl: "رابط التحميل (https://) *",
    subIcon: "الأيقونة (ارفع صورة)", subIconLink: "أو رابط أيقونة https://",
    subShots: "لقطات الشاشة (ممكن أكتر من صورة)", subShotLink: "أو رابط لقطة شاشة https://",
    sendSub: "إرسال للمراجعة", subSent: "تم إرسال طلبك للمراجعة بنجاح!",
    subReqErr: "املأ الاسم بالعربي، الوصف المختصر، ورابط تحميل صحيح يبدأ بـ https://",
    subStatusPending: "قيد المراجعة", subStatusApproved: "اتقبل", subStatusRejected: "اترفض",
    rejectReason: "سبب الرفض:", viewApp: "عرض التطبيق", cancelSub: "حذف الطلب",
    cancelSubAsk: "متأكد إنك عايز تحذف طلب النشر ده؟", subDeleted: "تم حذف الطلب",
    publishedBy: "نشر بواسطة:", imgWait: "استنى لحد ما الصور تخلص رفع",
    // ratings
    ratingsTitle: "التقييمات", ratingsWord: "تقييم", noRatings: "لسه مفيش تقييمات",
    ratePrompt: "اضغط على النجوم لتقييم البرنامج",
    yourRating: "تقييمك:", rateSaved: "شكراً! تم حفظ تقييمك",
    rateUpdated: "تم تحديث تقييمك", rateLogin: "سجّل دخول عشان تقيّم البرنامج",
    starOf: "نجمة من 5",
    // comments
    commentsTitle: "التعليقات", writeComment: "اكتب تعليقك...",
    writeReply: "اكتب ردك...", send: "إرسال", reply: "رد",
    delete: "حذف", cancel: "إلغاء", confirmDelete: "تأكيد الحذف",
    deleteCmtAsk: "متأكد إنك عايز تحذف التعليق ده؟",
    deleteWithRepliesAsk: "متأكد؟ هيتحذف التعليق ومعاه كل الردود اللي تحته.",
    cmtAdded: "تم نشر تعليقك", replyAdded: "تم نشر ردك", cmtDeleted: "تم حذف التعليق",
    cmtEmpty: "اكتب تعليق الأول", cmtTooLong: "التعليق أطول من المسموح",
    noComments: "لسه مفيش تعليقات. كن أول من يعلّق!",
    loginToComment: "سجّل دخول عشان تكتب تعليق أو ترد على غيرك.",
    loginToReply: "سجّل دخول عشان ترد على التعليق",
    deletedParent: "تم حذف التعليق الأصلي",
    prev: "السابق", next: "التالي", userFallback: "مستخدم",
    // downloads counter & static pages
    downloadsWord: "تحميل", preparing: "جاري التحضير...", secUnit: "ث",
    dlStarted: "تم بدء التحميل",
    privacyTitle: "سياسة الخصوصية", aboutTitle: "من نحن", contactTitle: "اتصل بنا",
    copyEmail: "نسخ الإيميل", emailCopied: "تم نسخ البريد الإلكتروني", sendEmail: "راسلنا بالإيميل",
    // errors
    errGeneric: "حصلت مشكلة: ",
    errBadCred: "الإيميل أو كلمة السر غلط",
    errBadEmail: "الإيميل مكتوب غلط",
    errEmailUsed: "الإيميل ده مسجل قبل كده",
    errWeakPass: "كلمة السر قصيرة (لازم 6 حروف أو أكتر)",
    errTooMany: "محاولات كتير، استنى شوية وجرب تاني",
    errUnauthDomain: "الدومين ده مش مضاف في Authorized domains في Firebase",
    errNotAllowed: "طريقة الدخول دي مش مفعلة في Firebase Console",
    errPopupClosed: "قفلت نافذة جوجل قبل ما تكمل",
    errPopupBlocked: "المتصفح منع نافذة جوجل، اسمح بالنوافذ المنبثقة",
    errPerm: "Firestore رفض العملية — اتأكد إنك حدّثت قواعد الحماية",
    errNet: "مفيش اتصال بالإنترنت"
  },
  en: {
    home: "Home", apps: "Apps", search: "Search by app name or description", all: "All",
    available: "Available now", dev: "In development", featured: "Featured",
    details: "Details", download: "Download", soon: "Download not available yet",
    features: "Features", about: "About", back: "Back",
    loading: "Loading...", none: "No matching apps",
    error: "Could not load apps. Check your connection and refresh.",
    missing: "This app was not found", why: "Why Forge?",
    why1: "Lightweight apps", why2: "Free", why3: "Respects your privacy",
    win: "This app runs on Windows. Copy the link and open it on your computer.",
    copy: "Copy page link", share: "Share", copied: "Link copied",
    tiktok: "TikTok", other: "عربي", close: "Close", shot: "App screenshot",
    // auth & profile
    login: "Sign in", logout: "Sign out", profile: "Profile", admin: "Admin panel",
    signinTitle: "Sign in", signupTitle: "Create account",
    signinTab: "Sign in", signupTab: "Sign up",
    googleBtn: "Continue with Google", orEmail: "Or with email and password",
    nameLbl: "Display name", emailLbl: "Email", passLbl: "Password",
    forgot: "Forgot password", resetSent: "If this email is registered, a reset link has been sent",
    signedIn: "Welcome, ", signedOut: "Signed out",
    needAuthProfile: "Sign in to edit your profile",
    profileTitle: "Your Profile", changePhoto: "Change photo",
    uploading: "Uploading photo...", photoUploaded: "Photo uploaded — don't forget to save",
    photoUrlLbl: "Or paste a direct image URL (https://)", useLink: "Use",
    resetGoogle: "Reset Google photo", removePhoto: "Remove photo",
    save: "Save changes", saving: "Saving...", saved: "Profile saved",
    nameReq: "Name is required (1–40 chars)", urlHttps: "URL must start with https://",
    noImgbb: "Image upload isn't enabled in Admin settings yet. You can paste an https:// image URL instead.",
    imgbbFail: "Upload failed: ", notImage: "Unsupported image file",
    joined: "Forge member", accountNote: "Your name and photo appear next to your comments and replies for everyone.",
    // favorites, library & downloads
    library: "My Library", favorites: "Favorites", myDownloads: "Downloads", mySubmissions: "Submissions",
    favAdd: "Add to favorites", favRemove: "Remove from favorites",
    favAdded: "Added to favorites", favRemoved: "Removed from favorites",
    favLogin: "Sign in to save favorites",
    needAuthLibrary: "Sign in to view your favorites, downloads, and app submissions.",
    noFavorites: "No favorite apps yet. Tap the heart on any app.",
    noDownloads: "You haven't downloaded any apps yet.",
    noSubmissions: "You haven't submitted any apps yet. Try «Publish your app»!",
    downloadedVer: "Downloaded:", downloadedOn: "Date:",
    // updates bell
    updates: "Updates", noUpdates: "All your apps are up to date!",
    updateAvail: "Update available", updateBtn: "Update", updateRecorded: "New version recorded",
    // submissions
    submitApp: "Publish app", submitTitle: "Submit an App",
    submitNote: "Your submission will be reviewed by Forge admins before appearing in the store.",
    needAuthSubmit: "Sign in to submit your app to Forge.",
    subNameAr: "App name (Arabic) *", subNameEn: "App name (English, optional)",
    subShortAr: "Short description (Arabic) *", subShortEn: "Short description (English, optional)",
    subDescAr: "Full description (Arabic, optional)", subDescEn: "Full description (English, optional)",
    subCategory: "Category *", subVersion: "Version *", subSize: "Size (optional)",
    subUrl: "Download URL (https://) *",
    subIcon: "App icon (upload image)", subIconLink: "Or icon URL https://",
    subShots: "Screenshots (multiple allowed)", subShotLink: "Or screenshot URL https://",
    sendSub: "Submit for review", subSent: "Submission sent for review!",
    subReqErr: "Fill in the Arabic name, short description, and a valid https:// download URL.",
    subStatusPending: "Pending review", subStatusApproved: "Approved", subStatusRejected: "Rejected",
    rejectReason: "Reason:", viewApp: "Open app", cancelSub: "Delete request",
    cancelSubAsk: "Delete this pending submission?", subDeleted: "Submission deleted",
    publishedBy: "Published by:", imgWait: "Wait for images to finish uploading",
    // ratings
    ratingsTitle: "Ratings", ratingsWord: "ratings", noRatings: "No ratings yet",
    ratePrompt: "Tap a star to rate this app",
    yourRating: "Your rating:", rateSaved: "Thanks! Rating saved",
    rateUpdated: "Rating updated", rateLogin: "Sign in to rate this app",
    starOf: "stars out of 5",
    // comments
    commentsTitle: "Comments", writeComment: "Write a comment...",
    writeReply: "Write a reply...", send: "Post", reply: "Reply",
    delete: "Delete", cancel: "Cancel", confirmDelete: "Confirm delete",
    deleteCmtAsk: "Are you sure you want to delete this comment?",
    deleteWithRepliesAsk: "Delete this comment and all replies under it?",
    cmtAdded: "Comment posted", replyAdded: "Reply posted", cmtDeleted: "Comment deleted",
    cmtEmpty: "Write something first", cmtTooLong: "Comment is too long",
    noComments: "No comments yet. Be the first to comment!",
    loginToComment: "Sign in to post a comment or reply.",
    loginToReply: "Sign in to reply to this comment",
    deletedParent: "Original comment deleted",
    prev: "Previous", next: "Next", userFallback: "User",
    // downloads counter & static pages
    downloadsWord: "downloads", preparing: "Preparing...", secUnit: "s",
    dlStarted: "Download started",
    privacyTitle: "Privacy Policy", aboutTitle: "About Us", contactTitle: "Contact Us",
    copyEmail: "Copy email", emailCopied: "Email copied", sendEmail: "Email us",
    // errors
    errGeneric: "Error: ",
    errBadCred: "Wrong email or password",
    errBadEmail: "Invalid email address",
    errEmailUsed: "This email is already registered",
    errWeakPass: "Password is too short (min 6 characters)",
    errTooMany: "Too many attempts, please wait and try again",
    errUnauthDomain: "This domain is not in Firebase Authorized domains",
    errNotAllowed: "This sign-in method is not enabled in Firebase Console",
    errPopupClosed: "Google sign-in popup was closed",
    errPopupBlocked: "Popup was blocked by browser — allow popups and retry",
    errPerm: "Firestore denied the request — check your security rules",
    errNet: "Network error"
  }
};

const read = k => { try { return localStorage.getItem(k); } catch { return null; } };
let lang = read("forge-lang") === "en" ? "en" : "ar";
let apps = null, failed = false, featuredId = "", q = "", filter = "all", catFilter = "all";
let currentUser = null, myProfile = null, sharedImgbbKey = "", authReady = false;
let myDownloads = new Map(), mySubmissions = [];
let downloadCounts = new Map();
const downloadingIds = new Set();
let libTab = "favorites";
let menuOpen = false, notifOpen = false;
let activeAppId = null, activeViewKey = "";
let activeComments = [], activeMyRating = 0;
let replyOpenFor = null;
let detailUnsubs = [], myProfileUnsub = null, uploadKeyUnsub = null, downloadsUnsub = null, subsUnsub = null;
const userProfiles = new Map(), userUnsubs = new Map();

const $ = id => document.getElementById(id);
const t = k => T[lang][k];
const loc = (a, f) => (lang === "en" ? a[f + "En"] || a[f + "Ar"] : a[f + "Ar"] || a[f + "En"]) || "";
const list = (a, f) => { const v = loc(a, f); return Array.isArray(v) ? v : []; };
const norm = s => String(s || "").toLowerCase().replace(/[\u064B-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
const href = a => "#/app/" + encodeURIComponent(a.id);
const shareUrl = a => location.origin + location.pathname + "#/app/" + encodeURIComponent(a.id);
const getFavorites = () => (Array.isArray(myProfile?.favorites) ? myProfile.favorites : []);
const isFav = id => getFavorites().includes(id);

const auth = A.getAuth(app);
const db = F.getFirestore(app);

function authErr(e) {
  const map = {
    "auth/invalid-credential": "errBadCred",
    "auth/invalid-email": "errBadEmail",
    "auth/email-already-in-use": "errEmailUsed",
    "auth/weak-password": "errWeakPass",
    "auth/too-many-requests": "errTooMany",
    "auth/unauthorized-domain": "errUnauthDomain",
    "auth/operation-not-allowed": "errNotAllowed",
    "auth/popup-closed-by-user": "errPopupClosed",
    "auth/popup-blocked": "errPopupBlocked",
    "auth/network-request-failed": "errNet",
    "permission-denied": "errPerm"
  };
  return map[e?.code] ? t(map[e.code]) : t("errGeneric") + (e?.code || e?.message || "");
}
function toast(m) {
  const el = $("toast");
  el.textContent = m; el.hidden = false;
  clearTimeout(el._h); el._h = setTimeout(() => el.hidden = true, 2800);
}
const getImgbbKey = () => (sharedImgbbKey || read("forge-imgbb-key") || (window.IMGBB_KEY || "")).trim();
const getMyName = () => (myProfile?.displayName || currentUser?.displayName || (currentUser?.email || "").split("@")[0] || t("userFallback")).slice(0, 40);
const getMyPhoto = () => safeUrl(myProfile?.photoURL ?? currentUser?.photoURL ?? "");
const displayCat = a => {
  const cid = appCategory(a);
  return cid ? categoryLabel(cid, lang) : loc(a, "category");
};

// ==================== Downloads & Updates ====================
function getAvailableUpdates() {
  if (!currentUser || !apps || !myDownloads.size) return [];
  const out = [];
  for (const [appId, dl] of myDownloads.entries()) {
    const a = apps.find(x => x.id === appId);
    if (!a || a.status !== "available" || !a.version) continue;
    if (compareVersions(a.version, dl.version) > 0) {
      out.push({ app: a, oldVersion: dl.version || "—", newVersion: a.version });
    }
  }
  return out;
}

async function recordDownload(a, silent = false) {
  if (!currentUser || !a?.id) return;
  const ver = (a.version || "1.0.0").trim().slice(0, 40);
  try {
    await F.setDoc(F.doc(db, "users", currentUser.uid, "downloads", a.id), {
      appId: a.id,
      version: ver,
      downloadedAt: F.serverTimestamp()
    });
    if (!silent) toast(t("updateRecorded") + ": " + ver);
  } catch (e) { console.error("recordDownload", e); }
}

function renderNotifArea() {
  const box = $("notifArea"); if (!box) return;
  if (!currentUser) { notifOpen = false; box.replaceChildren(); return; }
  const updates = getAvailableUpdates();
  const btn = h("button", {
    type: "button",
    class: "notif-btn",
    "aria-label": t("updates"),
    "aria-expanded": String(notifOpen),
    onclick: e => { e.stopPropagation(); menuOpen = false; notifOpen = !notifOpen; renderAuthArea(); renderNotifArea(); }
  },
    icon("notifications"),
    updates.length > 0 && h("span", { class: "notif-badge" }, String(updates.length > 9 ? "9+" : updates.length)));

  const menu = notifOpen ? h("div", { class: "notif-menu", role: "menu", onclick: e => e.stopPropagation() },
    h("div", { class: "um-head" }, icon("update", "sm"), h("strong", {}, t("updates") + (updates.length ? " (" + updates.length + ")" : ""))),
    updates.length === 0
      ? h("p", { class: "notif-empty" }, t("noUpdates"))
      : h("div", { class: "notif-list" }, updates.map(u =>
        h("div", { class: "notif-item" },
          appIcon(u.app, "xs-icon"),
          h("div", { class: "notif-meta" },
            h("strong", {}, loc(u.app, "name")),
            h("small", { dir: "ltr" }, (u.oldVersion || "—") + " → " + u.newVersion)),
          h("button", { type: "button", class: "btn primary sm-btn", onclick: async () => {
            notifOpen = false; renderNotifArea();
            await recordDownload(u.app, false);
            location.hash = href(u.app);
          } }, icon("update", "sm"), t("updateBtn")))))) : null;

  box.replaceChildren(h("div", { class: "notif-wrap" }, btn, menu));
}

// ==================== Favorites ====================
async function toggleFavorite(appId, btnEl) {
  if (!currentUser) return openAuthModal(t("favLogin"));
  const adding = !isFav(appId);
  const nextFavs = adding
    ? [...new Set([...getFavorites(), appId])]
    : getFavorites().filter(x => x !== appId);
  // تحديث فوري للواجهة
  myProfile = { ...(myProfile || {}), favorites: nextFavs };
  if (btnEl) {
    btnEl.classList.toggle("is-fav", adding);
    btnEl.firstChild?.classList.toggle("fill", adding);
    btnEl.setAttribute("aria-pressed", String(adding));
    btnEl.setAttribute("aria-label", t(adding ? "favRemove" : "favAdd"));
  }
  try {
    const ref = F.doc(db, "users", currentUser.uid);
    const snap = await F.getDoc(ref);
    if (snap.exists()) {
      await F.updateDoc(ref, { favorites: adding ? F.arrayUnion(appId) : F.arrayRemove(appId) });
    } else {
      await F.setDoc(ref, {
        displayName: getMyName(),
        photoURL: getMyPhoto(),
        favorites: nextFavs,
        createdAt: F.serverTimestamp(),
        updatedAt: F.serverTimestamp()
      });
    }
    toast(t(adding ? "favAdded" : "favRemoved"));
    if (location.hash === "#/library" && libTab === "favorites") libraryView();
  } catch (e) {
    console.error("favorite failed", e);
    toast(authErr(e));
  }
}

function favButton(a, cls = "") {
  const on = isFav(a.id);
  return h("button", {
    type: "button",
    class: "fav-btn " + cls + (on ? " is-fav" : ""),
    "data-fav-id": a.id,
    "aria-label": t(on ? "favRemove" : "favAdd"),
    "aria-pressed": String(on),
    title: t(on ? "favRemove" : "favAdd"),
    onclick: e => { e.preventDefault(); e.stopPropagation(); toggleFavorite(a.id, e.currentTarget); }
  }, icon("favorite", on ? "fill" : ""));
}

function syncFavButtons() {
  document.querySelectorAll("[data-fav-id]").forEach(btn => {
    const on = isFav(btn.dataset.favId);
    btn.classList.toggle("is-fav", on);
    btn.firstChild?.classList.toggle("fill", on);
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", t(on ? "favRemove" : "favAdd"));
    btn.setAttribute("title", t(on ? "favRemove" : "favAdd"));
  });
}

// ==================== User Profiles & Auth ====================
async function ensureUserProfile(u) {
  if (!u) return;
  const ref = F.doc(db, "users", u.uid);
  try {
    const snap = await F.getDoc(ref);
    if (!snap.exists()) {
      const displayName = (u.displayName || (u.email || "").split("@")[0] || t("userFallback")).trim().slice(0, 40);
      const photoURL = safeUrl(u.photoURL || "");
      await F.setDoc(ref, {
        displayName,
        photoURL,
        favorites: [],
        createdAt: F.serverTimestamp(),
        updatedAt: F.serverTimestamp()
      });
    }
  } catch (e) { console.error("ensureUserProfile", e); }
}

function subscribeUserProfile(uid) {
  if (!uid || userUnsubs.has(uid)) return;
  const unsub = F.onSnapshot(F.doc(db, "users", uid), s => {
    if (s.exists()) {
      userProfiles.set(uid, s.data());
      if (activeAppId) refreshCommentsList();
    }
  }, () => {});
  userUnsubs.set(uid, unsub);
}

function authorInfo(c) {
  const live = c.uid ? userProfiles.get(c.uid) : null;
  return {
    name: live?.displayName || c.authorName || t("userFallback"),
    photo: live ? safeUrl(live.photoURL || "") : safeUrl(c.authorPhoto || "")
  };
}

function renderAuthArea() {
  const box = $("authArea"); if (!box) return;
  if (!currentUser) {
    menuOpen = false;
    box.replaceChildren(h("button", {
      type: "button",
      class: "auth-btn",
      onclick: () => openAuthModal()
    }, icon("login", "sm"), h("span", {}, t("login"))));
    return;
  }
  const name = getMyName();
  const photo = getMyPhoto();
  const pill = h("button", {
    type: "button",
    class: "user-pill",
    "aria-expanded": String(menuOpen),
    "aria-haspopup": "menu",
    onclick: e => { e.stopPropagation(); notifOpen = false; menuOpen = !menuOpen; renderNotifArea(); renderAuthArea(); }
  }, avatar(photo, name, "xs"), h("span", { class: "user-name" }, name));
  const menu = menuOpen ? h("div", { class: "user-menu", role: "menu", onclick: e => e.stopPropagation() },
    h("div", { class: "um-head" }, avatar(photo, name, "sm"), h("div", { class: "um-meta" }, h("strong", {}, name), h("small", { dir: "ltr" }, currentUser.email || ""))),
    h("a", { href: "#/profile", role: "menuitem", onclick: () => { menuOpen = false; renderAuthArea(); } }, icon("person", "sm"), t("profile")),
    h("a", { href: "#/library", role: "menuitem", onclick: () => { menuOpen = false; renderAuthArea(); } }, icon("bookmarks", "sm"), t("library")),
    h("a", { href: "#/submit", role: "menuitem", onclick: () => { menuOpen = false; renderAuthArea(); } }, icon("add_circle", "sm"), t("submitApp")),
    isOwner(currentUser) && h("a", { href: "admin.html", role: "menuitem" }, icon("settings", "sm"), t("admin")),
    h("button", { type: "button", role: "menuitem", class: "um-out", onclick: async () => {
      menuOpen = false;
      await A.signOut(auth);
      toast(t("signedOut"));
    } }, icon("logout", "sm"), t("logout"))) : null;
  box.replaceChildren(h("div", { class: "user-wrap" }, pill, menu));
}

document.addEventListener("click", () => {
  let changed = false;
  if (menuOpen) { menuOpen = false; changed = true; }
  if (notifOpen) { notifOpen = false; changed = true; }
  if (changed) { renderAuthArea(); renderNotifArea(); }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && (menuOpen || notifOpen)) {
    menuOpen = false; notifOpen = false;
    renderAuthArea(); renderNotifArea();
  }
});

function openAuthModal(reason = "", defaultMode = "signin") {
  const dlg = $("authDlg");
  let mode = defaultMode;
  const msg = h("p", { class: "msg" + (reason ? " info" : ""), role: "alert" }, reason);
  const nameIn = h("input", { class: "in", type: "text", autocomplete: "name", maxlength: "40", placeholder: t("nameLbl") });
  const emailIn = h("input", { class: "in", type: "email", autocomplete: "email", dir: "ltr", required: true });
  const passIn = h("input", { class: "in", type: "password", autocomplete: "current-password", dir: "ltr", required: true, minlength: "6" });
  const nameField = h("label", { class: "field" }, h("span", {}, t("nameLbl")), nameIn);
  const submitBtn = h("button", { type: "submit", class: "btn primary big-sm" }, icon("login"), t("signinTab"));
  const forgotBtn = h("button", { type: "button", class: "btn", onclick: async () => {
    const em = emailIn.value.trim();
    if (!em) { msg.className = "msg err"; msg.textContent = t("errBadEmail"); return; }
    try { await A.sendPasswordResetEmail(auth, em); msg.className = "msg ok"; msg.textContent = t("resetSent"); }
    catch (e) { msg.className = "msg err"; msg.textContent = authErr(e); }
  } }, icon("mail", "sm"), t("forgot"));
  const titleEl = h("h2", {}, icon("account_circle"), t("signinTitle"));
  const tabIn = h("button", { type: "button", class: "active" }, t("signinTab"));
  const tabUp = h("button", { type: "button" }, t("signupTab"));

  const setMode = m => {
    mode = m;
    tabIn.classList.toggle("active", m === "signin");
    tabUp.classList.toggle("active", m === "signup");
    titleEl.replaceChildren(icon("account_circle"), t(m === "signin" ? "signinTitle" : "signupTitle"));
    nameField.hidden = m === "signin";
    passIn.autocomplete = m === "signin" ? "current-password" : "new-password";
    submitBtn.replaceChildren(icon(m === "signin" ? "login" : "person"), t(m === "signin" ? "signinTab" : "signupTab"));
    forgotBtn.hidden = m === "signup";
    if (!reason) msg.textContent = "";
    reason = "";
  };
  tabIn.onclick = () => setMode("signin");
  tabUp.onclick = () => setMode("signup");

  const googleBtn = h("button", { type: "button", class: "btn primary big-sm google-btn", onclick: async () => {
    msg.textContent = ""; googleBtn.disabled = true;
    try {
      const cred = await A.signInWithPopup(auth, new A.GoogleAuthProvider());
      await ensureUserProfile(cred.user);
      dlg.close();
      toast(t("signedIn") + (cred.user.displayName || ""));
    } catch (e) { msg.className = "msg err"; msg.textContent = authErr(e); }
    finally { googleBtn.disabled = false; }
  } }, icon("account_circle"), t("googleBtn"));

  const form = h("form", { onsubmit: async e => {
    e.preventDefault();
    msg.textContent = ""; submitBtn.disabled = true;
    const em = emailIn.value.trim(), pw = passIn.value;
    try {
      if (mode === "signup") {
        const nm = nameIn.value.trim();
        if (!nm || nm.length > 40) { msg.className = "msg err"; msg.textContent = t("nameReq"); return; }
        const cred = await A.createUserWithEmailAndPassword(auth, em, pw);
        await A.updateProfile(cred.user, { displayName: nm }).catch(() => {});
        await F.setDoc(F.doc(db, "users", cred.user.uid), {
          displayName: nm,
          photoURL: "",
          favorites: [],
          createdAt: F.serverTimestamp(),
          updatedAt: F.serverTimestamp()
        });
        dlg.close();
        toast(t("signedIn") + nm);
      } else {
        const cred = await A.signInWithEmailAndPassword(auth, em, pw);
        await ensureUserProfile(cred.user);
        dlg.close();
        toast(t("signedIn") + (cred.user.displayName || em.split("@")[0]));
      }
    } catch (err) { msg.className = "msg err"; msg.textContent = authErr(err); }
    finally { submitBtn.disabled = false; }
  } },
    nameField,
    h("label", { class: "field" }, h("span", {}, t("emailLbl")), emailIn),
    h("label", { class: "field" }, h("span", {}, t("passLbl")), passIn),
    h("div", { class: "row" }, submitBtn, forgotBtn));

  dlg.replaceChildren(
    h("div", { class: "dlg-head" }, titleEl, h("button", { type: "button", class: "ib", "aria-label": t("close"), onclick: () => dlg.close() }, icon("close"))),
    msg,
    googleBtn,
    h("div", { class: "auth-sep" }, h("span", {}, t("orEmail"))),
    h("div", { class: "tabs compact" }, tabIn, tabUp),
    form);
  setMode(mode);
  if (!dlg.open) dlg.showModal();
}

function askConfirm(message, onYes) {
  const d = $("ask");
  d.replaceChildren(
    h("p", {}, message),
    h("div", { class: "row", style: "margin-top:16px" },
      h("button", { type: "button", class: "btn danger", onclick: () => { d.close(); onYes(); } }, icon("delete", "sm"), t("confirmDelete")),
      h("button", { type: "button", class: "btn", onclick: () => d.close() }, icon("close", "sm"), t("cancel"))));
  d.showModal();
}

// ==================== Store Views ====================
const chip = a => h("span", { class: "chip " + (a.status === "available" ? "available" : "dev") }, t(a.status === "available" ? "available" : "dev"));

const getContactEmail = () => (window.CONTACT_EMAIL || window.ADMIN_EMAIL || "").trim();

function parseSizeMB(raw) {
  if (raw == null || raw === "") return 0;
  const arabicDigits = "٠١٢٣٤٥٦٧٨٩";
  const normalized = String(raw).replace(/[٠-٩]/g, d => String(arabicDigits.indexOf(d))).replace(/,/g, ".").trim();
  const m = normalized.match(/(\d+(?:\.\d+)?)\s*(gb|g\.b|جيجا|ج\.ب|mb|m\.b|ميجا|م\.ب|kb|k\.b|كيلو|ك\.ب)?/i);
  if (!m) return 0;
  const val = parseFloat(m[1]);
  if (!Number.isFinite(val) || val <= 0) return 0;
  const unit = (m[2] || "mb").toLowerCase();
  if (/^(gb|g\.b|جيجا|ج\.ب)$/.test(unit)) return Math.round(val * 1024 * 10) / 10;
  if (/^(kb|k\.b|كيلو|ك\.ب)$/.test(unit)) return Math.max(0.1, Math.round((val / 1024) * 10) / 10);
  return Math.round(val * 10) / 10;
}

function downloadDelaySec(sizeMB) {
  if (sizeMB >= 10 && sizeMB <= 60) return 3;
  if (sizeMB > 60 && sizeMB <= 100) return 5;
  if (sizeMB > 100 && sizeMB <= 200) return 7;
  if (sizeMB > 200) return 7;
  return 3;
}

function syncDownloadCounts() {
  document.querySelectorAll(".dl-count[data-dl-id]").forEach(el => {
    const id = el.getAttribute("data-dl-id");
    const count = downloadCounts.get(id) ?? 0;
    const numEl = el.querySelector(".dl-num");
    if (numEl) numEl.textContent = String(count);
  });
}

function dlCountBadge(a, cls = "") {
  const count = downloadCounts.get(a.id) ?? 0;
  return h("span", {
    class: "dl-count" + (cls ? " " + cls : ""),
    "data-dl-id": a.id,
    "data-id": a.id,
    "aria-label": count + " " + t("downloadsWord")
  },
    h("span", { class: "dl-arrow", "aria-hidden": "true" }, "⬇"),
    h("span", { class: "dl-num" }, String(count)),
    h("span", { class: "dl-word" }, t("downloadsWord")));
}

async function incrementPublicDownload(appId) {
  if (!appId) return;
  try {
    await F.setDoc(F.doc(db, "downloads", appId), {
      count: F.increment(1)
    }, { merge: true });
  } catch (e) {
    console.error("downloads increment", e);
    toast(authErr(e));
  }
}

function triggerFileDownload(url) {
  const aEl = document.createElement("a");
  aEl.href = url;
  aEl.rel = "noopener";
  aEl.target = "_blank";
  aEl.style.display = "none";
  document.body.appendChild(aEl);
  aEl.click();
  aEl.remove();
}

function startTimedDownload(a, btn, compact) {
  const url = safeUrl(a.downloadUrl);
  if (!url || btn.disabled || downloadingIds.has(a.id)) return;
  const sizeMB = parseSizeMB(a.size);
  const totalSec = downloadDelaySec(sizeMB);

  downloadingIds.add(a.id);
  btn.disabled = true;
  btn.classList.add("is-loading");
  btn.setAttribute("aria-busy", "true");

  const bar = btn.querySelector(".dl-bar");
  const label = btn.querySelector(".dl-label");
  let remaining = totalSec;

  const paintLabel = sec => {
    label.replaceChildren(
      icon("download", compact ? "sm" : ""),
      t("preparing") + " " + sec + t("secUnit"));
  };
  if (bar) {
    bar.style.transition = "none";
    bar.style.width = "0%";
    void bar.offsetWidth;
    bar.style.transition = "width " + totalSec + "s linear";
    bar.style.width = "100%";
  }
  paintLabel(remaining);

  const timer = setInterval(async () => {
    remaining -= 1;
    if (remaining > 0) {
      paintLabel(remaining);
      return;
    }
    clearInterval(timer);
    triggerFileDownload(url);
    await Promise.allSettled([
      incrementPublicDownload(a.id),
      recordDownload(a, true)
    ]);
    label.replaceChildren(icon("check_circle", compact ? "sm" : ""), t("dlStarted"));
    toast(t("dlStarted"));
    setTimeout(() => {
      downloadingIds.delete(a.id);
      if (bar) {
        bar.style.transition = "none";
        bar.style.width = "0%";
      }
      btn.disabled = false;
      btn.classList.remove("is-loading");
      btn.removeAttribute("aria-busy");
      label.replaceChildren(icon("download", compact ? "sm" : ""), t("download"));
    }, 1500);
  }, 1000);
}

const dlButton = (a, compact = false) => {
  const url = safeUrl(a.downloadUrl);
  const sizeMB = parseSizeMB(a.size);
  const btnCls = compact ? "btn primary card-dl-btn dl-btn" : "btn primary big dl-btn";
  const btn = a.status === "available" && url
    ? h("button", {
      type: "button",
      class: btnCls,
      "data-id": a.id,
      "data-size": String(sizeMB),
      "data-url": url,
      onclick: e => {
        e.preventDefault();
        e.stopPropagation();
        startTimedDownload(a, btn, compact);
      }
    },
      h("span", { class: "dl-bar", "aria-hidden": "true" }),
      h("span", { class: "dl-label" }, icon("download", compact ? "sm" : ""), t("download")))
    : h("button", {
      type: "button",
      class: compact ? "btn card-dl-btn dl-btn" : "btn big dl-btn",
      "data-id": a.id,
      "data-size": String(sizeMB),
      "data-url": "",
      disabled: true
    }, icon("construction", compact ? "sm" : ""), t(compact ? "dev" : "soon"));

  return h("div", { class: "dl-wrap" + (compact ? " card-dl-wrap" : "") },
    btn,
    dlCountBadge(a));
};

// كارت برنامج مع عداد التحميلات المباشر وزر التحميل بالعد التنازلي
function card(a) {
  const cat = displayCat(a);
  const sizeMB = parseSizeMB(a.size);
  const url = safeUrl(a.downloadUrl);
  return h("article", {
    class: "card",
    "data-id": a.id,
    "data-size": String(sizeMB),
    "data-url": url
  },
    h("a", { class: "card-link", href: href(a), draggable: "false" },
      h("div", { class: "top" },
        appIcon(a, "sm-icon"),
        h("div", { class: "card-head" },
          h("h3", {}, loc(a, "name")),
          h("div", { class: "card-chips" },
            chip(a),
            cat && h("span", { class: "card-cat" }, cat)))),
      h("p", { class: "card-desc" }, loc(a, "short")),
      a.publisherName && h("div", { class: "card-pub" }, icon("person", "sm"), h("span", {}, a.publisherName)),
      h("div", { class: "card-foot" },
        ratingBadge(a),
        a.size && h("span", { class: "card-size" }, h("bdi", {}, a.size)))),
    favButton(a, "card-fav"),
    h("div", { class: "card-dl-row" }, dlButton(a, true)));
}

function setupCarousel(strip, prevBtn, nextBtn) {
  const isRtl = () => document.documentElement.dir === "rtl";
  const updateArrows = () => {
    const overflow = strip.scrollWidth > strip.clientWidth + 4;
    prevBtn.hidden = !overflow;
    nextBtn.hidden = !overflow;
    if (!overflow) return;
    const pos = Math.abs(strip.scrollLeft);
    const max = strip.scrollWidth - strip.clientWidth - 2;
    prevBtn.disabled = pos <= 2;
    nextBtn.disabled = pos >= max;
  };
  const step = dir => {
    const amount = Math.max(220, Math.round(strip.clientWidth * 0.75));
    const sign = isRtl() ? -dir : dir;
    strip.scrollBy({ left: sign * amount, behavior: "smooth" });
  };
  prevBtn.onclick = () => step(-1);
  nextBtn.onclick = () => step(1);
  strip.addEventListener("scroll", updateArrows, { passive: true });
  new ResizeObserver(updateArrows).observe(strip);

  strip.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse" || e.button !== 0 || e.target.closest(".fav-btn")) return;
    let moved = false;
    const startX = e.clientX;
    const startScroll = strip.scrollLeft;
    strip.classList.add("grabbing");
    const onMove = ev => {
      const dx = ev.clientX - startX;
      if (Math.abs(dx) > 6) moved = true;
      if (moved) strip.scrollLeft = startScroll - dx;
    };
    const onStop = () => {
      removeEventListener("pointermove", onMove);
      removeEventListener("pointerup", onStop);
      removeEventListener("pointercancel", onStop);
      strip.classList.remove("grabbing");
      if (moved) {
        const blockClick = ev => { ev.preventDefault(); ev.stopPropagation(); };
        strip.addEventListener("click", blockClick, { capture: true, once: true });
        setTimeout(() => strip.removeEventListener("click", blockClick, { capture: true }), 50);
      }
    };
    addEventListener("pointermove", onMove);
    addEventListener("pointerup", onStop);
    addEventListener("pointercancel", onStop);
  });
  requestAnimationFrame(updateArrows);
}

function matchesSearch(a, rawQ) {
  const needle = norm(rawQ.trim());
  if (!needle) return true;
  const hay = norm([a.nameAr, a.nameEn, a.shortAr, a.shortEn, a.descAr, a.descEn, a.publisherName].filter(Boolean).join(" "));
  return hay.includes(needle);
}

function results() {
  const box = $("results"); if (!box) return;
  if (failed) return box.replaceChildren(h("p", { class: "empty" }, t("error")));
  if (!apps) return box.replaceChildren(h("p", { class: "empty" }, t("loading")));
  const found = apps.filter(a =>
    (filter === "all" || a.status === filter)
    && (catFilter === "all" || appCategory(a) === catFilter)
    && matchesSearch(a, q));
  if (!found.length) return box.replaceChildren(h("p", { class: "empty" }, t("none")));

  const strip = h("div", { class: "strip", role: "region", "aria-label": t("apps") }, found.map(card));
  const prevBtn = h("button", { type: "button", class: "car-btn prev", "aria-label": t("prev") },
    icon(lang === "ar" ? "chevron_right" : "chevron_left"));
  const nextBtn = h("button", { type: "button", class: "car-btn next", "aria-label": t("next") },
    icon(lang === "ar" ? "chevron_left" : "chevron_right"));
  box.replaceChildren(h("div", { class: "carousel-wrap" }, prevBtn, strip, nextBtn));
  setupCarousel(strip, prevBtn, nextBtn);
}

function hero() {
  const a = apps && (apps.find(x => x.id === featuredId) || apps.find(x => x.status === "available"));
  if (!a || q) return null;
  const shot = (a.images || []).find(safeUrl);
  const sizeMB = parseSizeMB(a.size);
  const url = safeUrl(a.downloadUrl);
  return h("section", {
    class: "hero" + (shot ? "" : " noshot"),
    "data-id": a.id,
    "data-size": String(sizeMB),
    "data-url": url
  },
    h("div", {},
      h("div", { class: "tag" }, icon("star", "sm fill active"), t("featured"), ratingBadge(a, "hero-rb")),
      h("div", { class: "row" }, appIcon(a, "lg"), h("h1", {}, loc(a, "name"))),
      h("p", {}, loc(a, "short")),
      h("div", { class: "row" }, dlButton(a), h("a", { class: "btn", href: href(a) }, icon("info"), t("details")))),
    shot && h("img", { class: "shot", src: shot, alt: t("shot") }));
}

function home() {
  const catTabs = h("div", { class: "tabs cat-tabs", id: "apps" },
    [{ id: "all", ar: t("all"), en: t("all") }, ...CATEGORIES].map(c =>
      h("button", {
        type: "button",
        class: c.id === catFilter ? "active" : "",
        "aria-pressed": String(c.id === catFilter),
        onclick: e => {
          catFilter = c.id;
          for (const b of catTabs.children) { b.classList.toggle("active", b === e.currentTarget); b.setAttribute("aria-pressed", String(b === e.currentTarget)); }
          results();
        }
      }, lang === "en" ? c.en : c.ar)));

  const statusTabs = h("div", { class: "tabs status-tabs" }, ["all", "available", "dev"].map(k =>
    h("button", {
      type: "button",
      class: k === filter ? "active" : "",
      "aria-pressed": String(k === filter),
      onclick: e => {
        filter = k;
        for (const b of statusTabs.children) { b.classList.toggle("active", b === e.currentTarget); b.setAttribute("aria-pressed", String(b === e.currentTarget)); }
        results();
      }
    }, t(k))));

  const publishCta = h("button", {
    type: "button",
    class: "btn primary sm-btn",
    onclick: () => currentUser ? (location.hash = "#/submit") : openAuthModal(t("needAuthSubmit"))
  }, icon("publish", "sm"), t("submitApp"));

  $("view").replaceChildren(
    h("div", { id: "hero" }, hero()),
    h("div", { class: "filters-bar" }, catTabs, h("div", { class: "filters-sub" }, statusTabs, publishCta)),
    h("div", { id: "results" }),
    h("section", { class: "why" }, h("h2", {}, t("why")), h("ul", {},
      [["bolt", "why1"], ["money_off", "why2"], ["shield", "why3"]].map(([i, k]) => h("li", {}, icon(i), t(k))))));
  results();
}

// ==================== My Library Page (#/library) ====================
function libraryView() {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  if (!authReady) return view.replaceChildren(h("p", { class: "empty" }, t("loading")));
  if (!currentUser) {
    return view.replaceChildren(h("section", { class: "panel profile-panel empty-auth" },
      icon("bookmarks", "xl"),
      h("h1", {}, t("library")),
      h("p", { class: "msg" }, t("needAuthLibrary")),
      h("div", { class: "row", style: "justify-content:center" },
        h("button", { type: "button", class: "btn primary", onclick: () => openAuthModal(t("needAuthLibrary")) }, icon("login"), t("login")),
        back)));
  }

  const favIds = getFavorites();
  const favApps = (apps || []).filter(a => favIds.includes(a.id));
  const dlList = [...myDownloads.values()].sort((a, b) => {
    const ta = a.downloadedAt?.toMillis ? a.downloadedAt.toMillis() : 0;
    const tb = b.downloadedAt?.toMillis ? b.downloadedAt.toMillis() : 0;
    return tb - ta;
  });

  const tabs = h("div", { class: "tabs compact" },
    [["favorites", "favorites", favApps.length], ["downloads", "myDownloads", dlList.length], ["submissions", "mySubmissions", mySubmissions.length]].map(([id, k, cnt]) =>
      h("button", {
        type: "button",
        class: libTab === id ? "active" : "",
        onclick: () => { libTab = id; libraryView(); }
      }, t(k) + " (" + cnt + ")")));

  let body;
  if (libTab === "favorites") {
    body = !favApps.length
      ? h("p", { class: "empty" }, t("noFavorites"))
      : h("div", { class: "lib-grid" }, favApps.map(card));
  } else if (libTab === "downloads") {
    body = !dlList.length
      ? h("p", { class: "empty" }, t("noDownloads"))
      : h("div", { class: "lib-list" }, dlList.map(dl => {
        const a = apps?.find(x => x.id === dl.appId);
        if (!a) return null;
        const hasUpdate = a.status === "available" && a.version && compareVersions(a.version, dl.version) > 0;
        return h("div", { class: "lib-item" },
          appIcon(a, "sm-icon"),
          h("div", { class: "lib-info" },
            h("strong", {}, loc(a, "name")),
            h("div", { class: "meta" },
              h("span", {}, t("downloadedVer") + " ", h("bdi", {}, dl.version || "—")),
              h("span", {}, t("downloadedOn") + " " + timeAgo(dl.downloadedAt, lang)),
              hasUpdate && h("span", { class: "chip available" }, t("updateAvail") + ": " + a.version))),
          h("div", { class: "row" },
            hasUpdate && h("button", { type: "button", class: "btn primary sm-btn", onclick: async () => {
              await recordDownload(a, false);
              location.hash = href(a);
            } }, icon("update", "sm"), t("updateBtn")),
            h("a", { class: "btn sm-btn", href: href(a) }, icon("info", "sm"), t("details"))));
      }).filter(Boolean));
  } else {
    body = !mySubmissions.length
      ? h("div", { class: "empty" },
        h("p", {}, t("noSubmissions")),
        h("a", { class: "btn primary sm-btn", href: "#/submit", style: "margin-top:12px" }, icon("publish", "sm"), t("submitApp")))
      : h("div", { class: "lib-list" }, mySubmissions.map(s => {
        const statusCls = s.status === "approved" ? "available" : s.status === "rejected" ? "rejected" : "dev";
        const statusTxt = s.status === "approved" ? t("subStatusApproved") : s.status === "rejected" ? t("subStatusRejected") : t("subStatusPending");
        return h("div", { class: "lib-item" },
          appIcon(s, "sm-icon"),
          h("div", { class: "lib-info" },
            h("div", { class: "row", style: "gap:8px" },
              h("strong", {}, loc(s, "name")),
              h("span", { class: "chip " + statusCls }, statusTxt)),
            h("div", { class: "meta" },
              categoryLabel(s.category, lang) && h("span", {}, categoryLabel(s.category, lang)),
              s.version && h("span", {}, h("bdi", {}, s.version)),
              h("span", {}, timeAgo(s.createdAt, lang))),
            s.status === "rejected" && s.rejectionReason && h("p", { class: "msg err small-note", style: "margin:4px 0 0" }, t("rejectReason") + " " + s.rejectionReason)),
          h("div", { class: "row" },
            s.status === "approved" && s.approvedAppId && h("a", { class: "btn primary sm-btn", href: "#/app/" + encodeURIComponent(s.approvedAppId) }, icon("info", "sm"), t("viewApp")),
            s.status === "pending" && h("button", { type: "button", class: "btn danger sm-btn", onclick: () => {
              askConfirm(t("cancelSubAsk"), async () => {
                try { await F.deleteDoc(F.doc(db, "submissions", s.id)); toast(t("subDeleted")); }
                catch (e) { toast(authErr(e)); }
              });
            } }, icon("delete", "sm"), t("cancelSub"))));
      }));
  }

  view.replaceChildren(h("section", { class: "panel lib-panel" },
    h("div", { class: "profile-head" },
      h("h1", {}, icon("bookmarks"), t("library")),
      h("div", { class: "row" },
        h("a", { class: "btn primary sm-btn", href: "#/submit" }, icon("publish", "sm"), t("submitApp")),
        back)),
    tabs,
    body));
}

// ==================== Submit App Page (#/submit) ====================
function submitView() {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  if (!authReady) return view.replaceChildren(h("p", { class: "empty" }, t("loading")));
  if (!currentUser) {
    return view.replaceChildren(h("section", { class: "panel profile-panel empty-auth" },
      icon("publish", "xl"),
      h("h1", {}, t("submitTitle")),
      h("p", { class: "msg" }, t("needAuthSubmit")),
      h("div", { class: "row", style: "justify-content:center" },
        h("button", { type: "button", class: "btn primary", onclick: () => openAuthModal(t("needAuthSubmit")) }, icon("login"), t("login")),
        back)));
  }

  let iconUrl = "", images = [], busy = 0;
  const f = {};
  const field = (label, input) => h("label", { class: "field" }, h("span", {}, label), input);
  const inp = (props = {}) => h("input", { class: "in", ...props });
  const input = (k, label, props = {}, area = false) => {
    f[k] = h(area ? "textarea" : "input", { class: "in", ...props });
    return field(label, f[k]);
  };
  f.category = h("select", { class: "in" }, CATEGORIES.map(c => h("option", { value: c.id }, lang === "en" ? c.en : c.ar)));
  f.version = inp({ type: "text", dir: "ltr", value: "v1.0.0", placeholder: "v1.0.0", maxlength: "30" });
  const msg = h("p", { class: "msg", role: "alert" });
  const iconBox = h("div", { class: "thumbs" });
  const thumbs = h("div", { class: "thumbs" });
  const submitBtn = h("button", { type: "submit", class: "btn primary" }, icon("publish"), t("sendSub"));
  const say = (m, err = false) => { msg.textContent = m; msg.className = "msg" + (err ? " err" : ""); };
  const small = (ic, label, fn) => h("button", { type: "button", class: "ib", "aria-label": label, onclick: fn }, icon(ic));

  const draw = () => {
    iconBox.replaceChildren(...(iconUrl ? [h("div", { class: "thumb" }, h("img", { src: iconUrl, alt: "" }),
      h("div", { class: "row" }, small("delete", t("delete"), () => { iconUrl = ""; draw(); })))] : []));
    thumbs.replaceChildren(...images.map((u, i) => h("div", { class: "thumb" }, h("img", { src: u, alt: "" }),
      h("div", { class: "row" }, small("delete", t("delete"), () => { images.splice(i, 1); draw(); })))));
  };

  const picker = (max, multiple, done, previewBox) => h("input", {
    type: "file", class: "in", accept: "image/*", multiple,
    onchange: async e => {
      const files = [...e.target.files]; e.target.value = "";
      const key = getImgbbKey();
      if (!key) return say(t("noImgbb"), true);
      for (const file of files) {
        busy++; submitBtn.disabled = true; let temp;
        try {
          const data = await shrink(file, max);
          temp = h("div", { class: "thumb" }, h("img", { src: data, alt: "" }), h("small", {}, t("uploading")));
          previewBox.append(temp);
          say(t("uploading"));
          const url = await uploadToImgbb(data, key);
          done(url);
          say(t("photoUploaded"));
          draw();
        } catch (err) {
          temp?.remove();
          say(err.name === "EncodingError" ? t("notImage") : t("imgbbFail") + err.message, true);
        } finally { busy--; submitBtn.disabled = busy > 0; }
      }
    }
  });

  const paste = (label, add) => {
    const i = inp({ type: "url", dir: "ltr", placeholder: "https://..." });
    return field(label, h("div", { class: "row" }, i, h("button", { type: "button", class: "btn sm-btn", onclick: () => {
      if (!safeUrl(i.value.trim())) return say(t("urlHttps"), true);
      add(i.value.trim()); i.value = ""; say(""); draw();
    } }, icon("link", "sm"), t("useLink"))));
  };

  const form = h("form", { novalidate: true, onsubmit: async e => {
    e.preventDefault();
    if (busy > 0) return say(t("imgWait"), true);
    const v = k => (f[k]?.value || "").trim();
    const nameAr = v("nameAr"), shortAr = v("shortAr"), downloadUrl = v("downloadUrl");
    if (!nameAr || !shortAr || !safeUrl(downloadUrl)) return say(t("subReqErr"), true);
    if (iconUrl && !safeUrl(iconUrl)) return say(t("urlHttps"), true);
    const catId = f.category.value;
    submitBtn.disabled = true;
    try {
      await F.addDoc(F.collection(db, "submissions"), {
        uid: currentUser.uid,
        publisherName: getMyName().slice(0, 40),
        status: "pending",
        nameAr: nameAr.slice(0, 80),
        nameEn: (v("nameEn") || nameAr).slice(0, 80),
        shortAr: shortAr.slice(0, 200),
        shortEn: (v("shortEn") || shortAr).slice(0, 200),
        descAr: v("descAr").slice(0, 2000),
        descEn: v("descEn").slice(0, 2000),
        category: catId,
        version: (v("version") || "v1.0.0").slice(0, 30),
        size: v("size").slice(0, 30),
        downloadUrl,
        icon: iconUrl,
        images: images.slice(0, 8),
        createdAt: F.serverTimestamp()
      });
      toast(t("subSent"));
      libTab = "submissions";
      location.hash = "#/library";
    } catch (err) {
      console.error("submit failed", err);
      say(authErr(err), true);
    } finally { submitBtn.disabled = false; }
  } },
    h("div", { class: "two" },
      input("nameAr", t("subNameAr"), { maxlength: "80", required: true }),
      input("nameEn", t("subNameEn"), { dir: "ltr", maxlength: "80" }),
      input("shortAr", t("subShortAr"), { maxlength: "200", required: true }),
      input("shortEn", t("subShortEn"), { dir: "ltr", maxlength: "200" }),
      input("descAr", t("subDescAr"), { maxlength: "2000" }, true),
      input("descEn", t("subDescEn"), { dir: "ltr", maxlength: "2000" }, true),
      field(t("subCategory"), f.category),
      field(t("subVersion"), f.version),
      input("size", t("subSize"), { dir: "ltr", placeholder: "15 MB", maxlength: "30" }),
      input("downloadUrl", t("subUrl"), { dir: "ltr", type: "url", placeholder: "https://github.com/...", required: true })),
    !getImgbbKey() && h("p", { class: "msg small-note" }, t("noImgbb")),
    field(t("subIcon"), picker(256, false, u => iconUrl = u, iconBox)),
    paste(t("subIconLink"), u => iconUrl = u),
    iconBox,
    field(t("subShots"), picker(1280, true, u => { if (images.length < 8) images.push(u); }, thumbs)),
    paste(t("subShotLink"), u => { if (images.length < 8) images.push(u); }),
    thumbs,
    msg,
    h("div", { class: "row", style: "margin-top:12px" }, submitBtn, back));

  view.replaceChildren(h("section", { class: "panel lib-panel" },
    h("div", { class: "profile-head" },
      h("h1", {}, icon("publish"), t("submitTitle")),
      back),
    h("p", { class: "msg" }, t("submitNote")),
    form));
}

// ==================== Profile Page ====================
function profileView() {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  if (!authReady) return view.replaceChildren(h("p", { class: "empty" }, t("loading")));
  if (!currentUser) {
    return view.replaceChildren(h("section", { class: "panel profile-panel empty-auth" },
      icon("account_circle", "xl"),
      h("h1", {}, t("profileTitle")),
      h("p", { class: "msg" }, t("needAuthProfile")),
      h("div", { class: "row", style: "justify-content:center" },
        h("button", { type: "button", class: "btn primary", onclick: () => openAuthModal(t("needAuthProfile")) }, icon("login"), t("login")),
        back)));
  }

  let draftPhoto = getMyPhoto();
  let uploading = false;
  const googlePhoto = safeUrl(currentUser.providerData?.find(p => p.providerId === "google.com")?.photoURL || "");
  const nameIn = h("input", { class: "in", type: "text", maxlength: "40", value: getMyName(), required: true });
  const linkIn = h("input", { class: "in", type: "url", dir: "ltr", placeholder: "https://..." });
  const msg = h("p", { class: "msg", role: "alert" });
  const avatarSlot = h("div", { class: "profile-avatar-slot" });
  const saveBtn = h("button", { type: "submit", class: "btn primary" }, icon("check_circle"), t("save"));
  const resetGoogleBtn = h("button", { type: "button", class: "btn", onclick: () => { draftPhoto = googlePhoto; drawAvatar(); } }, icon("account_circle", "sm"), t("resetGoogle"));
  const removeBtn = h("button", { type: "button", class: "btn danger", onclick: () => { draftPhoto = ""; drawAvatar(); } }, icon("delete", "sm"), t("removePhoto"));

  const say = (m, cls = "") => { msg.textContent = m; msg.className = "msg " + cls; };
  const drawAvatar = () => {
    avatarSlot.replaceChildren(avatar(draftPhoto, nameIn.value.trim() || getMyName(), "lg"));
    resetGoogleBtn.hidden = !googlePhoto || draftPhoto === googlePhoto;
    removeBtn.hidden = !draftPhoto;
  };
  nameIn.addEventListener("input", drawAvatar);

  const fileIn = h("input", { type: "file", accept: "image/*", hidden: true, onchange: async e => {
    const file = e.target.files?.[0]; e.target.value = "";
    if (!file) return;
    const key = getImgbbKey();
    if (!key) return say(t("noImgbb"), "err");
    uploading = true; saveBtn.disabled = true; say(t("uploading"));
    try {
      const dataUrl = await shrink(file, 256);
      const url = await uploadToImgbb(dataUrl, key);
      draftPhoto = url;
      drawAvatar();
      say(t("photoUploaded"), "ok");
    } catch (err) {
      if (err.message === "NO_IMGBB_KEY") say(t("noImgbb"), "err");
      else if (err.name === "EncodingError") say(t("notImage"), "err");
      else say(t("imgbbFail") + err.message, "err");
    } finally { uploading = false; saveBtn.disabled = false; }
  } });

  const uploadBtn = h("button", { type: "button", class: "btn", onclick: () => fileIn.click() }, icon("upload", "sm"), t("changePhoto"));

  const form = h("form", { novalidate: true, onsubmit: async e => {
    e.preventDefault();
    if (uploading) return;
    const nm = nameIn.value.trim();
    if (!nm || nm.length > 40) return say(t("nameReq"), "err");
    if (draftPhoto && !safeUrl(draftPhoto)) return say(t("urlHttps"), "err");
    saveBtn.disabled = true;
    say(t("saving"));
    try {
      const ref = F.doc(db, "users", currentUser.uid);
      const snap = await F.getDoc(ref);
      const payload = { displayName: nm, photoURL: draftPhoto, updatedAt: F.serverTimestamp() };
      if (!snap.exists()) { payload.createdAt = F.serverTimestamp(); payload.favorites = []; }
      await F.setDoc(ref, payload, { merge: true });
      await A.updateProfile(currentUser, { displayName: nm, photoURL: draftPhoto || "" }).catch(() => {});
      myProfile = { ...(myProfile || {}), displayName: nm, photoURL: draftPhoto };
      userProfiles.set(currentUser.uid, myProfile);
      renderAuthArea();
      say(t("saved"), "ok");
      toast(t("saved"));
    } catch (err) {
      console.error(err);
      say(authErr(err), "err");
    } finally { saveBtn.disabled = false; }
  } },
    h("div", { class: "profile-top" },
      avatarSlot,
      h("div", { class: "profile-actions" },
        h("div", { class: "row" }, uploadBtn, fileIn, resetGoogleBtn, removeBtn),
        !getImgbbKey() && h("p", { class: "msg small-note" }, t("noImgbb")))),
    h("label", { class: "field" }, h("span", {}, t("photoUrlLbl")),
      h("div", { class: "row" }, linkIn, h("button", { type: "button", class: "btn", onclick: () => {
        const u = linkIn.value.trim();
        if (!safeUrl(u)) return say(t("urlHttps"), "err");
        draftPhoto = u; linkIn.value = ""; say(""); drawAvatar();
      } }, icon("link", "sm"), t("useLink")))),
    h("label", { class: "field" }, h("span", {}, t("nameLbl")), nameIn),
    h("p", { class: "msg small-note" }, t("accountNote")),
    msg,
    h("div", { class: "row" }, saveBtn, back));

  view.replaceChildren(h("section", { class: "panel profile-panel" },
    h("div", { class: "profile-head" },
      h("h1", {}, icon("person"), t("profileTitle")),
      h("span", { class: "chip available" }, t("joined"))),
    currentUser.email && h("p", { class: "msg", dir: "ltr", style: "margin-top:0" }, currentUser.email),
    form));
  drawAvatar();
}

// ==================== Ratings & Comments ====================
function clearDetailSubs() {
  detailUnsubs.forEach(f => f());
  detailUnsubs = [];
  activeAppId = null;
  activeComments = [];
  activeMyRating = 0;
  replyOpenFor = null;
}

async function submitRating(appId, val) {
  if (!currentUser) return openAuthModal(t("rateLogin"));
  const wasRated = activeMyRating > 0;
  const appRef = F.doc(db, "apps", appId);
  const rateRef = F.doc(db, "apps", appId, "ratings", currentUser.uid);
  try {
    await F.runTransaction(db, async tx => {
      const appSnap = await tx.get(appRef);
      if (!appSnap.exists()) throw new Error("APP_MISSING");
      const rateSnap = await tx.get(rateRef);
      const data = appSnap.data();
      let count = Number(data.ratingCount) || 0;
      let sum = Number(data.ratingSum) || 0;
      if (rateSnap.exists()) {
        const oldVal = Number(rateSnap.data().value) || 0;
        sum = sum - oldVal + val;
      } else {
        count += 1;
        sum += val;
      }
      const avg = count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
      tx.set(rateRef, { uid: currentUser.uid, value: val, updatedAt: F.serverTimestamp() });
      tx.update(appRef, { ratingCount: count, ratingSum: sum, ratingAvg: avg });
    });
    activeMyRating = val;
    toast(t(wasRated ? "rateUpdated" : "rateSaved"));
    refreshRatingBox();
  } catch (e) {
    console.error("rating failed", e);
    toast(authErr(e));
  }
}

function buildRatingContent(a) {
  const { text, count } = ratingStats(a);
  let hover = 0;
  const starBtns = [1, 2, 3, 4, 5].map(n => {
    const b = h("button", {
      type: "button",
      class: "star-btn",
      "aria-label": n + " " + t("starOf"),
      onpointerenter: () => { hover = n; paint(); },
      onpointerleave: () => { hover = 0; paint(); },
      onclick: () => submitRating(a.id, n)
    }, icon("star", "star-lg"));
    return b;
  });
  const paint = () => {
    const active = hover || activeMyRating;
    starBtns.forEach((b, i) => {
      const ic = b.firstChild;
      const on = i + 1 <= active;
      ic.classList.toggle("fill", on);
      ic.classList.toggle("star-on", on);
      b.setAttribute("aria-pressed", String(i + 1 === activeMyRating));
    });
  };
  paint();

  const summary = h("div", { class: "rate-summary" },
    h("span", { class: "rate-big", dir: "ltr" }, count > 0 ? text : "—"),
    h("div", {},
      h("div", { class: "rate-static-stars", dir: "ltr", "aria-hidden": "true" },
        [1, 2, 3, 4, 5].map(n => icon("star", "sm" + (n <= Math.round(Number(text)) && count > 0 ? " fill star-on" : "")))),
      h("div", { class: "rate-sub" }, count > 0 ? "(" + count + " " + t("ratingsWord") + ")" : t("noRatings"))));

  const hint = currentUser
    ? (activeMyRating > 0 ? t("yourRating") + " " + activeMyRating + " / 5" : t("ratePrompt"))
    : t("rateLogin");

  return [
    summary,
    h("div", { class: "rate-pick" },
      h("div", { class: "stars-row", dir: "ltr", role: "group", "aria-label": t("ratePrompt") }, starBtns),
      h("span", { class: "rate-hint" }, hint))
  ];
}

function refreshRatingBox() {
  if (!activeAppId) return;
  const a = apps?.find(x => x.id === activeAppId);
  if (!a) return;
  const box = $("ratingBox");
  if (box) box.replaceChildren(...buildRatingContent(a));
  const headBadge = $("detailRatingBadge");
  if (headBadge) headBadge.replaceWith(Object.assign(ratingBadge(a), { id: "detailRatingBadge" }));
}

async function postComment(appId, text, parentId = null) {
  if (!currentUser) { openAuthModal(t(parentId ? "loginToReply" : "loginToComment")); return false; }
  const clean = text.trim();
  if (!clean) { toast(t("cmtEmpty")); return false; }
  if (clean.length > MAX_COMMENT) { toast(t("cmtTooLong")); return false; }
  try {
    await F.addDoc(F.collection(db, "apps", appId, "comments"), {
      uid: currentUser.uid,
      text: clean,
      parentId: parentId || null,
      authorName: getMyName().slice(0, 60),
      authorPhoto: getMyPhoto(),
      createdAt: F.serverTimestamp()
    });
    toast(t(parentId ? "replyAdded" : "cmtAdded"));
    return true;
  } catch (e) {
    console.error("comment failed", e);
    toast(authErr(e));
    return false;
  }
}

async function deleteComment(appId, c, replies = []) {
  const admin = isOwner(currentUser);
  const msg = admin && !c.parentId && replies.length > 0 ? t("deleteWithRepliesAsk") : t("deleteCmtAsk");
  askConfirm(msg, async () => {
    try {
      if (admin && !c.parentId && replies.length > 0) {
        const batch = F.writeBatch(db);
        batch.delete(F.doc(db, "apps", appId, "comments", c.id));
        for (const r of replies) batch.delete(F.doc(db, "apps", appId, "comments", r.id));
        await batch.commit();
      } else {
        await F.deleteDoc(F.doc(db, "apps", appId, "comments", c.id));
      }
      toast(t("cmtDeleted"));
    } catch (e) {
      console.error("delete failed", e);
      toast(authErr(e));
    }
  });
}

function makeCommentNode(appId, c, isReply, childReplies = []) {
  const info = authorInfo(c);
  const canDel = currentUser && (currentUser.uid === c.uid || isOwner(currentUser));
  const acts = h("div", { class: "cmt-acts" },
    !isReply && h("button", { type: "button", class: "cmt-act", onclick: () => {
      if (!currentUser) return openAuthModal(t("loginToReply"));
      replyOpenFor = replyOpenFor === c.id ? null : c.id;
      refreshCommentsList();
    } }, icon("reply", "sm"), t("reply")),
    canDel && h("button", { type: "button", class: "cmt-act danger", onclick: () => deleteComment(appId, c, childReplies) }, icon("delete", "sm"), t("delete")));

  const node = h("div", { class: "cmt" + (isReply ? " reply" : "") },
    avatar(info.photo, info.name, isReply ? "xs" : "sm"),
    h("div", { class: "cmt-body" },
      h("div", { class: "cmt-head" },
        h("strong", { class: "cmt-author" }, info.name),
        h("span", { class: "cmt-time" }, timeAgo(c.createdAt, lang))),
      h("p", { class: "cmt-text" }, c.text),
      acts));

  if (!isReply && replyOpenFor === c.id && currentUser) {
    const ta = h("textarea", { class: "in cmt-ta", rows: "2", maxlength: String(MAX_COMMENT), placeholder: t("writeReply") });
    const cnt = h("span", { class: "char-cnt", dir: "ltr" }, "0 / " + MAX_COMMENT);
    ta.addEventListener("input", () => cnt.textContent = ta.value.length + " / " + MAX_COMMENT);
    const sendBtn = h("button", { type: "submit", class: "btn primary sm-btn" }, icon("send", "sm flip"), t("send"));
    const cancelBtn = h("button", { type: "button", class: "btn sm-btn", onclick: () => { replyOpenFor = null; refreshCommentsList(); } }, t("cancel"));
    const rForm = h("form", { class: "reply-form", onsubmit: async e => {
      e.preventDefault();
      sendBtn.disabled = true;
      const ok = await postComment(appId, ta.value, c.id);
      sendBtn.disabled = false;
      if (ok) { replyOpenFor = null; refreshCommentsList(); }
    } },
      ta,
      h("div", { class: "cmt-form-foot" }, cnt, h("div", { class: "row" }, cancelBtn, sendBtn)));
    node.querySelector(".cmt-body").append(rForm);
    requestAnimationFrame(() => ta.focus());
  }
  return node;
}

function refreshCommentsList() {
  const listEl = $("commentsList");
  const countEl = $("commentsCount");
  if (!listEl || !activeAppId) return;
  if (countEl) countEl.textContent = activeComments.length ? "(" + activeComments.length + ")" : "";

  if (!activeComments.length) {
    listEl.replaceChildren(h("p", { class: "empty cmt-empty" }, t("noComments")));
    return;
  }

  const tsVal = c => c.createdAt?.toMillis ? c.createdAt.toMillis() : Date.now();
  const topIds = new Set(activeComments.filter(c => !c.parentId).map(c => c.id));
  const topLevel = activeComments.filter(c => !c.parentId).sort((a, b) => tsVal(b) - tsVal(a));
  const repliesByParent = new Map();
  for (const c of activeComments) {
    if (c.parentId) {
      if (!repliesByParent.has(c.parentId)) repliesByParent.set(c.parentId, []);
      repliesByParent.get(c.parentId).push(c);
    }
  }
  for (const arr of repliesByParent.values()) arr.sort((a, b) => tsVal(a) - tsVal(b));

  const items = [];
  for (const c of topLevel) {
    const reps = repliesByParent.get(c.id) || [];
    items.push(h("div", { class: "cmt-thread" },
      makeCommentNode(activeAppId, c, false, reps),
      reps.length > 0 && h("div", { class: "cmt-replies" }, reps.map(r => makeCommentNode(activeAppId, r, true)))));
  }
  for (const [pid, reps] of repliesByParent.entries()) {
    if (!topIds.has(pid)) {
      items.push(h("div", { class: "cmt-thread" },
        h("div", { class: "cmt-deleted" }, icon("chat_bubble", "sm"), h("span", {}, t("deletedParent"))),
        h("div", { class: "cmt-replies" }, reps.map(r => makeCommentNode(activeAppId, r, true)))));
    }
  }
  listEl.replaceChildren(...items);
}

function renderCommentForm() {
  const box = $("commentFormBox");
  if (!box || !activeAppId) return;
  if (!currentUser) {
    box.replaceChildren(h("div", { class: "cmt-login-note" },
      icon("chat_bubble", "sm"),
      h("span", {}, t("loginToComment")),
      h("button", { type: "button", class: "btn primary sm-btn", onclick: () => openAuthModal(t("loginToComment")) }, icon("login", "sm"), t("login"))));
    return;
  }
  const ta = h("textarea", { class: "in cmt-ta", rows: "3", maxlength: String(MAX_COMMENT), placeholder: t("writeComment") });
  const cnt = h("span", { class: "char-cnt", dir: "ltr" }, "0 / " + MAX_COMMENT);
  ta.addEventListener("input", () => cnt.textContent = ta.value.length + " / " + MAX_COMMENT);
  const sendBtn = h("button", { type: "submit", class: "btn primary sm-btn" }, icon("send", "sm flip"), t("send"));
  const form = h("form", { class: "cmt-form", onsubmit: async e => {
    e.preventDefault();
    sendBtn.disabled = true;
    const ok = await postComment(activeAppId, ta.value, null);
    sendBtn.disabled = false;
    if (ok) { ta.value = ""; cnt.textContent = "0 / " + MAX_COMMENT; }
  } },
    h("div", { class: "cmt-form-row" }, avatar(getMyPhoto(), getMyName(), "sm"), ta),
    h("div", { class: "cmt-form-foot" }, cnt, sendBtn));
  box.replaceChildren(form);
}

function subscribeAppDetail(appId) {
  clearDetailSubs();
  activeAppId = appId;

  detailUnsubs.push(F.onSnapshot(
    F.collection(db, "apps", appId, "comments"),
    snap => {
      activeComments = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      for (const c of activeComments) { if (c.uid) subscribeUserProfile(c.uid); }
      refreshCommentsList();
    },
    e => console.error("comments listener", e)));

  if (currentUser) {
    detailUnsubs.push(F.onSnapshot(
      F.doc(db, "apps", appId, "ratings", currentUser.uid),
      snap => { activeMyRating = snap.exists() ? (Number(snap.data().value) || 0) : 0; refreshRatingBox(); },
      () => {}));
  }
}

// ==================== Share / Zoom / Detail ====================
async function share(a) {
  const url = shareUrl(a);
  if (navigator.share) {
    try { await navigator.share({ title: loc(a, "name"), text: loc(a, "short"), url }); return; }
    catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(url); toast(t("copied")); }
  catch { prompt(t("copy"), url); }
}
function zoom(src) {
  const d = $("zoom");
  d.replaceChildren(h("button", { class: "ib", "aria-label": t("close"), onclick: () => d.close() }, icon("close")), h("img", { src, alt: t("shot") }));
  d.showModal();
}

function detail(id) {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  if (failed || !apps) return view.replaceChildren(h("p", { class: "empty" }, t(failed ? "error" : "loading")));
  const a = apps.find(x => x.id === id);
  if (!a) { clearDetailSubs(); return view.replaceChildren(h("div", { class: "empty" }, h("p", {}, t("missing")), back)); }

  const key = "app:" + id + ":" + lang;
  if (activeViewKey === key && activeAppId === id && $("ratingBox")) {
    refreshRatingBox();
    return;
  }
  activeViewKey = key;

  const shots = (a.images || []).filter(safeUrl), features = list(a, "features");
  const windowsOnly = /\.(exe|msi)($|\?)/i.test(a.downloadUrl || "") && !/Windows/i.test(navigator.userAgent);
  const headBadge = Object.assign(ratingBadge(a), { id: "detailRatingBadge" });
  const cat = displayCat(a);

  view.replaceChildren(h("article", {
    class: "detail",
    "data-id": a.id,
    "data-size": String(parseSizeMB(a.size)),
    "data-url": safeUrl(a.downloadUrl)
  },
    h("div", {}, back),
    h("div", { class: "head" }, appIcon(a, "lg"),
      h("div", {},
        h("h1", {}, loc(a, "name")),
        h("div", { class: "meta" },
          chip(a),
          headBadge,
          a.size && h("span", {}, icon("storage", "sm"), h("bdi", {}, a.size)),
          a.version && h("span", {}, icon("new_releases", "sm"), h("bdi", {}, a.version)),
          cat && h("span", {}, cat)),
        a.publisherName && h("div", { class: "pub-line" }, icon("person", "sm"), h("span", {}, t("publishedBy") + " " + a.publisherName)))),
    dlButton(a),
    windowsOnly && h("div", { class: "note" }, icon("info"), h("span", {}, t("win"))),
    h("div", { class: "row" },
      favButton(a, "btn detail-fav"),
      h("button", { class: "btn", onclick: () => share(a) }, icon("share"), t("share"))),
    shots.length > 0 && h("div", { class: "gallery" }, shots.map(s => h("button", { type: "button", onclick: () => zoom(s) }, h("img", { src: s, alt: t("shot"), loading: "lazy" })))),
    h("section", {}, h("h2", {}, t("about")), h("p", { class: "pre" }, loc(a, "desc") || loc(a, "short"))),
    features.length > 0 && h("section", {}, h("h2", {}, t("features")), h("ul", { class: "features" }, features.map(f => h("li", {}, icon("check_circle"), h("span", {}, f))))),
    h("section", { class: "panel rating-panel" },
      h("h2", {}, icon("star", "fill star-on"), t("ratingsTitle")),
      h("div", { id: "ratingBox", class: "rating-box" }, ...buildRatingContent(a))),
    h("section", { class: "panel comments-panel" },
      h("h2", {}, icon("chat_bubble"), t("commentsTitle"), " ", h("span", { id: "commentsCount", class: "muted-cnt" })),
      h("div", { id: "commentFormBox" }),
      h("div", { id: "commentsList" }, h("p", { class: "empty cmt-empty" }, t("loading"))))));

  subscribeAppDetail(id);
  renderCommentForm();
}

// ==================== Static Info Pages ====================
function staticPageView(kind) {
  const view = $("view");
  const back = h("a", { class: "btn", href: "#/" }, icon("arrow_back", "flip"), t("back"));
  const email = getContactEmail();
  const isEn = lang === "en";

  if (kind === "privacy") {
    return view.replaceChildren(h("section", { class: "panel info-page" },
      h("div", {}, back),
      h("h1", {}, icon("shield"), t("privacyTitle")),
      isEn ? [
        h("p", {}, "At Forge, we respect your privacy and collect only the minimum data needed to run the digital tools store reliably."),
        h("h2", {}, "What data we store"),
        h("ul", {},
          h("li", {}, "Account data (only if you sign in): your display name, email, and profile picture via Firebase Authentication."),
          h("li", {}, "Community activity: your favorites, ratings, comments, replies, and app submissions stored in Cloud Firestore."),
          h("li", {}, "Public download counts: only an anonymous numeric counter per product inside the downloads collection — no IP tracking or personal profile is attached to guest downloads.")),
        h("h2", {}, "Third-party services"),
        h("p", {}, "We use Google Firebase for authentication and database storage. External download links are hosted on the providers specified for each product, and you should review their policies when leaving Forge."),
        h("h2", {}, "Data control & deletion"),
        h("p", {}, "You can delete your own comments, pending submissions, or request full removal of your account data anytime by contacting us.")
      ] : [
        h("p", {}, "في Forge نحترم خصوصيتك ونلتزم بجمع أقل قدر ممكن من البيانات اللازمة لتشغيل متجر الأدوات والمنتجات الرقمية بكفاءة وأمان."),
        h("h2", {}, "البيانات التي نجمعها"),
        h("ul", {},
          h("li", {}, "بيانات الحساب (في حال تسجيل الدخول فقط): الاسم الظاهر، البريد الإلكتروني، وصورة الحساب عبر Firebase Authentication."),
          h("li", {}, "تفاعلاتك داخل المتجر: المفضلة، التقييمات، التعليقات والردود، وطلبات نشر التطبيقات المحفوظة في Cloud Firestore."),
          h("li", {}, "عداد التحميلات العام: يتم حفظ رقم عددي مجهول الهوية فقط لكل منتج داخل قاعدة البيانات لحساب عدد مرات التحميل بدون ربطه بأي بيانات شخصية للزائر.")),
        h("h2", {}, "الخدمات الخارجية"),
        h("p", {}, "يعتمد الموقع على خدمات Google Firebase لإدارة الدخول وتخزين البيانات. كما تُستضاف بعض ملفات التحميل على روابط خارجية موثوقة خاصة بكل أداة، ويُفضّل مراجعة سياسة كل مزوّد عند مغادرة الموقع."),
        h("h2", {}, "حذف بياناتك والتحكم بها"),
        h("p", {}, "يمكنك تعديل بيانات حسابك أو حذف تعليقاتك وطلباتك في أي وقت. ولطلب حذف حسابك أو أي استفسار حول الخصوصية، تواصل معنا عبر صفحة اتصل بنا.")
      ]));
  }

  if (kind === "about") {
    return view.replaceChildren(h("section", { class: "panel info-page" },
      h("div", {}, back),
      h("h1", {}, icon("info"), t("aboutTitle")),
      isEn ? [
        h("p", {}, "Forge is a curated hub for lightweight, practical, and free digital tools and software built with user privacy in mind."),
        h("h2", {}, "Our mission"),
        h("p", {}, "We focus on fast, clean utilities that solve real everyday problems without bloat, forced clutter, or unnecessary tracking."),
        h("h2", {}, "What we offer"),
        h("ul", {},
          h("li", {}, "Clear product pages with version info, file sizes, screenshots, and real user ratings."),
          h("li", {}, "Live download counters and organized categories for tools, games, education, entertainment, and productivity."),
          h("li", {}, "Community publishing: developers can submit their own digital tools for review and listing on Forge."))
      ] : [
        h("p", {}, "Forge هو متجر عربي مبسّط يجمع الأدوات والمنتجات الرقمية الخفيفة والعملية والمجانية، مع تركيز أساسي على السرعة واحترام خصوصية المستخدم."),
        h("h2", {}, "رسالتنا"),
        h("p", {}, "هدفنا توفير برامج وأدوات رقمية واضحة وخالية من التعقيد والإعلانات المزعجة، تساعدك تنجز شغلك اليومي بسهولة ومن غير ما تستهلك موارد جهازك."),
        h("h2", {}, "ماذا نقدّم في Forge؟"),
        h("ul", {},
          h("li", {}, "صفحات منظّمة لكل منتج تشمل الإصدار، الحجم، لقطات الشاشة، المميزات، وتقييمات المستخدمين الحقيقية."),
          h("li", {}, "تصنيفات واضحة (أدوات، ألعاب، تعليم، ترفيه، إنتاجية) مع تحديث لحظي لعدد التحميلات."),
          h("li", {}, "مساحة للمطوّرين لإرسال أدواتهم الرقمية ومراجعتها قبل نشرها ليستفيد منها الجميع."))
      ]));
  }

  return view.replaceChildren(h("section", { class: "panel info-page" },
    h("div", {}, back),
    h("h1", {}, icon("mail"), t("contactTitle")),
    isEn
      ? h("p", {}, "Have a question, bug report, partnership idea, or want to submit a removal/privacy request? Reach out directly via email — we usually reply promptly.")
      : h("p", {}, "عندك سؤال، ملاحظة على أداة، بلاغ عن رابط لا يعمل، أو طلب بخصوص الخصوصية أو نشر منتج رقمي؟ تواصل معنا مباشرة عبر البريد الإلكتروني وسنرد عليك في أقرب وقت."),
    h("div", { class: "info-contact-box" },
      icon("mail", "sm"),
      email
        ? h("a", { class: "info-contact-mail", href: "mailto:" + email }, email)
        : h("span", { class: "small-note" }, isEn ? "Set window.CONTACT_EMAIL in index.html" : "حدد window.CONTACT_EMAIL في index.html"),
      email && h("div", { class: "row", style: "margin-inline-start:auto" },
        h("a", { class: "btn primary sm-btn", href: "mailto:" + email }, icon("send", "sm flip"), t("sendEmail")),
        h("button", {
          type: "button",
          class: "btn sm-btn",
          onclick: async () => {
            try { await navigator.clipboard.writeText(email); toast(t("emailCopied")); }
            catch { prompt(t("copyEmail"), email); }
          }
        }, icon("content_copy", "sm"), t("copyEmail")))),
    h("h2", {}, isEn ? "When writing to us" : "لرد أسرع عند المراسلة"),
    isEn ? h("ul", {},
      h("li", {}, "Include the product name or link if you are reporting an issue."),
      h("li", {}, "Attach a short description or screenshot if something is not working as expected."))
      : h("ul", {},
        h("li", {}, "اذكر اسم المنتج أو رابط صفحته لو بتبلّغ عن مشكلة أو تحديث."),
        h("li", {}, "اكتب وصف مختصر للمشكلة أو الاقتراح عشان نقدر نساعدك بشكل أسرع."))));
}

// ==================== Router & Chrome ====================
let lastHash = "";
function render() {
  const m = location.hash.match(/^#\/app\/(.+)$/);
  const isProfile = location.hash === "#/profile";
  const isLibrary = location.hash === "#/library";
  const isSubmit = location.hash === "#/submit";
  const isPrivacy = location.hash === "#/privacy";
  const isAbout = location.hash === "#/about";
  const isContact = location.hash === "#/contact";
  if (m) {
    detail(decodeURIComponent(m[1]));
  } else if (isProfile) {
    clearDetailSubs(); activeViewKey = "profile:" + lang; profileView();
  } else if (isLibrary) {
    clearDetailSubs(); activeViewKey = "library:" + lang; libraryView();
  } else if (isSubmit) {
    clearDetailSubs(); activeViewKey = "submit:" + lang; submitView();
  } else if (isPrivacy) {
    clearDetailSubs(); activeViewKey = "privacy:" + lang; staticPageView("privacy");
  } else if (isAbout) {
    clearDetailSubs(); activeViewKey = "about:" + lang; staticPageView("about");
  } else if (isContact) {
    clearDetailSubs(); activeViewKey = "contact:" + lang; staticPageView("contact");
  } else {
    clearDetailSubs(); activeViewKey = "home:" + lang; home();
  }
  $("navHome").classList.toggle("active", !m && !isProfile && !isLibrary && !isSubmit && !isPrivacy && !isAbout && !isContact && location.hash !== "#apps");
  $("navApps").classList.toggle("active", location.hash === "#apps");
  const curApp = m && apps?.find(a => a.id === decodeURIComponent(m[1]));
  document.title = curApp ? loc(curApp, "name") + " — Forge"
    : isProfile ? t("profileTitle") + " — Forge"
    : isLibrary ? t("library") + " — Forge"
    : isSubmit ? t("submitTitle") + " — Forge"
    : isPrivacy ? t("privacyTitle") + " — Forge"
    : isAbout ? t("aboutTitle") + " — Forge"
    : isContact ? t("contactTitle") + " — Forge"
    : "Forge";
  if (location.hash !== lastHash) {
    lastHash = location.hash;
    location.hash === "#apps" ? $("apps")?.scrollIntoView() : scrollTo(0, 0);
  }
  syncDownloadCounts();
}

function chrome() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  auth.languageCode = lang;
  document.querySelectorAll("[data-t]").forEach(e => e.textContent = t(e.dataset.t));
  $("q").placeholder = t("search"); $("q").setAttribute("aria-label", t("search"));
  $("langTxt").textContent = t("other");
  const ext = (url, ic, label) => safeUrl(url) && h("a", { href: url, target: "_blank", rel: "noopener" }, icon(ic), label);
  const pageLink = (to, label) => h("a", { href: to }, label);
  $("links").className = "footer-links";
  $("links").replaceChildren(...[
    pageLink("#/privacy", t("privacyTitle")),
    pageLink("#/about", t("aboutTitle")),
    pageLink("#/contact", t("contactTitle")),
    ext(window.GITHUB_URL, "code", "GitHub"),
    ext(window.TIKTOK_URL, "play_circle", t("tiktok"))
  ].filter(Boolean));
  renderNotifArea();
  renderAuthArea();
}

$("lang").onclick = () => {
  lang = lang === "ar" ? "en" : "ar";
  try { localStorage.setItem("forge-lang", lang); } catch {}
  activeViewKey = "";
  chrome();
  render();
};
$("q").oninput = e => {
  q = e.target.value;
  if (location.hash.startsWith("#/app/") || ["#/profile", "#/library", "#/submit", "#/privacy", "#/about", "#/contact"].includes(location.hash)) location.hash = "#/";
  else { $("hero")?.replaceChildren(...[hero()].filter(Boolean)); results(); }
};
addEventListener("hashchange", render);
chrome(); render();

// ==================== Firebase Listeners ====================
A.onAuthStateChanged(auth, async u => {
  authReady = true;
  currentUser = u;
  myProfileUnsub?.(); myProfileUnsub = null;
  uploadKeyUnsub?.(); uploadKeyUnsub = null;
  downloadsUnsub?.(); downloadsUnsub = null;
  subsUnsub?.(); subsUnsub = null;
  myProfile = null;
  sharedImgbbKey = "";
  myDownloads.clear();
  mySubmissions = [];

  if (u) {
    ensureUserProfile(u);
    myProfileUnsub = F.onSnapshot(F.doc(db, "users", u.uid), s => {
      myProfile = s.exists() ? s.data() : null;
      if (myProfile) userProfiles.set(u.uid, myProfile);
      renderAuthArea();
      syncFavButtons();
      if (location.hash === "#/library") libraryView();
      if (activeAppId) { renderCommentForm(); refreshCommentsList(); }
    }, () => {});
    uploadKeyUnsub = F.onSnapshot(F.doc(db, "settings", "upload"), s => {
      sharedImgbbKey = (s.data()?.imgbbKey || "").trim();
    }, () => {});
    downloadsUnsub = F.onSnapshot(F.collection(db, "users", u.uid, "downloads"), s => {
      myDownloads = new Map(s.docs.map(d => [d.id, { appId: d.id, ...d.data() }]));
      renderNotifArea();
      if (location.hash === "#/library") libraryView();
    }, () => {});
    subsUnsub = F.onSnapshot(F.query(F.collection(db, "submissions"), F.where("uid", "==", u.uid)), s => {
      const tsVal = x => x.createdAt?.toMillis ? x.createdAt.toMillis() : 0;
      mySubmissions = s.docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => tsVal(b) - tsVal(a));
      if (location.hash === "#/library") libraryView();
    }, e => console.error("my submissions", e));
  }

  renderNotifArea();
  renderAuthArea();
  syncFavButtons();
  if (location.hash === "#/profile") profileView();
  if (location.hash === "#/library") libraryView();
  if (location.hash === "#/submit") submitView();
  if (activeAppId) {
    subscribeAppDetail(activeAppId);
    renderCommentForm();
    refreshCommentsList();
  }
});

onSnapshotApps();
onSnapshotDownloads();
function onSnapshotDownloads() {
  F.onSnapshot(F.collection(db, "downloads"),
    s => {
      downloadCounts = new Map(s.docs.map(d => [d.id, Math.max(0, Number(d.data()?.count) || 0)]));
      syncDownloadCounts();
    },
    e => console.error("downloads listener", e));
}
function onSnapshotApps() {
  F.onSnapshot(F.query(F.collection(db, "apps"), F.where("hidden", "==", false)),
    s => {
      failed = false;
      apps = s.docs.map(d => ({ id: d.id, ...d.data() })).sort(byOrder);
      renderNotifArea();
      render();
    },
    e => { console.error(e); failed = true; render(); });
  F.onSnapshot(F.doc(db, "settings", "store"),
    s => { featuredId = s.data()?.featuredId || ""; if (apps && !location.hash.startsWith("#/app/") && !["#/profile", "#/library", "#/submit", "#/privacy", "#/about", "#/contact"].includes(location.hash)) render(); },
    e => console.error(e));
}
