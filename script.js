"use strict";

// Personalize the letter, notes, and music here.
const customization = {
  recipient: "",
  from: "",
  date: null,
  openingDate: "",
  letterSignoff: "",
  music: {
    title: "Tanging Hiling"
  },
  letter: `Hello, Darling! my everything! the most beautiful woman in my world and life. Sobrang sarap mahalin lahat ng parte mo, hindi natin akalain na maabot natin tong milestone na to. HAPPY 4th MONTHSARY my Lovey Darling, another month of full of happiness and may mga bagay na hindi tayo magkaintindihan sa huli pinipili parin natin ang isa’t isa hinding hindi mag tatanim ng sama ng loob, pagmamahal na tipongg mga bituwin na ang gumuguhit sa ating dalawa at ano nga istorya neto. 



Pinapadama mo sakin ang pagmamahal na hindi sakto kundi binibigay mo ng buo at kusa galing sa iyong puso. Lalo na on how you treat and understand me better, at isa pa sa pasensya minsan kumukulit ang isang AARON mo ganon talaaga kapag sobrang napamahal na sayo kaya minsan natatarayan ako ng isang MELODY hahaha.



Thank you so much darling for choosing me every single day and I know darling that I’m not perfect at all and may mga times akong hindi makasabay kung ano ang napag-uusapan natin lalo na kapag nag sshare ikaw ng random things or stories about your day minsan hindi ako nag papay attention but I loved how you share it and makinig kung ano man. Thank you for being my inspiration and pwede kong lapitan anytime, kaya gusto ko lagi ipakita sayo kung gaano kita kamahal. 



I’m always cheering you up and Understanding kung anong nararamdaman mo at nirerespect ko yun, and I love on how you spoil me sa mga bagay mula sa puso mo na kahit may hiya parin ako kapag ibinibigay mo. Lalo na sa part na hindi natin ginagawang mundo ang isa’t isa nagagawa mo parin yung mga bagay na pinapangarap kahit sinasabi mong hindi siya enough at wala ikaw sa best mo. at alam kong may parte yun na magpapatibay sayo and ginagawa mo yung best mo hindi mo lang nakikita yung impact. But I’m so so proud of you keep going on even when you’re tired at you stay strong during the difficult days kaya ayan isa sa nagustuhan ko bilang ikaw ako ung isa sa mga taong naniniwala na kaya mo abutin lahat ng pangarap. I’ll always support you in the best way i can I’m so grateful to have you in my heart more monthsary darling ko. I love you at mahal na mahal kita I value the things that you’ve been given, madaming dahilan kung gaano kita kamahal darling.



mahal na mahal my melody`,
  flowerMessages: {
    top: {
      title: "",
      whisper: "",
      message: "I love you so much darling"
    },
    bottom: {
      title: "",
      whisper: "",
      message: "I love you so much darling"
    }
  },
  hiddenLetters: [
    {
      title: "My Favorite Memory",
      message: "Yung jogging date natin at yung Quezon trip, sobrang puno ng memories na I'll treasure forever, lalo na kapag nakikinig ako sa mga rants mo at kapag nagkukuwentuhan tayo about our future. Lastly I love taking photobooth pictures with you on our best days. I want to make more memories with you. Lahat naman ng moments natin is my favorite, lalo na nung sinagot mo ako hehehe"
    },
    {
      title: "Things I Appreciate About You",
      message: [
        "lahat ng bagay about you is appreciated ko nasayo na lahat e",
        "",
        "Your beautiful eyes",
        "The ambitous mind",
        "How you support me",
        "How you accept me for who i am",
        "How deeply you love",
        "Your beautiful face",
        "Your beautiful smile",
        "The way you hold my hand",
        "Your corny jokes :))",
        "Joke, Your silly jokes",
        "The way you spoil me gifts",
        "I love your honesty",
        "Your beautiful body haha",
        "How you treated me",
        "Your presence was very special",
        "The way you say my name aaron",
        "how you say “I love you”",
        "",
        "ikaw lang pipiliin sa araw araw."
      ].join("\n")
    }
  ],
  finalMessage: "",
  finalSignature: ""
};

const openingScene = document.querySelector("#opening-scene");
const openButtons = [
  document.querySelector("#open-letter"),
  document.querySelector("#open-letter-label")
];
const mainLetter = document.querySelector("#main-letter");
const littleLettersSection = document.querySelector("#little-letters");
const finalScene = document.querySelector("#final-surprise");
const typedCopy = document.querySelector("#typed-copy");
const typingCursor = document.querySelector("#typing-cursor");
const progressFill = document.querySelector("#progress-fill");
const progressCount = document.querySelector("#progress-count");
const experienceAnnouncement = document.querySelector("#experience-announcement");
const dialog = document.querySelector("#message-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogMessage = document.querySelector("#dialog-message");
const dialogSignature = document.querySelector("#dialog-signature");
const dialogOverline = document.querySelector("#dialog-overline");
const dialogWhisper = document.querySelector("#dialog-whisper");
const dialogClose = document.querySelector("#dialog-close");
const musicButton = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");
const musicAudio = document.querySelector("#background-music");
const letterText = customization.letter;
const letterCharacters = Array.from(letterText);
const letters = customization.hiddenLetters;
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  year: "numeric",
  month: "long",
  day: "numeric"
});
let completedSteps = 0;
let typingTimer = 0;

document.querySelector("#opening-date").textContent = customization.openingDate;
document.querySelector("#letter-date").textContent = customization.date
  ? dateFormatter.format(customization.date)
  : "";
document.querySelector("#letter-salutation").textContent = customization.recipient
  ? `${customization.recipient},`
  : "";
document.querySelector("#letter-signoff").textContent = customization.letterSignoff;
document.querySelector("#letter-signature").textContent = customization.from;
document.querySelector("#final-dedication").textContent = customization.finalMessage;
document.querySelector("#final-signature").textContent = customization.finalSignature;
document.querySelector("#dialog-signature").textContent = customization.from;
musicAudio.volume = 0.55;

function setProgress(count, message) {
  completedSteps = count;
  progressFill.style.width = `${(count / (letters.length + 2)) * 100}%`;
  progressCount.textContent = message;
  experienceAnnouncement.textContent = `Progress: ${message}.`;
}

function finishTyping() {
  window.clearInterval(typingTimer);
  typingTimer = 0;
  typedCopy.textContent = letterText;
  typingCursor.classList.add("is-hidden");
  littleLettersSection.hidden = false;
  const continueLink = document.querySelector(".continue-link");
  continueLink.hidden = false;
  continueLink.classList.add("is-ready");
  continueLink.setAttribute("aria-label", "Continue to your two little letters");
  if (completedSteps < 2) setProgress(2, "Your letter, read");
}

function playTyping() {
  window.clearInterval(typingTimer);
  typingCursor.classList.remove("is-hidden");
  typedCopy.textContent = "";
  const continueLink = document.querySelector(".continue-link");
  continueLink.hidden = true;
  continueLink.classList.remove("is-ready");
  if (letterCharacters.length === 0) {
    finishTyping();
    return;
  }
  let position = 0;
  typingTimer = window.setInterval(() => {
    typedCopy.textContent += letterCharacters[position];
    position += 1;
    if (position >= letterCharacters.length) finishTyping();
  }, 26);
}

function createPetals(container, count) {
  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement("span");
    const size = 8 + Math.random() * 9;
    petal.className = "floating-petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.setProperty("--petal-size", `${size}px`);
    petal.style.setProperty("--petal-duration", `${13 + Math.random() * 15}s`);
    petal.style.setProperty("--petal-delay", `${-Math.random() * 25}s`);
    petal.style.setProperty("--petal-drift", `${-70 + Math.random() * 140}px`);
    petal.style.setProperty("--petal-rotation", `${200 + Math.random() * 450}deg`);
    petal.style.setProperty("--petal-opacity", `${0.2 + Math.random() * 0.35}`);
    container.append(petal);
  }
}

function openMainLetter() {
  if (openingScene.classList.contains("is-opening")) return;
  openingScene.classList.add("is-opening");
  openButtons.forEach((button) => {
    button.disabled = true;
  });
  setProgress(1, "Letter opened");
  window.setTimeout(() => {
    openingScene.hidden = true;
    mainLetter.hidden = false;
    setProgress(1, "Your letter awaits");
    playTyping();
    window.scrollTo({ top: 0, behavior: "auto" });
  }, 1300);
}

openButtons.forEach((button) => button.addEventListener("click", openMainLetter));
document.querySelector("#replay-writing").addEventListener("click", playTyping);

document.querySelectorAll(".flower").forEach((flower) => {
  flower.addEventListener("click", () => {
    const secret = customization.flowerMessages[flower.dataset.flower];
    if (!secret) return;
    flower.classList.remove("is-blooming");
    void flower.offsetWidth;
    flower.classList.add("is-blooming");
    dialogTitle.textContent = secret.title;
    dialogMessage.textContent = secret.message;
    dialogSignature.textContent = customization.from;
    dialogOverline.textContent = "A LITTLE NOTE, JUST FOR YOU";
    dialogWhisper.textContent = secret.whisper;
    dialogWhisper.hidden = false;
    dialogWhisper.classList.remove("is-floating");
    void dialogWhisper.offsetWidth;
    dialogWhisper.classList.add("is-floating");
    dialog.showModal();
  });
});

document.querySelectorAll(".mini-letter").forEach((envelope) => {
  envelope.addEventListener("click", () => {
    const letter = letters[Number(envelope.dataset.letterIndex)];
    if (!letter) return;
    envelope.classList.remove("is-opening");
    void envelope.offsetWidth;
    envelope.classList.add("is-opening");
    window.setTimeout(() => {
      dialogTitle.textContent = letter.title;
      dialogMessage.textContent = letter.message;
      dialogSignature.textContent = customization.from;
      dialogOverline.textContent = "A LITTLE LETTER, JUST FOR YOU";
      dialogWhisper.hidden = true;
      dialog.showModal();
      if (!envelope.classList.contains("is-opened")) {
        envelope.classList.add("is-opened");
        const openedCount = document.querySelectorAll(".mini-letter.is-opened").length;
        setProgress(openedCount + 2, `${openedCount} of ${letters.length} little letters`);
        if (openedCount === letters.length) {
          document.querySelector("#surprise-unlock").hidden = false;
          experienceAnnouncement.textContent = "All little letters opened. Your final surprise is now unlocked.";
          document.querySelector(".unlock-button").addEventListener("click", revealFinalSurprise, { once: true });
        }
      }
    }, 280);
  });
});

function revealFinalSurprise(event) {
  event.preventDefault();
  finalScene.hidden = false;
  setProgress(letters.length + 2, "Our whole little story");
  finalScene.scrollIntoView({ behavior: "smooth", block: "start" });
}

dialogClose.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});

function setMusicButtonState(isPlaying) {
  musicButton.setAttribute("aria-pressed", String(isPlaying));
  musicButton.setAttribute(
    "aria-label",
    `${isPlaying ? "Pause" : "Play"} ${customization.music.title}`
  );
  musicLabel.textContent = isPlaying ? "Pause music" : customization.music.title;
}

musicAudio.addEventListener("play", () => setMusicButtonState(true));
musicAudio.addEventListener("pause", () => setMusicButtonState(false));
musicAudio.addEventListener("error", () => {
  console.error("The selected background music could not be loaded.", musicAudio.error);
  musicLabel.textContent = "Music unavailable";
});

musicButton.addEventListener("click", async () => {
  if (!musicAudio.paused) {
    musicAudio.pause();
    return;
  }

  try {
    await musicAudio.play();
  } catch (error) {
    console.error("The selected background music could not be played.", error);
    musicLabel.textContent = "Music unavailable";
  }
});

document.querySelector("#replay-experience").addEventListener("click", () => {
  window.clearInterval(typingTimer);
  musicAudio.pause();
  finalScene.hidden = true;
  littleLettersSection.hidden = false;
  littleLettersSection.querySelectorAll(".mini-letter").forEach((envelope) => {
    envelope.classList.remove("is-opened", "is-opening");
  });
  document.querySelector("#surprise-unlock").hidden = true;
  dialog.close();
  openingScene.hidden = false;
  openingScene.classList.remove("is-opening");
  openingScene.querySelectorAll("button").forEach((button) => {
    button.disabled = false;
  });
  mainLetter.hidden = true;
  littleLettersSection.hidden = true;
  typedCopy.textContent = "";
  typingCursor.classList.remove("is-hidden");
  setProgress(0, "A letter awaits");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

createPetals(document.querySelector("#opening-petals"), 19);
createPetals(document.querySelector("#final-petals"), 17);
