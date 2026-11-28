const BOX_STEPS = [
  [
    "Turn the box into a stage",
    "Lay the box on one long side, with the open side facing you. The bottom of the box is now the back wall. Put your meadow sketch behind the figures. You could use a copy or draw a new meadow on scrap paper.",
  ],
  [
    "Make a figure stand up",
    "Draw Persephone on a strip of paper or thin card. Leave a little extra paper below her feet. Fold that strip backward like the foot of an L. Tape the foot to the floor of the box and see if she stands.",
  ],
  [
    "Show one change",
    "What happens to the same meadow when Persephone is away? Try a bare plant and a blooming plant side by side, or draw them on the two sides of a card you can turn. Where will Demeter stand?",
  ],
  [
    "Tell the story with your box",
    "Point to the meadow, move or point to Persephone, then show the change in the plants. Ask a listener what changed and why. Add your title where they can see it. Write your own paragraph to go with the box.",
  ],
];
const BOX_VIDEOS = [
  [
    "Howcast · How to make a diorama",
    "https://www.youtube.com/watch?v=_DJKyM3JIAI",
    "Turning a shoebox on its side, setting a backdrop, and standing paper figures up front.",
  ],
  [
    "T Does Cool Stuff · Shoebox diorama step by step",
    "https://www.youtube.com/watch?v=fEKDGHt2404",
    "Kid-friendly walkthrough: ground floor (2:08) and layering pieces from back to front (2:42).",
  ],
  [
    "Fitzwilliam Museum · The story of Demeter and Persephone",
    "https://fitzmuseum.cam.ac.uk/learn-with-us/the-story-of-demeter-and-persephone",
    "Short museum retelling with art clues for the characters and the changing seasons.",
  ],
  [
    "Finished Demeter and Persephone diorama photo",
    "https://goddessinateapot.com/2009/03/15/the-reunion-of-demeter-and-persephone-a-moment-in-peeps/",
    "One example of a finished reunion scene to spark ideas without copying.",
  ],
];
function shoeboxVideos() {
  const items = BOX_VIDEOS.map(
    ([label, url, note]) =>
      '<li><a class="download" target="_blank" rel="noopener noreferrer" href="' +
      url +
      '">' +
      esc(label) +
      ' (opens a new tab)</a><p class="caption">' +
      esc(note) +
      "</p></li>",
  ).join("");
  return (
    '<details class="panel"><summary>Watch a shoebox build (optional)</summary>' +
    "<h3>Before you watch</h3>" +
    "<p>Watch how the builder puts faraway things on the back wall and places smaller figures closer to the open front. What belongs in the back of your box, and what will stand out front?</p>" +
    '<ul class="videoLinks">' +
    items +
    "</ul>" +
    "<h3>Afterward</h3>" +
    "<p>Try standing one scrap-paper figure with a folded foot in front of your meadow before gluing anything down.</p>" +
    "<h3>Try it offline</h3>" +
    "<p>No internet? Use the three pictures above: lay the box on its long side, prop your meadow on the back wall, and tape a folded L-tab under one paper figure.</p>" +
    "</details>"
  );
}
const BOX_STUDIO_TABS = [
  ["split", "1. Split Season Stage"],
  ["book", "2. Hinged Storybook"],
  ["tower", "3. Two-Story World"],
  ["tricks", "4. Fold & Stand Tricks"],
];
const BOX_STUDIO_DESIGNS = {
  split: {
    title: "Split Meadow & Underworld",
    badge: "Recommended",
    subtitle:
      "Lay a hinged shoebox on its long side. Left = sunny Spring meadow (your sketch!), Right = Hades’ cave & Winter.",
    kidJob:
      "Color your meadow sketch, draw Demeter, Persephone & Hades, and slide Persephone between seasons.",
    adultJob:
      "Fold or trim the hinged lid cleanly, cover the box logo strip, and help tape the first L-tab foot.",
    steps: [
      [
        "Tip & prep the box",
        "Turn the open box sideways. Fold the hinged lid behind (or trim it off) and tape a title banner over the white top.",
      ],
      [
        "Add two-season walls",
        "Tape your colored meadow sketch and butterfly on the left back wall. Leave brown kraft on the right for Hades’ cave and bare twigs.",
      ],
      [
        "Stand the 3 characters",
        "Fold L-tab feet under Demeter (left), Hades with 6 red seeds (right), and movable Persephone in the middle.",
      ],
      [
        "Tell the seasons story!",
        "Tap Spring / Winter above! Move Persephone left for blooming flowers, or right for frost and winter.",
      ],
    ],
  },
  book: {
    title: "Hinged Storybook Stage",
    badge: "Zero Cutting!",
    subtitle:
      "Keep the attached lid! Open the box like a big book: Paragraph on the left flat lid, 3D meadow stage inside the right box.",
    kidJob:
      "Write and decorate your myth paragraph on the left book page, then arrange your 3D meadow on the right.",
    adultJob:
      "Tape a neat paper border inside the lid so the paragraph stays flat, and help fold the L-tab figures.",
    steps: [
      [
        "Open like a storybook",
        "Stand the box so the hinge is on the left. No cardboard cutting required!",
      ],
      [
        "Left lid = Paragraph page",
        "Glue a clean sheet on the kraft lid for your Title and neat 5-check paragraph so it never gets separated from your box.",
      ],
      [
        "Right box = 3D stage",
        "Fit your meadow sketch on the back wall, add curled green grass on the floor, and tape Demeter, Persephone & Hades.",
      ],
      [
        "Flip season & close to go",
        "Spin a 2-sided flower/twig card to show Spring and Winter. Fold the lid over gently to carry your diorama safely to class!",
      ],
    ],
  },
  tower: {
    title: "Two-Story World",
    badge: "2-Level Stage",
    subtitle:
      "Inspired by two-level class diorama examples! Upstairs = Earth’s sunny meadow, Downstairs = Hades’ Underworld.",
    kidJob:
      "Decorate the sunny upstairs meadow, draw dark cave rocks downstairs, and move Persephone up and down.",
    adultJob:
      "Cut the hinged lid into a middle shelf with 1-inch folded side tabs, and tape the shelf firmly inside.",
    steps: [
      [
        "Build the middle shelf",
        "Cut off the hinged lid. Trim a flat shelf with two 1-inch side flaps, fold flaps down, and tape midway inside.",
      ],
      [
        "Upstairs = Sunny Meadow",
        "Line the top level with sky paper, your hill and butterfly meadow sketch, green grass, and standing Demeter.",
      ],
      [
        "Downstairs = Underworld",
        "The brown kraft cardboard already looks like underground rock! Add dark paper stones, Hades, and 6 ruby seeds.",
      ],
      [
        "Move Persephone up/down",
        "Toggle Spring / Winter! When Persephone rides up, flowers bloom; when she goes down, snow falls upstairs!",
      ],
    ],
  },
  tricks: {
    title: "Paper Craft Tricks",
    badge: "Easy How-To",
    subtitle:
      "Four quick paper tricks that make any shoebox diorama look 3D, neat, and sturdy enough to carry to school.",
    kidJob:
      "Draw, color, cut paper characters, and test where each piece looks best at eye level before taping.",
    adultJob:
      "Help make crisp folds on thin card tabs and cut thicker box flaps if needed.",
    steps: [
      [
        "Fold an L-tab foot",
        "Leave 1 inch of extra paper under Persephone’s shoes. Fold it backward like an L and tape the flat foot down.",
      ],
      [
        "Make a flip-card plant",
        "Draw blooming flowers on side 1 and a bare snowy twig on side 2. Turn the card while telling the myth!",
      ],
      [
        "Hide the shoebox logo",
        "Tape light blue or gold paper over the printed box logo and add a big Title sign with simple paper pillars.",
      ],
      [
        "Layer Back · Mid · Front",
        "Sky and hills go flat on the back wall; Demeter and trees stand in the middle; grass and Persephone stand up front!",
      ],
    ],
  },
};
const boxGuide = {
  design: "split",
  step: 4,
  season: "spring",
  seasonChanged: false,
  timer: null,
};
function stopBoxPlay() {
  if (boxGuide.timer) {
    clearInterval(boxGuide.timer);
    boxGuide.timer = null;
  }
}
function boxSvgDefs() {
  return (
    "<defs>" +
    '<linearGradient id="skySpring" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#8fd3f4"/><stop offset="100%" stop-color="#e0f4ff"/></linearGradient>' +
    '<linearGradient id="skyWinter" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7c8da6"/><stop offset="100%" stop-color="#cfd8e3"/></linearGradient>' +
    '<linearGradient id="caveGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#3a2c38"/><stop offset="100%" stop-color="#614742"/></linearGradient>' +
    '<linearGradient id="kraftGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#c19467"/><stop offset="100%" stop-color="#a2744a"/></linearGradient>' +
    '<linearGradient id="kraftDark" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#9e7047"/><stop offset="100%" stop-color="#7d5533"/></linearGradient>' +
    '<linearGradient id="meadowHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#7dc96d"/><stop offset="100%" stop-color="#4e9445"/></linearGradient>' +
    '<linearGradient id="frostHill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d5e1ec"/><stop offset="100%" stop-color="#9fb3c4"/></linearGradient>' +
    '<filter id="softShadow" x="-10%" y="-10%" width="125%" height="125%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#1b1b1b" flood-opacity="0.22"/></filter>' +
    "</defs>"
  );
}
function boxButterfly(x, y, show) {
  if (!show) return "";
  return (
    '<g transform="translate(' +
    x +
    "," +
    y +
    ')"><g class="anim-butterfly">' +
    '<ellipse cx="-5" cy="-3" rx="6" ry="4.2" fill="#ffbe55" stroke="#5a3818" stroke-width="1"/>' +
    '<ellipse cx="5" cy="-3" rx="6" ry="4.2" fill="#ffbe55" stroke="#5a3818" stroke-width="1"/>' +
    '<ellipse cx="-4" cy="3" rx="4.5" ry="3.2" fill="#f78ca2" stroke="#5a3818" stroke-width="1"/>' +
    '<ellipse cx="4" cy="3" rx="4.5" ry="3.2" fill="#f78ca2" stroke="#5a3818" stroke-width="1"/>' +
    '<rect x="-1.4" y="-5" width="2.8" height="10" rx="1.4" fill="#4a3220"/>' +
    "</g></g>"
  );
}
function boxFlower(x, y, blooming) {
  if (blooming) {
    return (
      '<g transform="translate(' +
      x +
      "," +
      y +
      ')"><g class="anim-sway">' +
      '<path d="M0,0 Q-2,-12 0,-24" stroke="#2f7d32" stroke-width="2.2" fill="none"/>' +
      '<path d="M0,-10 C-10,-16 -12,-5 0,-5 C12,-5 10,-16 0,-10 Z" fill="#5dbb63" stroke="#2c6b31" stroke-width="0.9"/>' +
      '<circle cx="0" cy="-26" r="5" fill="#ff7aa2"/>' +
      '<circle cx="-4" cy="-23" r="4" fill="#ff9eb9"/>' +
      '<circle cx="4" cy="-23" r="4" fill="#ff9eb9"/>' +
      '<circle cx="0" cy="-24" r="2.6" fill="#ffd94a"/>' +
      "</g></g>"
    );
  }
  return (
    '<g transform="translate(' +
    x +
    "," +
    y +
    ')">' +
    '<path d="M0,0 Q4,-10 7,-18" stroke="#6f5846" stroke-width="2" fill="none"/>' +
    '<path d="M3,-9 L10,-12 M4,-13 L-2,-16" stroke="#6f5846" stroke-width="1.4" fill="none"/>' +
    "</g>"
  );
}
function boxFigure(x, y, role, scale) {
  const dress =
    role === "demeter"
      ? "#e5a93c"
      : role === "persephone"
        ? "#ec7da5"
        : "#3b3556";
  const accent =
    role === "demeter"
      ? "#fff0b3"
      : role === "persephone"
        ? "#9de08f"
        : "#9c2f4f";
  const hair = role === "hades" ? "#1e1b29" : "#4b301c";
  const label =
    role === "demeter"
      ? "Demeter"
      : role === "persephone"
        ? "Persephone"
        : "Hades";
  return (
    '<g transform="translate(' +
    x +
    "," +
    y +
    ") scale(" +
    scale +
    ')">' +
    '<polygon points="-9,0 9,0 13,5 -6,5" fill="#f7f2e4" stroke="#85745d" stroke-width="1"/>' +
    '<rect x="-5" y="1" width="11" height="3.5" fill="#d9e7ff" opacity="0.75"/>' +
    '<polygon points="-11,0 11,0 6,-26 -6,-26" fill="' +
    dress +
    '" stroke="#2b211b" stroke-width="1.2"/>' +
    '<path d="M-7,-12 Q0,-16 7,-12" stroke="' +
    accent +
    '" stroke-width="2.2" fill="none"/>' +
    '<circle cx="0" cy="-33" r="7.5" fill="#ffdfc4" stroke="#2b211b" stroke-width="1.1"/>' +
    '<path d="M-7.5,-34 C-7,-43 7,-43 7.5,-34" fill="' +
    hair +
    '"/>' +
    (role === "demeter"
      ? '<path d="M-6,-39 L-3,-44 L0,-40 L3,-44 L6,-39" fill="#ffd447" stroke="#946200" stroke-width="0.9"/>'
      : "") +
    (role === "persephone"
      ? '<circle cx="-4" cy="-40" r="2.2" fill="#ff7aa2"/><circle cx="0" cy="-41.5" r="2.2" fill="#ffe066"/><circle cx="4" cy="-40" r="2.2" fill="#8ce99a"/>'
      : "") +
    (role === "hades"
      ? '<polygon points="-6,-39 -4,-45 0,-41 4,-45 6,-39" fill="#6d648c" stroke="#1e1b29" stroke-width="0.9"/>'
      : "") +
    '<circle cx="-2.4" cy="-33" r="0.9" fill="#222"/><circle cx="2.4" cy="-33" r="0.9" fill="#222"/>' +
    '<path d="' +
    (role === "hades"
      ? "M-2.2,-29.2 L2.2,-29.2"
      : "M-2.5,-29.8 Q0,-27.4 2.5,-29.8") +
    '" stroke="#222" stroke-width="1" fill="none"/>' +
    '<rect x="-24" y="7" width="48" height="13" rx="6" fill="#ffffff" fill-opacity="0.92" stroke="#7d6e5d" stroke-width="0.7"/>' +
    '<text x="0" y="16.3" text-anchor="middle" font-size="8.2" font-weight="700" fill="#26211d">' +
    label +
    "</text></g>"
  );
}
function boxSnow(x0, y0, w) {
  return (
    '<g fill="#ffffff" opacity="0.92">' +
    '<circle class="anim-snow1" cx="' +
    (x0 + w * 0.18) +
    '" cy="' +
    y0 +
    '" r="2.6"/>' +
    '<circle class="anim-snow2" cx="' +
    (x0 + w * 0.48) +
    '" cy="' +
    (y0 + 6) +
    '" r="2.1"/>' +
    '<circle class="anim-snow3" cx="' +
    (x0 + w * 0.78) +
    '" cy="' +
    (y0 - 2) +
    '" r="2.8"/>' +
    '<circle class="anim-snow2" cx="' +
    (x0 + w * 0.32) +
    '" cy="' +
    (y0 + 18) +
    '" r="1.9"/>' +
    '<circle class="anim-snow1" cx="' +
    (x0 + w * 0.64) +
    '" cy="' +
    (y0 + 14) +
    '" r="2.3"/></g>'
  );
}
function boxSun(cx, cy) {
  const rays = Array.from(
    { length: 8 },
    (_, i) =>
      '<line x1="0" y1="-15" x2="0" y2="-20" stroke="#ffb703" stroke-width="2.2" stroke-linecap="round" transform="rotate(' +
      i * 45 +
      ')"/>',
  ).join("");
  return (
    '<g transform="translate(' +
    cx +
    "," +
    cy +
    ')"><g class="anim-sun">' +
    rays +
    '</g><circle cx="0" cy="0" r="11" fill="#ffd94a" stroke="#f59e0b" stroke-width="1.3"/></g>'
  );
}
function boxSeeds(x, y) {
  return (
    '<g transform="translate(' +
    x +
    "," +
    y +
    ')">' +
    '<ellipse cx="0" cy="4" rx="13" ry="4.5" fill="#d9a066" stroke="#5e3a1a" stroke-width="1"/>' +
    '<circle cx="-5" cy="2" r="2.1" fill="#d90429"/><circle cx="-1" cy="1" r="2.1" fill="#ef233c"/>' +
    '<circle cx="3" cy="2" r="2.1" fill="#d90429"/><circle cx="6" cy="3.5" r="2.0" fill="#ef233c"/>' +
    '<circle cx="-3" cy="4" r="2.0" fill="#b80021"/><circle cx="1.5" cy="4" r="2.0" fill="#d90429"/></g>'
  );
}
function boxSplitSvg() {
  const isSpring = boxGuide.season === "spring",
    s = boxGuide.step,
    persX = isSpring ? 176 : 292;
  return (
    boxSvgDefs() +
    '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
    '<rect x="0" y="218" width="460" height="54" fill="#d8c3a5"/>' +
    '<line x1="0" y1="218" x2="460" y2="218" stroke="#b0926c" stroke-width="1.5"/>' +
    '<g filter="url(#softShadow)">' +
    '<polygon points="56,36 404,36 420,52 40,52" fill="#ffffff" stroke="#c8c2b8" stroke-width="1.4"/>' +
    '<rect x="40" y="52" width="380" height="176" rx="3" fill="#ffffff" stroke="#b9b2a6" stroke-width="1.5"/>' +
    '<rect x="52" y="64" width="356" height="152" fill="url(#kraftGrad)" stroke="#7c5634" stroke-width="1.2"/>' +
    '<polygon points="52,64 78,84 78,194 52,216" fill="url(#kraftDark)"/>' +
    '<polygon points="408,64 382,84 382,194 408,216" fill="url(#kraftDark)"/>' +
    '<polygon points="52,216 78,194 382,194 408,216" fill="#b38255" stroke="#7c5634" stroke-width="1"/>' +
    '<rect x="78" y="84" width="304" height="110" fill="#c79c71" stroke="#7c5634" stroke-width="1"/></g>' +
    (s === 1
      ? '<text x="230" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#b44332" letter-spacing="1.5">SHOE BOX</text>' +
        '<g class="anim-bounce"><rect x="135" y="10" width="190" height="21" rx="6" fill="#2d6a4f"/>' +
        '<text x="230" y="24" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Cover top logo with your Title!</text></g>' +
        '<path d="M40,228 L420,228 L434,256 L26,256 Z" fill="#c79c71" fill-opacity="0.45" stroke="#8c6239" stroke-width="1.3" stroke-dasharray="5,4"/>' +
        '<text x="230" y="246" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5e3e1e">Hinged lid folds behind OR lays flat in front as a meadow lawn</text>'
      : '<rect x="122" y="34" width="216" height="22" rx="5" fill="#fff7dc" stroke="#b5832b" stroke-width="1.3"/>' +
        '<text x="230" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#2d4739">DEMETER &amp; PERSEPHONE</text>') +
    (s >= 2
      ? '<g class="' +
        (boxGuide.seasonChanged ? "" : "anim-pop") +
        '">' +
        '<rect x="78" y="84" width="154" height="110" fill="' +
        (isSpring ? "url(#skySpring)" : "url(#skyWinter)") +
        '"/>' +
        '<path d="M78,136 C96,122 108,148 134,149 C165,150 195,146 232,148 L232,194 L78,194 Z" fill="' +
        (isSpring ? "url(#meadowHill)" : "url(#frostHill)") +
        '"/>' +
        (isSpring ? boxSun(116, 108) : boxSnow(82, 92, 140)) +
        boxButterfly(196, 106, isSpring) +
        '<polygon points="52,216 78,194 232,194 232,216" fill="' +
        (isSpring ? "#67b357" : "#bccad6") +
        '"/>' +
        boxFlower(106, 206, isSpring) +
        boxFlower(214, 205, isSpring) +
        '<rect x="232" y="84" width="150" height="110" fill="url(#caveGrad)"/>' +
        '<path d="M232,84 L382,84 L382,194 L356,194 Q346,118 306,118 Q266,118 256,194 L232,194 Z" fill="#2b1f29"/>' +
        '<path d="M242,194 L242,142 M242,164 L256,152 M242,155 L230,145" stroke="#8a6c55" stroke-width="2.4" fill="none"/>' +
        '<polygon points="232,216 232,194 382,194 408,216" fill="#5e4b45"/>' +
        '<polygon points="354,148 361,134 366,150" fill="#a78bfa" opacity="0.85"/>' +
        boxSeeds(306, 204) +
        "</g>"
      : "") +
    (s >= 3
      ? '<g class="' +
        (boxGuide.seasonChanged ? "" : "anim-pop") +
        '">' +
        boxFigure(126, 206, "demeter", 0.96) +
        boxFigure(346, 206, "hades", 0.96) +
        '</g><g class="' +
        (boxGuide.seasonChanged
          ? isSpring
            ? "glide-left"
            : "glide-right"
          : "") +
        '" style="' +
        (boxGuide.seasonChanged
          ? ""
          : "transform:translate(" + persX + "px,207px);") +
        '">' +
        boxFigure(0, 0, "persephone", 0.96) +
        "</g>"
      : "") +
    (s >= 4
      ? '<rect x="74" y="234" width="312" height="27" rx="13.5" fill="' +
        (isSpring ? "#2d6a4f" : "#3b4f73") +
        '"/>' +
        '<text x="230" y="251.5" text-anchor="middle" font-size="11" font-weight="700" fill="#ffffff">' +
        (isSpring
          ? "Spring: Persephone is with Demeter — Meadow blooms!"
          : "Winter: Persephone is in the Underworld — Earth rests!") +
        "</text>"
      : "")
  );
}
function boxBookSvg() {
  const isSpring = boxGuide.season === "spring",
    s = boxGuide.step;
  return (
    boxSvgDefs() +
    '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
    '<rect x="0" y="220" width="460" height="52" fill="#d8c3a5"/>' +
    '<g filter="url(#softShadow)">' +
    '<rect x="224" y="42" width="208" height="184" rx="3" fill="#ffffff" stroke="#b9b2a6" stroke-width="1.5"/>' +
    '<rect x="234" y="52" width="188" height="164" fill="url(#kraftGrad)" stroke="#7c5634" stroke-width="1.2"/>' +
    '<polygon points="234,52 254,68 254,196 234,216" fill="url(#kraftDark)"/>' +
    '<polygon points="422,52 402,68 402,196 422,216" fill="url(#kraftDark)"/>' +
    '<polygon points="234,216 254,196 402,196 422,216" fill="#b38255" stroke="#7c5634" stroke-width="1"/>' +
    '<rect x="254" y="68" width="148" height="128" fill="#c79c71" stroke="#7c5634" stroke-width="1"/></g>' +
    '<g class="' +
    (s === 1 ? "anim-lid" : "") +
    '" filter="url(#softShadow)">' +
    '<path d="M36,52 L54,42 L54,226 L36,216 Z" fill="#b58356" stroke="#7c5634" stroke-width="1.1"/>' +
    '<rect x="54" y="42" width="170" height="184" fill="url(#kraftGrad)" stroke="#7c5634" stroke-width="1.4"/>' +
    '<line x1="224" y1="42" x2="224" y2="226" stroke="#5e3e1e" stroke-width="2.4" stroke-dasharray="5,3"/></g>' +
    (s === 1
      ? '<rect x="74" y="114" width="130" height="36" rx="8" fill="#2d6a4f"/>' +
        '<text x="139" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ffffff">Attached lid opens left!</text>' +
        '<text x="139" y="143" text-anchor="middle" font-size="9.5" fill="#e9f5ee">Zero cardboard cutting</text>' +
        '<text x="328" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#4f3318">3D Diorama Box</text>'
      : "") +
    (s >= 2
      ? '<g class="' +
        (boxGuide.seasonChanged ? "" : "anim-pop") +
        '">' +
        '<rect x="68" y="56" width="142" height="156" rx="6" fill="#fffdf6" stroke="#b5832b" stroke-width="1.4"/>' +
        '<polygon points="78,74 139,60 200,74" fill="#f3d999" stroke="#9e6d1c" stroke-width="1"/>' +
        '<text x="139" y="87" text-anchor="middle" font-size="9.2" font-weight="800" fill="#264638">Demeter &amp; Persephone</text>' +
        '<line x1="78" y1="93" x2="200" y2="93" stroke="#d4c6a8" stroke-width="1"/>' +
        '<text x="78" y="106" font-size="7.6" fill="#3a332c">In the Greek myth Demeter</text>' +
        '<text x="78" y="117" font-size="7.6" fill="#3a332c">and Persephone, Hades took</text>' +
        '<text x="78" y="128" font-size="7.6" fill="#3a332c">Persephone underground.</text>' +
        '<text x="78" y="139" font-size="7.6" fill="#3a332c">Demeter grew sad and Earth</text>' +
        '<text x="78" y="150" font-size="7.6" fill="#3a332c">turned cold. When she came</text>' +
        '<text x="78" y="161" font-size="7.6" fill="#3a332c">back, spring bloomed again!</text>' +
        '<rect x="78" y="172" width="122" height="17" rx="8" fill="#e6f4ea" stroke="#2d6a4f" stroke-width="0.9"/>' +
        '<text x="139" y="183.5" text-anchor="middle" font-size="8.2" font-weight="700" fill="#1e4d38">All 5 Paragraph Checks!</text>' +
        boxSeeds(139, 198) +
        "</g>"
      : "") +
    (s >= 3
      ? '<g class="' +
        (boxGuide.seasonChanged ? "" : "anim-pop") +
        '">' +
        '<rect x="254" y="68" width="148" height="128" fill="' +
        (isSpring ? "url(#skySpring)" : "url(#skyWinter)") +
        '"/>' +
        '<path d="M254,126 C272,112 288,136 318,138 C350,140 375,134 402,136 L402,196 L254,196 Z" fill="' +
        (isSpring ? "url(#meadowHill)" : "url(#frostHill)") +
        '"/>' +
        (isSpring ? boxSun(284, 92) : boxSnow(260, 74, 134)) +
        boxButterfly(370, 92, isSpring) +
        '<polygon points="234,216 254,196 402,196 422,216" fill="' +
        (isSpring ? "#67b357" : "#bccad6") +
        '"/>' +
        boxFigure(286, 205, "demeter", 0.9) +
        boxFigure(334, 207, "persephone", 0.9) +
        boxFigure(382, 205, "hades", 0.85) +
        "</g>"
      : "") +
    (s >= 4
      ? '<rect x="303" y="156" width="22" height="32" rx="4" fill="#fffdf6" stroke="#2d6a4f" stroke-width="1.2"/>' +
        boxFlower(314, 185, isSpring) +
        '<rect x="76" y="236" width="308" height="26" rx="13" fill="' +
        (isSpring ? "#2d6a4f" : "#3b4f73") +
        '"/>' +
        '<text x="230" y="253" text-anchor="middle" font-size="10.8" font-weight="700" fill="#ffffff">' +
        (isSpring
          ? "Flip card shows blooms! Fold lid gently to carry to school."
          : "Flip card shows winter twigs! Paragraph stays taped inside.") +
        "</text>"
      : "")
  );
}
function boxTowerSvg() {
  const isSpring = boxGuide.season === "spring",
    s = boxGuide.step,
    persY = isSpring ? 124 : 212;
  return (
    boxSvgDefs() +
    '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
    '<rect x="0" y="226" width="460" height="46" fill="#d8c3a5"/>' +
    '<g filter="url(#softShadow)">' +
    '<rect x="116" y="28" width="228" height="202" rx="3" fill="#ffffff" stroke="#b9b2a6" stroke-width="1.5"/>' +
    '<rect x="126" y="38" width="208" height="182" fill="url(#kraftGrad)" stroke="#7c5634" stroke-width="1.2"/>' +
    '<rect x="142" y="50" width="176" height="158" fill="#c79c71" stroke="#7c5634" stroke-width="1"/></g>' +
    '<rect x="136" y="12" width="188" height="20" rx="5" fill="#fff7dc" stroke="#b5832b" stroke-width="1.3"/>' +
    '<text x="230" y="25.5" text-anchor="middle" font-size="10.8" font-weight="800" fill="#2d4739">DEMETER &amp; PERSEPHONE</text>' +
    '<rect x="126" y="126" width="208" height="11" fill="#b88758" stroke="#6c4928" stroke-width="1.3"/>' +
    '<rect x="126" y="137" width="10" height="16" fill="#9e7047" stroke="#6c4928" stroke-width="0.9"/>' +
    '<rect x="324" y="137" width="10" height="16" fill="#9e7047" stroke="#6c4928" stroke-width="0.9"/>' +
    (s === 1
      ? '<rect x="18" y="96" width="90" height="42" rx="7" fill="#2d6a4f"/>' +
        '<text x="63" y="113" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Cut shelf from</text>' +
        '<text x="63" y="127" text-anchor="middle" font-size="9.5" fill="#e8f5ee">hinged lid!</text>' +
        '<line x1="108" y1="126" x2="124" y2="130" stroke="#2d6a4f" stroke-width="2"/>' +
        '<rect x="352" y="114" width="96" height="42" rx="7" fill="#7c5634"/>' +
        '<text x="400" y="131" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">Fold 1&quot; tabs</text>' +
        '<text x="400" y="145" text-anchor="middle" font-size="9.5" fill="#f7e6d4">&amp; tape sides</text>' +
        '<line x1="352" y1="138" x2="336" y2="142" stroke="#7c5634" stroke-width="2"/>' +
        '<text x="230" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#4f3318">Floor 2: Sunny Earth</text>' +
        '<text x="230" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="#4f3318">Floor 1: Underworld</text>'
      : "") +
    (s >= 2
      ? '<g class="' +
        (boxGuide.seasonChanged ? "" : "anim-pop") +
        '">' +
        '<rect x="142" y="50" width="176" height="76" fill="' +
        (isSpring ? "url(#skySpring)" : "url(#skyWinter)") +
        '"/>' +
        '<path d="M142,92 C164,80 184,99 224,100 C260,101 292,96 318,98 L318,126 L142,126 Z" fill="' +
        (isSpring ? "url(#meadowHill)" : "url(#frostHill)") +
        '"/>' +
        (isSpring ? boxSun(168, 69) : boxSnow(148, 56, 160)) +
        boxButterfly(286, 70, isSpring) +
        '<rect x="126" y="122" width="208" height="7" fill="' +
        (isSpring ? "#5aa84c" : "#cbd7e3") +
        '"/>' +
        boxFlower(158, 125, isSpring) +
        boxFlower(302, 125, isSpring) +
        boxFigure(188, 124, "demeter", 0.8) +
        "</g>"
      : "") +
    (s >= 3
      ? '<g class="' +
        (boxGuide.seasonChanged ? "" : "anim-pop") +
        '">' +
        '<rect x="142" y="137" width="176" height="71" fill="url(#caveGrad)"/>' +
        '<polygon points="154,137 166,137 160,152" fill="#2b1f29"/>' +
        '<polygon points="212,137 228,137 220,150" fill="#2b1f29"/>' +
        '<polygon points="274,137 288,137 281,153" fill="#2b1f29"/>' +
        '<polygon points="156,204 162,188 167,204" fill="#a78bfa" opacity="0.9"/>' +
        '<polygon points="296,204 302,190 307,204" fill="#c084fc" opacity="0.85"/>' +
        '<rect x="126" y="208" width="208" height="12" fill="#5b4640"/>' +
        boxSeeds(202, 206) +
        boxFigure(276, 212, "hades", 0.8) +
        "</g>"
      : "") +
    (s >= 4
      ? '<g class="' +
        (boxGuide.seasonChanged
          ? isSpring
            ? "glide-up"
            : "glide-down"
          : "") +
        '" style="' +
        (boxGuide.seasonChanged
          ? ""
          : "transform:translate(234px," + persY + "px);") +
        '">' +
        boxFigure(0, 0, "persephone", 0.8) +
        '</g><g class="anim-bounce"><rect x="356" y="88" width="90" height="78" rx="8" fill="' +
        (isSpring ? "#2d6a4f" : "#3b4f73") +
        '"/>' +
        '<text x="401" y="109" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">' +
        (isSpring ? "UP" : "DOWN") +
        "</text>" +
        '<text x="401" y="126" text-anchor="middle" font-size="9.5" font-weight="700" fill="#ffffff">' +
        (isSpring ? "Upstairs:" : "Downstairs:") +
        "</text>" +
        '<text x="401" y="140" text-anchor="middle" font-size="9.2" fill="#edf4ff">' +
        (isSpring ? "Spring blooms!" : "Winter frost!") +
        "</text>" +
        '<text x="401" y="156" text-anchor="middle" font-size="8.2" fill="#dbeafe">Move Persephone</text></g>' +
        '<rect x="14" y="86" width="90" height="82" rx="7" fill="#fffdf6" stroke="#b5832b" stroke-width="1.2"/>' +
        '<text x="59" y="103" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2d4739">Written</text>' +
        '<text x="59" y="114" text-anchor="middle" font-size="8.8" font-weight="700" fill="#2d4739">Paragraph</text>' +
        '<line x1="26" y1="125" x2="92" y2="125" stroke="#c8bc9e" stroke-width="1.2"/>' +
        '<line x1="26" y1="135" x2="92" y2="135" stroke="#c8bc9e" stroke-width="1.2"/>' +
        '<line x1="26" y1="145" x2="92" y2="145" stroke="#c8bc9e" stroke-width="1.2"/>' +
        '<text x="59" y="160" text-anchor="middle" font-size="8" fill="#5e5242">Tape to side wall</text>'
      : "")
  );
}
function boxTricksSvg() {
  const s = boxGuide.step,
    isSpring = boxGuide.season === "spring";
  if (s === 1) {
    return (
      boxSvgDefs() +
      '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
      '<text x="230" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#2d4739">Trick 1: Fold an L-Tab Foot to Stand Any Figure</text>' +
      '<rect x="52" y="54" width="68" height="142" rx="4" fill="#fffdf6" stroke="#85745d" stroke-width="1.4"/>' +
      boxFigure(86, 152, "persephone", 1.1) +
      '<line x1="52" y1="158" x2="120" y2="158" stroke="#c0392b" stroke-width="1.6" stroke-dasharray="4,3"/>' +
      '<text x="86" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#c0392b">1&quot; extra tab</text>' +
      '<text x="86" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#40372e">1. Cut strip</text>' +
      '<text x="148" y="130" text-anchor="middle" font-size="20" fill="#2d6a4f">&#8594;</text>' +
      '<line x1="172" y1="190" x2="274" y2="190" stroke="#7c5634" stroke-width="2.5"/>' +
      '<rect x="181" y="96" width="8" height="94" rx="2" fill="#ec7da5" stroke="#2b211b" stroke-width="1.2"/>' +
      '<circle cx="185" cy="84" r="10" fill="#ffdfc4" stroke="#2b211b" stroke-width="1.2"/>' +
      '<g class="anim-ltab"><rect x="181" y="190" width="8" height="44" rx="2" fill="#f7f2e4" stroke="#c0392b" stroke-width="1.4"/></g>' +
      '<text x="225" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#c0392b">Fold 90 deg back</text>' +
      '<text x="225" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#40372e">2. Fold like an L</text>' +
      '<text x="298" y="130" text-anchor="middle" font-size="20" fill="#2d6a4f">&#8594;</text>' +
      '<polygon points="318,200 342,178 430,178 446,200" fill="#b38255" stroke="#7c5634" stroke-width="1.2"/>' +
      boxFigure(382, 188, "persephone", 1.15) +
      '<rect x="366" y="187" width="32" height="8" rx="2" fill="#93c5fd" opacity="0.7" stroke="#2563eb" stroke-width="0.9"/>' +
      '<text x="382" y="216" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d6a4f">3. Tape foot flat!</text>' +
      '<text x="230" y="250" text-anchor="middle" font-size="10.5" fill="#5e5242">Tip: Use thin cereal-box card or index cards so figures never flop over.</text>'
    );
  }
  if (s === 2) {
    return (
      boxSvgDefs() +
      '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
      '<text x="230" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#2d4739">Trick 2: Two-Sided Flip-Card Season Plant</text>' +
      '<g transform="translate(52,58)"><rect x="0" y="0" width="122" height="142" rx="10" fill="#e8f7ee" stroke="#2d6a4f" stroke-width="2"/>' +
      '<text x="61" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#2d6a4f">FRONT (Spring)</text>' +
      boxFlower(61, 122, true) +
      boxButterfly(92, 54, true) +
      '</g><g transform="translate(202,54)"><text x="28" y="14" text-anchor="middle" font-size="10" font-weight="700" fill="#5e5242">Live Flip</text>' +
      '<g style="transition:transform 0.6s ease;transform-origin:28px 92px;transform:scaleX(' +
      (isSpring ? 1 : -1) +
      ');">' +
      '<rect x="-12" y="24" width="80" height="118" rx="8" fill="' +
      (isSpring ? "#e8f7ee" : "#e2e8f0") +
      '" stroke="' +
      (isSpring ? "#2d6a4f" : "#475569") +
      '" stroke-width="2"/>' +
      boxFlower(28, 126, isSpring) +
      '</g><text x="28" y="160" text-anchor="middle" font-size="10" font-weight="700" fill="' +
      (isSpring ? "#2d6a4f" : "#3b4f73") +
      '">' +
      (isSpring ? "Spring!" : "Winter!") +
      '</text></g><g transform="translate(286,58)"><rect x="0" y="0" width="122" height="142" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>' +
      '<text x="61" y="20" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">BACK (Winter)</text>' +
      boxFlower(61, 122, false) +
      boxSnow(16, 40, 90) +
      '</g><text x="230" y="244" text-anchor="middle" font-size="10.5" fill="#5e5242">Tap the Spring / Winter button above to spin the card! Tape a folded base underneath.</text>'
    );
  }
  if (s === 3) {
    return (
      boxSvgDefs() +
      '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
      '<text x="230" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#2d4739">Trick 3: Turn a Shoebox Into a Greek Temple Stage</text>' +
      '<g transform="translate(30,66)"><rect x="0" y="0" width="166" height="122" rx="4" fill="#ffffff" stroke="#b9b2a6" stroke-width="1.5"/>' +
      '<text x="83" y="68" text-anchor="middle" font-size="14" font-weight="800" fill="#b44332" letter-spacing="1">SHOE BOX</text>' +
      '<text x="83" y="84" text-anchor="middle" font-size="10.5" fill="#555">printed logo</text>' +
      '<text x="83" y="144" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5e5242">Before: Box logo shows</text></g>' +
      '<text x="220" y="132" text-anchor="middle" font-size="22" fill="#2d6a4f">&#8594;</text>' +
      '<g transform="translate(248,58)" class="anim-pop">' +
      '<polygon points="-8,26 91,-8 190,26" fill="#fff7dc" stroke="#b5832b" stroke-width="1.6"/>' +
      '<text x="91" y="19" text-anchor="middle" font-size="9.5" font-weight="800" fill="#2d4739">DEMETER &amp; PERSEPHONE</text>' +
      '<rect x="0" y="26" width="182" height="114" fill="#7dc96d" stroke="#2d6a4f" stroke-width="1.5"/>' +
      '<rect x="20" y="34" width="142" height="98" fill="url(#skySpring)" stroke="#2d6a4f" stroke-width="1"/>' +
      '<rect x="2" y="26" width="16" height="114" fill="#fffdf6" stroke="#b5832b" stroke-width="1"/>' +
      '<rect x="164" y="26" width="16" height="114" fill="#fffdf6" stroke="#b5832b" stroke-width="1"/>' +
      '<text x="91" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#264638">Your 3D Scene!</text>' +
      '<text x="91" y="160" text-anchor="middle" font-size="10.5" font-weight="700" fill="#2d6a4f">After: Greek Temple Frame!</text></g>'
    );
  }
  return (
    boxSvgDefs() +
    '<rect x="0" y="0" width="460" height="272" fill="#f3efe6"/>' +
    '<text x="230" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#2d4739">Trick 4: Build in 3 Layers (Back · Middle · Front)</text>' +
    '<g transform="translate(36,64)" class="anim-pop">' +
    '<rect x="0" y="0" width="114" height="122" rx="6" fill="url(#skySpring)" stroke="#4f7c9b" stroke-width="1.5"/>' +
    '<path d="M0,74 C24,58 42,78 72,78 C92,78 104,74 114,76 L114,122 L0,122 Z" fill="url(#meadowHill)"/>' +
    boxSun(28, 28) +
    boxButterfly(86, 30, true) +
    '<text x="57" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#264638">1. Back Wall</text>' +
    '<text x="57" y="156" text-anchor="middle" font-size="9.5" fill="#5e5242">Sky &amp; meadow sketch</text></g>' +
    '<text x="163" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#2d6a4f">+</text>' +
    '<g transform="translate(176,64)" class="anim-pop">' +
    '<rect x="0" y="0" width="110" height="122" rx="6" fill="#fffdf6" stroke="#b5832b" stroke-width="1.5" stroke-dasharray="4,3"/>' +
    boxFigure(36, 102, "demeter", 0.9) +
    boxFlower(84, 106, true) +
    '<text x="55" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#264638">2. Middle Floor</text>' +
    '<text x="55" y="156" text-anchor="middle" font-size="9.5" fill="#5e5242">Demeter, trees &amp; cave</text></g>' +
    '<text x="299" y="128" text-anchor="middle" font-size="18" font-weight="700" fill="#2d6a4f">+</text>' +
    '<g transform="translate(312,64)" class="anim-pop">' +
    '<rect x="0" y="0" width="112" height="122" rx="6" fill="#fffdf6" stroke="#2d6a4f" stroke-width="1.5" stroke-dasharray="4,3"/>' +
    boxFigure(56, 102, "persephone", 0.95) +
    '<path d="M10,120 L18,98 L24,120 L32,102 L40,120 M76,120 L84,96 L92,120 L100,104 L106,120" stroke="#3b8d40" stroke-width="2" fill="none"/>' +
    '<text x="56" y="142" text-anchor="middle" font-size="10.5" font-weight="800" fill="#264638">3. Front Edge</text>' +
    '<text x="56" y="156" text-anchor="middle" font-size="9.5" fill="#5e5242">Persephone &amp; grass</text></g>' +
    '<text x="230" y="250" text-anchor="middle" font-size="10.5" fill="#5e5242">Look straight into the box at eye level — can you see all 3 layers without blocking the back?</text>'
  );
}
function boxStudioInner() {
  const d = BOX_STUDIO_DESIGNS[boxGuide.design];
  const isSpring = boxGuide.season === "spring";
  const svg =
    boxGuide.design === "split"
      ? boxSplitSvg()
      : boxGuide.design === "book"
        ? boxBookSvg()
        : boxGuide.design === "tower"
          ? boxTowerSvg()
          : boxTricksSvg();
  const tabs = BOX_STUDIO_TABS.map(([id, label]) =>
    button(
      label,
      "boxDesign",
      id,
      boxGuide.design === id ? "on" : "",
      'aria-pressed="' + (boxGuide.design === id) + '"',
    ),
  ).join("");
  const steps = d.steps
    .map(([title, body], idx) => {
      const n = idx + 1,
        active = n === boxGuide.step;
      return (
        '<li><button class="studioStepBtn' +
        (active ? " on" : "") +
        '" data-act="boxStep" data-val="' +
        n +
        '" aria-pressed="' +
        active +
        '"><span class="studioStepHead"><span class="studioNum">' +
        n +
        "</span><strong>" +
        esc(title) +
        "</strong></span>" +
        (active ? "<small>" + esc(body) + "</small>" : "") +
        "</button></li>"
      );
    })
    .join("");
  return (
    '<div class="studioTop"><div><h2>Explore shoebox designs</h2><p class="small">Tap a design, press Play Build to watch each step, and switch Spring / Winter to see Persephone move.</p></div>' +
    button(
      isSpring ? "Spring mode (switch to Winter)" : "Winter mode (switch to Spring)",
      "boxSeason",
      "",
      isSpring ? "" : "on",
    ) +
    '</div><div class="tabs" role="group" aria-label="Shoebox design ideas">' +
    tabs +
    '</div><div class="boxStudioGrid"><div class="boxStageWrap"><div class="boxStageFrame"><svg viewBox="0 0 460 272" role="img" aria-label="' +
    esc(d.title + " — Step " + boxGuide.step + " of 4") +
    '">' +
    svg +
    '</svg></div><div class="boxStageBar"><div class="btnrow">' +
    button("Prev", "boxPrev", "") +
    '<span class="studioCount">Step ' +
    boxGuide.step +
    " / 4</span>" +
    button("Next", "boxNext", "") +
    "</div>" +
    button(
      boxGuide.timer ? "Pause build" : "Play build",
      "boxPlay",
      "",
      "primary",
    ) +
    '</div></div><div class="boxGuideCol"><div class="boxGuideHead"><h3>' +
    esc(d.title) +
    '</h3><span class="studioBadge">' +
    esc(d.badge) +
    "</span></div><p>" +
    esc(d.subtitle) +
    '</p><ol class="studioSteps">' +
    steps +
    '</ol><div class="studioJobs"><p><b>Storyteller:</b> ' +
    esc(d.kidJob) +
    "</p><p><b>Grown-up:</b> " +
    esc(d.adultJob) +
    "</p></div></div></div>"
  );
}
function renderBoxStudio(focusTarget) {
  const host = $("#boxStudio");
  if (!host) return;
  host.innerHTML = boxStudioInner();
  boxGuide.seasonChanged = false;
  if (focusTarget) {
    const hit = [...host.querySelectorAll("button[data-act]")].find(
      (el) =>
        el.dataset.act === focusTarget.dataset.act &&
        el.dataset.val === focusTarget.dataset.val,
    );
    if (hit && !hit.disabled) hit.focus({ preventScroll: true });
  }
}
function shoeboxAction(action, v, target) {
  if (action === "boxDesign" && Object.hasOwn(BOX_STUDIO_DESIGNS, v)) {
    stopBoxPlay();
    boxGuide.design = v;
    boxGuide.step = v === "tricks" ? 1 : 4;
    boxGuide.seasonChanged = false;
    renderBoxStudio(target);
    return true;
  }
  if (action === "boxStep") {
    stopBoxPlay();
    const n = Number(v);
    if (n >= 1 && n <= 4) boxGuide.step = n;
    boxGuide.seasonChanged = false;
    renderBoxStudio(target);
    return true;
  }
  if (action === "boxPrev" || action === "boxNext") {
    stopBoxPlay();
    boxGuide.step =
      action === "boxPrev"
        ? boxGuide.step <= 1
          ? 4
          : boxGuide.step - 1
        : boxGuide.step >= 4
          ? 1
          : boxGuide.step + 1;
    boxGuide.seasonChanged = false;
    renderBoxStudio(target);
    return true;
  }
  if (action === "boxSeason") {
    boxGuide.season = boxGuide.season === "spring" ? "winter" : "spring";
    if (boxGuide.design !== "tricks" && boxGuide.step < 2) boxGuide.step = 4;
    boxGuide.seasonChanged = true;
    renderBoxStudio(target);
    return true;
  }
  if (action === "boxPlay") {
    if (boxGuide.timer) {
      stopBoxPlay();
      renderBoxStudio(target);
      return true;
    }
    boxGuide.step = 1;
    boxGuide.seasonChanged = false;
    boxGuide.timer = setInterval(() => {
      if (state.route !== "shoebox" || !$("#boxStudio")) {
        stopBoxPlay();
        return;
      }
      if (boxGuide.step < 4) {
        boxGuide.step += 1;
        boxGuide.seasonChanged = false;
      } else {
        boxGuide.season = boxGuide.season === "spring" ? "winter" : "spring";
        boxGuide.step = 4;
        boxGuide.seasonChanged = true;
      }
      renderBoxStudio();
    }, 2200);
    renderBoxStudio(target);
    return true;
  }
  return false;
}
function familyHandout(key) {
  const photo = familyPack?.handout?.[key];
  if (!photo) return "";
  const examples = key === "examples",
    label = examples
      ? "See the teacher’s project examples"
      : "See the teacher’s directions";
  const alt = examples
    ? "The class handout shows shoebox scenes and posters that use picture panels."
    : "The class sheet lists a poster or diorama, a written paragraph, five things to include, and the December 1 due date.";
  return (
    '<details class="handoutPhoto"><summary>' +
    label +
    '</summary><figure><img loading="lazy" src="' +
    photo +
    '" alt="' +
    alt +
    '"><figcaption>' +
    (examples
      ? "Find the figures in the shoebox. What do you notice behind them?"
      : "Read the five paragraph checks with a grown-up.") +
    "</figcaption></figure></details>"
  );
}
function projectLabel(s) {
  return s.format === "Diorama" && s.meadowIdea
    ? "Shoebox diorama · " + s.meadowIdea
    : s.format || "Poster or diorama";
}
function chooseMeadowIdea() {
  const chips = Object.keys(MEADOW_IDEAS)
    .map((key) =>
      button(
        key,
        "meadowIdea",
        key,
        state.meadowIdea === key ? "on" : "",
        'aria-pressed="' + (state.meadowIdea === key) + '"',
      ),
    )
    .join("");
  return (
    '<section class="panel"><h2>How will my meadow change?</h2><p>Pick an idea to try with paper scraps. You can change your mind.</p><div class="chips">' +
    chips +
    "</div>" +
    (state.meadowIdea
      ? '<p class="inset" role="status">' +
        esc(MEADOW_IDEAS[state.meadowIdea]) +
        "</p>"
      : "") +
    field(
      "scene",
      "My own plan",
      "When Persephone comes back, my meadow will…",
    ) +
    "</section>"
  );
}
function shoeboxRoom() {
  const diagrams = [
    "Turn the opening toward you",
    "Put the meadow behind the figures",
    "Fold a paper foot and tape it down",
  ]
    .map(
      (label, i) =>
        '<figure><img src="' +
        BOX_ART[i] +
        '" alt=""><figcaption>' +
        label +
        "</figcaption></figure>",
    )
    .join("");
  const steps = BOX_STEPS.map(
    ([title, body], i) =>
      "<li><h3>" + esc(title) + "</h3><p>" + esc(body) + "</p></li>",
  ).join("");
  return (
    head(
      "Project studio · Due December 1",
      "My shoebox diorama",
      "A diorama is a little scene you build inside a box. Someone looking in through the open side can see where your story happens.",
    ) +
    '<section class="panel"><div class="split"><figure><img class="studioPic" src="' +
    (familyPack?.sketch || ART[0]) +
    '" alt="' +
    (familyPack ? "Your meadow sketch" : "Persephone in a flowering meadow") +
    '"><figcaption class="caption">' +
    (familyPack
      ? "Your meadow can become the back wall."
      : "Start with a meadow you draw yourself.") +
    "</figcaption></figure><div><h2>Before you glue</h2><p>Find a shoebox, scrap paper or thin card, crayons, and tape or glue. Rest a picture against the back and stand a folded scrap in front. Look into the box at eye level. Can you see both?</p><p><b>My first decision</b> · Which moment do I want someone to see first?</p></div></div>" +
    familyHandout("examples") +
    "</section>" +
    '<section class="panel" id="boxStudio">' +
    boxStudioInner() +
    "</section>" +
    chooseMeadowIdea() +
    '<section class="panel"><h2>Build it at your table</h2><div class="boxDiagrams">' +
    diagrams +
    '</div><ol class="boxSteps">' +
    steps +
    "</ol></section>" +
    shoeboxVideos() +
    '<section class="panel green"><h2>A job for each of you</h2><p><b>Grown-up</b> · Steady the box, cut thick cardboard if needed, and help tape the first folded foot.</p><p><b>Storyteller</b> · Choose the scene, draw the characters, place them, and tell the story. Ask your listener, “What did you see change in my meadow?”</p></section>' +
    '<section class="panel"><h2>From my box to my paragraph</h2><p>Say the title. Point to the characters and the setting. Tell what happens in order. Finish by explaining why the seasons change <em>in this myth</em>.</p>' +
    familyHandout("directions") +
    '<div class="btnrow">' +
    button("Use my shoebox plan", "useShoebox", "", "primary") +
    button("Write my paragraph", "openStep", 4) +
    "</div></section>"
  );
}
function projectHint() {
  if (state.format === "Diorama")
    return (
      '<div class="inset"><b>My shoebox scene</b><p>Stand the box on its long side. Look through the open front. What belongs on the back wall, and who will stand out in front?</p>' +
      goButton("Open my shoebox build guide", "shoebox", true) +
      "</div>"
    );
  if (state.format === "Poster")
    return '<p class="inset">You could draw two views of your meadow, or tell the events in comic panels. Which layout will help a reader see what changes?</p>';
  return (
    "<p>Try a two-scene poster, a comic-strip poster, or a shoebox scene. Which idea helps you show the biggest change in the story?</p>" +
    goButton("Look inside a shoebox diorama", "shoebox")
  );
}
