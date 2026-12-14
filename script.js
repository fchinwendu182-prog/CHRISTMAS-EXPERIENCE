
// ====================================
// CHRISTMAS EXPERIENCE 2026
// A DIGITAL GIFT FROM WENDY
// ====================================


// SCREEN NAVIGATION

function showScreen(screenId) {

    if (screenId === 'letter') {
        const music = document.getElementById("backgroundMusic");

        if (music) {
            music.volume = 0.3;
            music.play().catch(error => {
                console.log("Music playback was prevented:", error);
            });
        }
    }
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });

    const target = document.getElementById(screenId);

    target.classList.add('active');

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

    if (screenId === 'letter') {
        startLetterWriting();
    }
}


// ====================================
// FEATHER QUILL LETTER ANIMATION
// ====================================

const letterWriting = document.getElementById('letterWriting');
const quill = document.getElementById('quill');
const waxSeal = document.getElementById('waxSeal');
const waitArea = document.getElementById('waitArea');
const writingStatus = document.getElementById('writingStatus');
const letterControls = document.getElementById('letterControls');
const skipWriting = document.getElementById('skipWriting');

let writingStarted = false;
let writingFinished = false;
let typingTimer = null;

let paragraphs = [];
let currentParagraph = 0;
let currentCharacter = 0;


// Turn the letter into individual characters

function prepareLetter() {

    paragraphs = Array.from(
        letterWriting.querySelectorAll('[data-write]')
    );

    paragraphs.forEach(paragraph => {

        const originalText = paragraph.textContent;

        paragraph.textContent = '';

        Array.from(originalText).forEach(character => {

            const span = document.createElement('span');

            span.className = 'write-char';
            span.textContent = character;

            paragraph.appendChild(span);

        });

    });

}


// Move the feather pen to the writing position

function moveQuill(character) {

    const paper = document.getElementById('paper');

    const characterPosition = character.getBoundingClientRect();
    const paperPosition = paper.getBoundingClientRect();

    const x = characterPosition.right - paperPosition.left;
    const y = characterPosition.top - paperPosition.top;

    quill.style.left = `${x - 12}px`;
    quill.style.top = `${y - 112}px`;

    quill.style.transform = 'rotate(15deg)';

    quill.classList.add('active');

}


// Reveal all characters immediately

function revealEverything() {

    clearTimeout(typingTimer);

    paragraphs.forEach(paragraph => {

        paragraph.querySelectorAll('.write-char').forEach(character => {
            character.classList.add('visible');
        });

    });

    finishWriting();

}


// Write the next character

function writeCharacter() {

    if (currentParagraph >= paragraphs.length) {
        finishWriting();
        return;
    }

    const characters = paragraphs[currentParagraph]
        .querySelectorAll('.write-char');

    if (currentCharacter >= characters.length) {

        currentParagraph++;
        currentCharacter = 0;

        typingTimer = setTimeout(writeCharacter, 300);

        return;
    }

    const character = characters[currentCharacter];

    character.classList.add('visible');

    moveQuill(character);

    currentCharacter++;

    typingTimer = setTimeout(writeCharacter, 17);

}


// Start the letter-writing experience

function startLetterWriting() {

    if (writingStarted) return;

    writingStarted = true;

    prepareLetter();

    writeCharacter();

}


// Finish the letter

function finishWriting() {

    if (writingFinished) return;

    writingFinished = true;

    clearTimeout(typingTimer);

    quill.classList.remove('active');

    waxSeal.classList.add('show');

    writingStatus.textContent =
        "There. A little something written just for you. ❤️";

    letterControls.style.display = 'none';

    waitArea.classList.add('show');

}


// Skip writing animation

skipWriting.addEventListener('click', revealEverything);


// ====================================
// CHRISTMAS GIFT BOX
// ====================================

let giftBoxOpened = false;

function openGiftBox() {

    if (giftBoxOpened) return;

    giftBoxOpened = true;

    const box = document.getElementById('giftBox');

    const instruction = document.getElementById('giftInstruction');

    box.classList.add('opened');

    instruction.textContent = "A little Christmas magic is on its way...";

    setTimeout(() => {
        showScreen('surprises');
        showGift(0);
    }, 1300);

}


// ====================================
// FOUR CHRISTMAS GIFTS
// ====================================

const gifts = [

    {
        counter: "GIFT 01 OF 04",
        icon: "✦",
        title: "A Little Reminder",
        message:
        "You are more appreciated than you probably realise. Never let the noise of life make you forget that. Your presence matters, your story matters, and you deserve beautiful things."
    },

    {
        counter: "GIFT 02 OF 04",
        icon: "💌",
        title: "A Blessing for You",
        message:
        "May God fill your days with peace, guide your steps, protect the people you hold dear and bless the work of your hands. May your prayers find answers and your heart find rest. May goodness follow you in every season."
    },

    {
        counter: "GIFT 03 OF 04",
        icon: "🎀",
        title: "Your Permission Slip",
        message:
        "Official permission granted to laugh louder, dream bigger, rest without guilt, celebrate your little victories, take beautiful pictures, enjoy your life and stop being so hard on yourself. Signed: The Christmas Happiness Department! 😂"
    },

    {
        counter: "GIFT 04 OF 04",
        icon: "⭐",
        title: "One Final Wish",
        message:
        "May your next chapter surprise you beautifully. May opportunities find you prepared, may your courage grow, and may you experience the kind of happiness that makes you grateful for every step that brought you here."
    }

];


let currentGift = 0;


// Display an individual gift

function showGift(index) {

    const gift = gifts[index];

    document.getElementById('giftCounter').textContent =
        gift.counter;

    document.getElementById('surpriseIcon').textContent =
        gift.icon;

    document.getElementById('surpriseTitle').textContent =
        gift.title;

    document.getElementById('surpriseMessage').textContent =
        gift.message;

    const nextButton = document.getElementById('nextGift');

    if (index === 3) {

        nextButton.textContent = "There's one more secret... ✨";

    } else {

        nextButton.textContent = "Open the next surprise →";

    }

}


// Next gift button

document.getElementById('nextGift').addEventListener('click', () => {

    if (currentGift < gifts.length - 1) {

        currentGift++;

        showGift(currentGift);

    } else {

        showScreen('secret');

    }

});


// ====================================
// THE SECRET CHRISTMAS WISH
// ====================================

function revealWish() {

    const wish = document.getElementById('hiddenWish');

    const instruction = document.querySelector('.secret-instruction');

    const star = document.querySelector('.star-button');

    wish.classList.add('show');

    instruction.textContent =
        "A little wish, straight from my heart. ❤️";

    star.style.display = 'none';

    document.getElementById('secretStar').textContent = "✧";

    wish.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });

}

/* CHRISTMAS ENVELOPE OPENING */

const envelopeButton = document.getElementById('open-envelope');
const envelope = document.getElementById('envelope');

envelopeButton.addEventListener('click', function () {

    envelope.classList.add('opened');

    envelopeButton.textContent = 'OPENING YOUR SURPRISE...';

    envelopeButton.disabled = true;

    setTimeout(function () {

        showScreen('home');

    }, 1800);

});
const backgroundMusic = document.getElementById("backgroundMusic");
