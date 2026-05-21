const leadForm = document.getElementById("leadForm");
const emailInput = document.getElementById("emailInput");
const formMessage = document.getElementById("formMessage");
const completeSignupBtn = document.getElementById("completeSignupBtn");
const downloadBtn = document.getElementById("downloadBtn");
const year = document.getElementById("year");

const stepEmail = document.getElementById("stepEmail");
const stepGmail = document.getElementById("stepGmail");
const stepDownload = document.getElementById("stepDownload");

const STORAGE_KEY = "bitsat-lead-v2";

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const getState = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return {};
  }
};

const setState = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const updateSteps = (state) => {
  const emailSaved = Boolean(state.email);
  const gmailDone = Boolean(state.gmailSignedUp);
  const unlocked = emailSaved && gmailDone;

  stepEmail.classList.toggle("done", emailSaved);
  stepGmail.classList.toggle("done", gmailDone);
  stepDownload.classList.toggle("done", unlocked);
  downloadBtn.classList.toggle("hidden", !unlocked);
};

const renderFromState = () => {
  const state = getState();

  if (state.email) {
    emailInput.value = state.email;
    formMessage.textContent = `Welcome back, ${state.email}.`;
  }

  updateSteps(state);
};

leadForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();
  if (!isValidEmail(email)) {
    formMessage.textContent = "Please enter a valid email address.";
    return;
  }

  const state = getState();
  const next = { ...state, email };
  setState(next);
  updateSteps(next);

  formMessage.textContent = next.gmailSignedUp
    ? "Email updated. Your download is unlocked below."
    : "Email saved. Complete Gmail signup and confirm to unlock download.";
});

completeSignupBtn.addEventListener("click", () => {
  const state = getState();

  if (!state.email) {
    formMessage.textContent = "Please save your email before confirming Gmail signup.";
    return;
  }

  const next = { ...state, gmailSignedUp: true };
  setState(next);
  updateSteps(next);
  formMessage.textContent = "Great! Your tracker is unlocked. Click download now.";
});

year.textContent = new Date().getFullYear();
renderFromState();
