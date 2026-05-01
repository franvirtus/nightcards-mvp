const modeDescriptions = {
  "Warm Up": "Light, affectionate prompts to ease into the night.",
  "Deep Talk": "Honest questions for emotional closeness and trust.",
  Spicy: "Playful chemistry and flirtation without getting explicit.",
  "After Dark": "Premium late-night cards with a more luxurious mood."
};

export function ModeSelector(modes, activeMode) {
  return `
    <div class="mode-grid">
      ${modes
        .map((mode) => {
          const isActive = mode.name === activeMode;
          const classes = ["mode-pill"];
          if (isActive) classes.push("active");
          if (mode.locked) classes.push("locked");

          return `
            <button
              class="${classes.join(" ")}"
              data-action="${mode.locked ? "locked-mode" : "set-mode"}"
              data-mode="${mode.name}"
              type="button"
            >
              <div class="mode-header">
                <strong>${mode.name}</strong>
                ${mode.locked ? '<span class="badge badge-premium">Premium</span>' : ""}
              </div>
              <p>${modeDescriptions[mode.name]}</p>
            </button>
          `;
        })
        .join("")}
    </div>
  `;
}
