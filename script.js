"use strict";

/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

/* ---------- Mobile nav ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* ---------- Tabs (innovation types) ---------- */
const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

function selectTab(tab) {
  tabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !active;
  });
}

tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (e) => {
    let next = null;
    if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
    else if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === "Home") next = tabs[0];
    else if (e.key === "End") next = tabs[tabs.length - 1];
    if (next) {
      e.preventDefault();
      next.focus();
      selectTab(next);
    }
  });
});

/* ---------- Waitlist form validation ---------- */
const form = document.getElementById("waitlistForm");
const statusEl = document.getElementById("formStatus");

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Pakistani mobile: 03XX-XXXXXXX, 03XXXXXXXXX, +923XXXXXXXXX, 923XXXXXXXXX
const PHONE_RE = /^(?:\+?92|0)3\d{2}[-\s]?\d{7}$/;

const rules = {
  name: (v) => {
    const s = v.trim();
    if (!s) return "Please enter your name.";
    if (s.length < 2) return "Name must be at least 2 characters.";
    if (!/^[\p{L}][\p{L}\s.'-]*$/u.test(s)) return "Name can only contain letters, spaces, . ' and -.";
    return "";
  },
  email: (v) => {
    const s = v.trim();
    if (!s) return "Please enter your email address.";
    if (!EMAIL_RE.test(s)) return "Enter a valid email, like name@example.com.";
    return "";
  },
  phone: (v) => {
    const s = v.trim();
    if (!s) return ""; // optional
    if (!PHONE_RE.test(s)) return "Use a Pakistani mobile number, like 0300-1234567.";
    return "";
  },
  role: (v) => (v ? "" : "Please choose who you are."),
  consent: (checked) => (checked ? "" : "Please tick the box to continue."),
};

function setError(id, message) {
  const input = document.getElementById(id);
  const err = document.getElementById(id + "Error");
  err.textContent = message;
  if (input.type !== "checkbox") input.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
  return !message;
}

function validateField(id) {
  const el = document.getElementById(id);
  const value = el.type === "checkbox" ? el.checked : el.value;
  return setError(id, rules[id](value));
}

["name", "email", "phone", "role", "consent"].forEach((id) => {
  const el = document.getElementById(id);
  el.addEventListener("blur", () => validateField(id));
  el.addEventListener("input", () => {
    // Clear an existing error as soon as the user starts fixing it
    if (el.getAttribute("aria-invalid") === "true") validateField(id);
  });
  el.addEventListener("change", () => {
    if (el.getAttribute("aria-invalid") === "true") validateField(id);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "";
  statusEl.className = "form-status";

  const results = ["name", "email", "phone", "role", "consent"].map(validateField);
  if (results.includes(false)) {
    const firstBad = form.querySelector('[aria-invalid="true"]');
    if (firstBad) firstBad.focus();
    statusEl.textContent = "Please fix the highlighted fields.";
    return;
  }

  // No backend: keep the entry in this browser only, to show the flow working.
  const entry = {
    name: form.name.value.trim(),
    email: form.email.value.trim().toLowerCase(),
    phone: form.phone.value.trim(),
    role: form.role.value,
    joinedAt: new Date().toISOString(),
  };
  try {
    const list = JSON.parse(localStorage.getItem("saansWaitlist") || "[]");
    if (list.some((x) => x.email === entry.email)) {
      statusEl.textContent = "That email is already on the waitlist.";
      return;
    }
    list.push(entry);
    localStorage.setItem("saansWaitlist", JSON.stringify(list));
  } catch (_) {
    /* storage unavailable (private mode); still show success for the prototype */
  }

  statusEl.textContent = "You're on the list, " + entry.name.split(" ")[0] + "! We'll be in touch before launch.";
  statusEl.classList.add("success");
  form.reset();
  ["name", "email", "phone", "role", "consent"].forEach((id) => {
    document.getElementById(id).removeAttribute("aria-invalid");
    document.getElementById(id).classList.remove("invalid");
  });
});
