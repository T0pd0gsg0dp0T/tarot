const majors = [
  {
    number: "00",
    name: "The Fool",
    keywords: ["beginnings", "trust", "leap"],
    upright: "A new path opens. Curiosity and faith in the unknown carry you forward.",
    reversed: "Hesitation or naivety blocks the leap. Ground the dream before you jump."
  },
  {
    number: "01",
    name: "The Magician",
    keywords: ["focus", "will", "manifest"],
    upright: "Resources align. Your attention shapes reality when you act with intent.",
    reversed: "Scattered energy or self-doubt dilutes your power. Reclaim your tools."
  },
  {
    number: "02",
    name: "The High Priestess",
    keywords: ["intuition", "mystery", "inner knowing"],
    upright: "Listen inward. The answer sits behind the noise and will arrive quietly.",
    reversed: "Secrets or suppressed instincts cloud the read. Make space for silence."
  },
  {
    number: "03",
    name: "The Empress",
    keywords: ["growth", "care", "abundance"],
    upright: "Nurture what you want to flourish. Comfort and creativity fuel expansion.",
    reversed: "Overgiving or neglecting yourself. Return to your own body and garden."
  },
  {
    number: "04",
    name: "The Emperor",
    keywords: ["structure", "authority", "stability"],
    upright: "Boundaries clarify the path. Lead with integrity and steady resolve.",
    reversed: "Rigidity or control issues arise. Loosen the grip without losing direction."
  },
  {
    number: "05",
    name: "The Hierophant",
    keywords: ["tradition", "belief", "guidance"],
    upright: "Seek trusted teachings. Rituals and mentors anchor your next step.",
    reversed: "Question outdated rules. Your own path may diverge from the norm."
  },
  {
    number: "06",
    name: "The Lovers",
    keywords: ["choice", "union", "alignment"],
    upright: "A meaningful choice asks for alignment with your values.",
    reversed: "Mixed signals or imbalance. Make sure the decision is truly yours."
  },
  {
    number: "07",
    name: "The Chariot",
    keywords: ["momentum", "discipline", "victory"],
    upright: "Forward motion builds. Hold the reins and commit to the journey.",
    reversed: "Scattered direction or burnout. Realign before pushing again."
  },
  {
    number: "08",
    name: "Strength",
    keywords: ["courage", "compassion", "resilience"],
    upright: "Soft power wins. Patience and heart-centered bravery shift the outcome.",
    reversed: "Self-doubt undermines you. Reconnect with what makes you feel safe."
  },
  {
    number: "09",
    name: "The Hermit",
    keywords: ["solitude", "insight", "wisdom"],
    upright: "Step back to see clearly. Quiet reflection reveals the next move.",
    reversed: "Isolation or avoidance. Seek counsel instead of retreating too far."
  },
  {
    number: "10",
    name: "Wheel of Fortune",
    keywords: ["change", "cycles", "luck"],
    upright: "A turning point arrives. Adapt and ride the wave with grace.",
    reversed: "Resistance to change slows the cycle. Release what you cannot control."
  },
  {
    number: "11",
    name: "Justice",
    keywords: ["truth", "balance", "accountability"],
    upright: "Clarity and fairness matter now. Speak honestly and weigh the facts.",
    reversed: "Bias or avoidance blurs the truth. Correct course with integrity."
  },
  {
    number: "12",
    name: "The Hanged One",
    keywords: ["pause", "surrender", "perspective"],
    upright: "A pause brings perspective. Surrender to a new angle.",
    reversed: "Stuck in limbo. A small action can unfreeze the moment."
  },
  {
    number: "13",
    name: "Death",
    keywords: ["ending", "transition", "renewal"],
    upright: "An ending clears space. Letting go becomes the doorway to renewal.",
    reversed: "Clinging to the old delays the reset. Release with intention."
  },
  {
    number: "14",
    name: "Temperance",
    keywords: ["balance", "healing", "flow"],
    upright: "Blend patience with action. Harmony arrives through gentle adjustment.",
    reversed: "Imbalance or excess. Recalibrate the mix to restore flow."
  },
  {
    number: "15",
    name: "The Devil",
    keywords: ["attachment", "shadow", "desire"],
    upright: "Notice the tether. Naming the attachment loosens its grip.",
    reversed: "Reclaiming freedom. The spell breaks when you choose differently."
  },
  {
    number: "16",
    name: "The Tower",
    keywords: ["shake-up", "truth", "liberation"],
    upright: "A revelation disrupts the old structure. What falls makes room for truth.",
    reversed: "Avoiding the inevitable shake. Prepare gently for a needed reset."
  },
  {
    number: "17",
    name: "The Star",
    keywords: ["hope", "renewal", "clarity"],
    upright: "Hope returns. Trust the guiding light and keep tending your vision.",
    reversed: "Faith feels dim. Seek small moments of repair and nourishment."
  },
  {
    number: "18",
    name: "The Moon",
    keywords: ["intuition", "illusion", "dreams"],
    upright: "The path is foggy. Move by intuition and verify what you sense.",
    reversed: "Clarity breaks through confusion. The truth is ready to surface."
  },
  {
    number: "19",
    name: "The Sun",
    keywords: ["joy", "vitality", "success"],
    upright: "Warmth and visibility. Celebrate progress and share your light.",
    reversed: "Delayed joy or hidden wins. Allow yourself to be seen again."
  },
  {
    number: "20",
    name: "Judgement",
    keywords: ["awakening", "reckoning", "forgiveness"],
    upright: "Answer the call. Forgive the past and rise into the next chapter.",
    reversed: "Self-criticism stalls growth. Release shame and listen anew."
  },
  {
    number: "21",
    name: "The World",
    keywords: ["completion", "integration", "wholeness"],
    upright: "Completion and integration. Step into the fullness of what you built.",
    reversed: "An unfinished loop remains. Close the circle before moving on."
  }
];

const suits = [
  {
    name: "Wands",
    key: "wands",
    themes: {
      ace: "A spark arrives. Inspiration wants a vessel.",
      two: "Hold the vision lightly. Early plans are forming.",
      three: "Momentum grows. Expand the horizon with confidence.",
      four: "Celebrate stability. Gather your circle and recharge.",
      five: "Creative friction pushes growth. Stay in the play.",
      six: "Recognition follows effort. Receive the applause.",
      seven: "Stand your ground. Protect what you have built.",
      eight: "Swift movement. The message is already in motion.",
      nine: "Resilience. You are closer than you think.",
      ten: "Responsibility is heavy. Share the load.",
      page: "Curiosity and new energy. Try the risky idea.",
      knight: "Bold action. Channel the fire with discipline.",
      queen: "Magnetic confidence. Lead with warmth.",
      king: "Visionary leadership. Direct the flame wisely."
    }
  },
  {
    name: "Cups",
    key: "cups",
    themes: {
      ace: "Emotional clarity rises. Open to connection.",
      two: "Mutual understanding. Share honestly.",
      three: "Joyful community. Celebrate shared wins.",
      four: "Restlessness. Notice what is being offered.",
      five: "Grief and release. Honor what was lost.",
      six: "Nostalgia and kindness. Take what still nourishes.",
      seven: "Many options. Choose what feels true.",
      eight: "Turning inward. Walk toward deeper meaning.",
      nine: "Wish fulfillment. Receive the sweetness.",
      ten: "Emotional completion. Family of the heart.",
      page: "Tender curiosity. Let your feelings speak.",
      knight: "Romance and pursuit. Follow the heartfelt call.",
      queen: "Intuitive depth. Hold space with compassion.",
      king: "Emotional mastery. Lead with calm presence."
    }
  },
  {
    name: "Swords",
    key: "swords",
    themes: {
      ace: "A clear thought cuts through. Name the truth.",
      two: "Indecision. Remove the blindfold gently.",
      three: "Heartache teaches. Let the lesson land.",
      four: "Recovery. Pause to restore your mind.",
      five: "Tension or conflict. Choose the higher road.",
      six: "Transition. Leave the turbulence behind.",
      seven: "Strategy and stealth. Be honest with yourself.",
      eight: "Mental tightness. A small shift opens freedom.",
      nine: "Anxiety. Separate fears from facts.",
      ten: "An ending. Release the narrative and breathe.",
      page: "Curious intellect. Ask the hard question.",
      knight: "Decisive motion. Aim carefully.",
      queen: "Clear boundaries. Speak with precision.",
      king: "Authority of mind. Act with integrity."
    }
  },
  {
    name: "Pentacles",
    key: "pents",
    themes: {
      ace: "A tangible opportunity. Build the foundation.",
      two: "Balance resources. Keep the rhythm.",
      three: "Craft and collaboration. Share your skill.",
      four: "Security focus. Loosen the grip slightly.",
      five: "Scarcity feelings. Ask for support.",
      six: "Reciprocity. Give and receive in equal measure.",
      seven: "Patience. Growth is underway.",
      eight: "Practice and mastery. Keep refining.",
      nine: "Self-sufficiency. Enjoy the harvest.",
      ten: "Legacy and stability. Protect what matters.",
      page: "Grounded curiosity. Study the craft.",
      knight: "Steady progress. Consistency wins.",
      queen: "Nurturing abundance. Care for the home base.",
      king: "Material leadership. Steward resources wisely."
    }
  }
];

const ranks = [
  { name: "Ace", key: "ace", keywords: ["seed", "potential"], number: "01" },
  { name: "Two", key: "two", keywords: ["balance", "choice"], number: "02" },
  { name: "Three", key: "three", keywords: ["growth", "collaboration"], number: "03" },
  { name: "Four", key: "four", keywords: ["stability", "rest"], number: "04" },
  { name: "Five", key: "five", keywords: ["challenge", "tension"], number: "05" },
  { name: "Six", key: "six", keywords: ["progress", "harmony"], number: "06" },
  { name: "Seven", key: "seven", keywords: ["assessment", "faith"], number: "07" },
  { name: "Eight", key: "eight", keywords: ["movement", "skill"], number: "08" },
  { name: "Nine", key: "nine", keywords: ["resilience", "culmination"], number: "09" },
  { name: "Ten", key: "ten", keywords: ["completion", "weight"], number: "10" },
  { name: "Page", key: "page", keywords: ["curiosity", "message"], number: "11" },
  { name: "Knight", key: "knight", keywords: ["action", "drive"], number: "12" },
  { name: "Queen", key: "queen", keywords: ["mastery", "care"], number: "13" },
  { name: "King", key: "king", keywords: ["authority", "command"], number: "14" }
];

const deck = [
  ...majors.map((card) => ({
    ...card,
    arcana: "Major Arcana",
    suit: "Major",
    image: `images/major-${card.number}.jpg`
  })),
  ...suits.flatMap((suit) =>
    ranks.map((rank) => ({
      name: `${rank.name} of ${suit.name}`,
      arcana: "Minor Arcana",
      suit: suit.name,
      image: `images/${suit.key}-${rank.number}.jpg`,
      keywords: [suit.name.toLowerCase(), ...rank.keywords],
      upright: suit.themes[rank.key],
      reversed: `The ${rank.name} of ${suit.name} asks for a different rhythm. Recenter and try again.`
    }))
  )
];

const spreads = [
  {
    id: "one",
    name: "One Card",
    positions: ["Core Energy"]
  },
  {
    id: "three",
    name: "Three Cards",
    positions: ["Past", "Present", "Future"]
  },
  {
    id: "five",
    name: "Five Cards",
    positions: ["Anchor", "Challenge", "Guidance", "Hidden", "Outcome"]
  },
  {
    id: "horseshoe",
    name: "Horseshoe",
    positions: [
      "Past",
      "Present",
      "Hidden Influences",
      "Obstacles",
      "Attitudes",
      "Guidance",
      "Outcome"
    ]
  },
  {
    id: "relationship",
    name: "Relationship",
    positions: [
      "You",
      "Them",
      "Connection",
      "Tension",
      "Advice",
      "Near Future",
      "Potential"
    ]
  },
  {
    id: "celtic",
    name: "Celtic Cross",
    positions: [
      "Present",
      "Challenge",
      "Past",
      "Future",
      "Above",
      "Below",
      "Advice",
      "External",
      "Hopes",
      "Outcome"
    ]
  },
  {
    id: "year",
    name: "Year Ahead",
    positions: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December"
    ]
  }
];

const altar = document.getElementById("altar");
const readingBody = document.getElementById("reading-body");
const readingQuestion = document.getElementById("reading-question");
const drawButton = document.getElementById("draw");
const resetButton = document.getElementById("reset");
const spreadPicker = document.getElementById("spread-picker");
const questionInput = document.getElementById("question");

let activeSpread = spreads[1];

function shuffle(list) {
  const clone = [...list];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function drawCards(count) {
  const shuffled = shuffle(deck);
  return shuffled.slice(0, count).map((card) => ({
    ...card,
    reversed: Math.random() < 0.4
  }));
}

function createCardElement(card, index) {
  const container = document.createElement("article");
  container.className = "card";
  container.style.animationDelay = `${index * 0.08}s`;

  const label = activeSpread.positions[index] || "Card";
  const orientation = card.reversed ? "Reversed" : "Upright";
  const reading = card.reversed ? card.reversed : card.upright;
  const reversedClass = card.reversed ? "reversed" : "";

  container.innerHTML = `
    <span class="meta">${label}</span>
    <div class="card-art ${reversedClass}">
      <img src="${card.image}" alt="${card.name} illustration" loading="lazy" />
    </div>
    <h3>${card.name}</h3>
    <p class="meta">${card.arcana} · ${orientation}</p>
    <div class="keyword">
      ${card.keywords.map((word) => `<span class="badge">${word}</span>`).join("")}
    </div>
    <p class="meaning">${reading}</p>
  `;

  return container;
}

function renderReading(cards) {
  const spreadId = activeSpread.id;
  altar.className = "altar";
  altar.dataset.layout = spreadId;
  altar.classList.toggle("scroll", cards.length >= 7);
  altar.innerHTML = "";
  cards.forEach((card, index) => {
    altar.appendChild(createCardElement(card, index));
  });

  const lines = cards.map((card, index) => {
    const label = activeSpread.positions[index] || "Card";
    const orientation = card.reversed ? "Reversed" : "Upright";
    const message = card.reversed ? card.reversed : card.upright;
    return `<p><strong>${label} — ${card.name} (${orientation})</strong><br>${message}</p>`;
  });

  readingBody.innerHTML = lines.join("");
}

function updateQuestion() {
  const value = questionInput.value.trim();
  readingQuestion.textContent = value ? `Question: ${value}` : "Question: (none)";
}

function selectSpread(spread) {
  activeSpread = spread;
  const chips = Array.from(document.querySelectorAll(".chip"));
  chips.forEach((chip) => chip.classList.toggle("active", chip.dataset.spread === spread.id));
}

function buildSpreadPicker() {
  spreadPicker.innerHTML = spreads
    .map(
      (spread) =>
        `<button class="chip" data-spread="${spread.id}">${spread.name}</button>`
    )
    .join("");

  const chips = Array.from(spreadPicker.querySelectorAll(".chip"));
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const spread = spreads.find((item) => item.id === chip.dataset.spread);
      if (spread) {
        selectSpread(spread);
      }
    });
  });

  selectSpread(activeSpread);
}

buildSpreadPicker();

questionInput.addEventListener("input", updateQuestion);

resetButton.addEventListener("click", () => {
  questionInput.value = "";
  updateQuestion();
  readingBody.innerHTML = '<p class="placeholder">Draw a spread to reveal the story.</p>';
  altar.innerHTML = "";
  altar.className = "altar";
  delete altar.dataset.layout;
});

drawButton.addEventListener("click", () => {
  updateQuestion();
  const cards = drawCards(activeSpread.positions.length);
  renderReading(cards);
});
