(() => {
  "use strict";

  const byId = id => document.getElementById(id);
  const palette = [
    ["Holly berry", "#AD1010"], ["Pink", "#F4C5C5"], ["Gilded glow", "#D1A33C"],
    ["Pine grove", "#174D1A"], ["Light green", "#A0D6A3"]
  ];
  const templates = {
    Bauble: "M95 46V31H145V46C180 56 204 83 204 130A84 84 0 0 1 36 130C36 83 60 56 95 46Z",
    Star: "M120 25L147 87L215 93L164 138L180 207L120 171L60 207L76 138L25 93L93 87Z",
    House: "M24 106L120 29L216 106H194V209H46V106Z",
    Gingerbread: "M120 28C153 28 169 59 153 84L196 98Q220 112 207 133Q199 145 182 139L157 130L178 188Q183 210 165 218Q150 224 138 208L120 181L102 208Q90 224 75 218Q57 210 62 188L83 130L58 139Q41 145 33 133Q20 112 44 98L87 84C71 59 87 28 120 28Z",
    "Free draw": "",
    Fish: "M24 120C62 53 138 51 179 102L224 75L216 120L224 165L179 138C138 189 62 187 24 120Z",
    Garland: "M16 66Q120 151 224 66L224 105Q120 198 16 105Z"
  };
  const slots = [1, 2, 3, 4, 5, 5, 5, 6].flatMap((count, row) =>
    Array.from({ length: count }, (_, column) => ({
      x: 51 + (column - (count - 1) / 2) * 12,
      y: 20 + row * 10.3 + ((column % 2) * 2)
    }))
  );
  const scene = byId("treePage"), editor = byId("ornamentEditor");
  const canvas = byId("ornamentCanvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
  const tools = byId("treeTools"), template = byId("ornamentTemplate");
  const hang = byId("treeHang"), undo = byId("treeUndo");
  const wide = byId("treePencilWide"), fine = byId("treePencilFine");
  const eraser = byId("treeEraser"), editorStatus = byId("editorStatus");
  const treeStatus = byId("treeStatus"), guide = byId("ornamentGuide");
  const account = window.AdventAccount;
  const cacheKey = "ornament.";
  const gallery = byId("ornamentGallery"), galleryButton = byId("treeGalleryButton");
  const galleryList = byId("ornamentGalleryList"), galleryMessage = byId("ornamentGalleryMessage");
  let sharedState = "loading";
  const history = [];
  const brushCache = new Map();
  let pencilScale = 1;
  let classmates = [], loadingClassmates = false;
  let day, color = palette[0][1], erase = false, pointer, last, outline, dirty = false, busy = false;
  let nameTip = null;

  function showOrnamentName(anchor, name) {
    if (!name) return;
    if (!nameTip) {
      nameTip = document.createElement("div");
      nameTip.className = "ornament-name-tip";
      nameTip.setAttribute("role", "status");
      document.body.append(nameTip);
    }
    const rect = anchor.getBoundingClientRect();
    nameTip.textContent = name;
    nameTip.style.left = (rect.left + rect.width / 2) + "px";
    nameTip.style.top = Math.max(8, rect.top - 8) + "px";
    nameTip.classList.add("on");
    clearTimeout(nameTip._t);
    nameTip._t = setTimeout(() => nameTip.classList.remove("on"), 3000);
  }

  function read(dayNumber) {
    return account.read(cacheKey + dayNumber, null);
  }

  function updateControls() {
    hang.disabled = busy || !!pointer;
    undo.disabled = busy || !history.length;
    template.disabled = busy || dirty;
  }

  function enableOrnamentName(image, branch, name) {
    if (!name) return;
    image.dataset.ornamentName = name;
    image.classList.add("ornament-nameable");
    const show = () => showOrnamentName(image, name);
    image.addEventListener("pointerenter", event => {
      if (event.pointerType === "mouse") show();
    });
    if (branch.id === "treeBranches") {
      image.tabIndex = 0;
      image.addEventListener("focus", show);
      if (!image.classList.contains("tree-ornament-movable")) image.addEventListener("click", show);
    }
  }

  // Leave the tree footer clear without changing any saved position.
  const liftFromFooter = ({x, y}) => ({x, y: Math.min(87, 15 + (y - 15) * .9)});
  const sharedSlots = slots.map(liftFromFooter);

  function updateGallery() {
    const ornaments = [...byId("treeBranches").querySelectorAll(".tree-ornament")];
    galleryButton.textContent = sharedState === "ready"
      ? "All ornaments · " + ornaments.length : "All ornaments";
    if (!gallery.open) return;
    byId("ornamentGalleryTitle").textContent = sharedState === "ready"
      ? "All ornaments (" + ornaments.length + ")" : "All ornaments";
    galleryMessage.hidden = sharedState === "ready" && ornaments.length > 0;
    galleryMessage.textContent = sharedState === "error"
      ? "Shared ornaments couldn’t load. We’ll retry shortly."
      : sharedState === "loading" ? "Loading shared ornaments…" : "No ornaments have been hung yet.";
    galleryList.replaceChildren(...ornaments.map(original => {
      const item = document.createElement("li"), image = new Image(), caption = document.createElement("span");
      image.src = original.src;
      image.alt = "";
      image.loading = "lazy";
      caption.textContent = original.dataset.ornamentName || "Unnamed";
      item.append(image, caption);
      return item;
    }));
  }
  galleryButton.addEventListener("click", () => {
    gallery.showModal();
    updateGallery();
    if (sharedState !== "ready") void refreshClassmates();
  });

  function availableOrnamentPosition(preferred, occupied) {
    let best = preferred;
    let bestClearance = -1;
    const distance = (a, b) => Math.hypot((a.x - b.x) / 13, (a.y - b.y) / 9);
    const candidates = [preferred, ...sharedSlots.slice().sort((a, b) => distance(a, preferred) - distance(b, preferred))];
    for (const candidate of candidates) {
      const clearance = Math.min(...occupied.map(position => distance(position, candidate)));
      if (clearance >= 1) return candidate;
      if (clearance > bestClearance) {
        best = candidate;
        bestClearance = clearance;
      }
    }
    return best;
  }

  function renderClassmates() {
    for (const branch of [byId("treeBranches"), byId("homeBranches")]) {
      branch.querySelectorAll(".tree-classmate").forEach(item => item.remove());
      const occupied = [...branch.querySelectorAll("[data-ornament-day]")].map(image => ({
        x: parseFloat(image.style.left), y: parseFloat(image.style.top)
      }));
      for (const classmate of classmates) {
        const { png, number, seed, position, name } = classmate;
        const image = new Image();
        image.src = png;
        image.alt = (name ? name + "’s" : "Classmate’s") + " ornament";
        image.className = "tree-ornament tree-classmate";
        image.draggable = false;
        const slot = slots[(seed % slots.length + number - 1) % slots.length];
        const preferred = liftFromFooter(position && Number.isFinite(position.x) && Number.isFinite(position.y) ? position : (slot || slots[0]));
        const visiblePosition = availableOrnamentPosition(preferred, occupied);
        occupied.push(visiblePosition);
        place(image, visiblePosition);
        enableOrnamentName(image, branch, name);
        branch.append(image);
      }
    }
    updateGallery();
  }

  async function refreshClassmates() {
    if (loadingClassmates || document.hidden) return;
    loadingClassmates = true;
    try {
      classmates = await account.sharedOrnaments();
      sharedState = "ready";
      renderClassmates();
      byId("treeSharedStatus").textContent = "";
    } catch {
      sharedState = "error";
      updateGallery();
      byId("treeSharedStatus").textContent = "Classmates’ ornaments couldn’t load. We’ll retry shortly.";
    } finally {
      loadingClassmates = false;
    }
  }

  function displayTree() {
    for (const branch of [byId("treeBranches"), byId("homeBranches")]) {
      branch.querySelectorAll(".tree-ornament:not(.tree-classmate)").forEach(item => item.remove());
      for (let n = 1; n <= 31; n++) {
        const artwork = read(n);
        if (!artwork) continue;
        const image = new Image();
        image.src = artwork.png;
        image.alt = "Day " + n + " ornament";
        image.className = "tree-ornament";
        image.draggable = false;
        const position = account.read("position." + n, slots[n - 1]);
        place(image, position);
        image.dataset.ornamentDay = n;
        if (branch.id === "treeBranches") enableMove(image, branch, n, position);
        enableOrnamentName(image, branch, account.getName() || artwork.name);
        branch.append(image);
      }
    }
    renderClassmates();
  }

  function place(image, { x, y }) {
    image.style.left = x + "%";
    image.style.top = y + "%";
  }

  function enableMove(image, branch, number, position) {
    image.tabIndex = 0;
    image.classList.add("tree-ornament-movable");
    image.setAttribute("aria-describedby", "treeMoveHint");
    let drag;

    function move(x, y) {
      y = Math.max(12, Math.min(94, y));
      const span = 7 + y * .43;
      position = { x: Math.max(51 - span, Math.min(51 + span, x)), y };
      place(image, position);
      const home = byId("homeBranches").querySelector('[data-ornament-day="' + number + '"]');
      if (home) place(home, position);
    }

    function savePosition() {
      account.save("position." + number, position);
      renderClassmates();
    }

    image.addEventListener("pointerdown", event => {
      if (drag || event.button !== 0) return;
      const bounds = branch.getBoundingClientRect();
      drag = {
        id: event.pointerId, bounds, position,
        x: event.clientX, y: event.clientY, moved: false
      };
      image.focus({ preventScroll: true });
      image.setPointerCapture(drag.id);
    });
    image.addEventListener("pointermove", event => {
      if (event.pointerId !== drag?.id) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (!drag.moved && Math.hypot(dx, dy) < 3) return;
      drag.moved = true;
      move(drag.position.x + 100 * dx / drag.bounds.width,
        drag.position.y + 100 * dy / drag.bounds.height);
    });
    image.addEventListener("pointerup", event => {
      if (event.pointerId !== drag?.id) return;
      if (drag.moved) savePosition();
      else showOrnamentName(image, image.dataset.ornamentName);
      drag = null;
    });
    for (const type of ["pointercancel", "lostpointercapture"]) {
      image.addEventListener(type, event => {
        if (event.pointerId !== drag?.id) return;
        move(drag.position.x, drag.position.y);
        drag = null;
      });
    }
    image.addEventListener("keydown", event => {
      const offsets = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, -2], ArrowDown: [0, 2] };
      if (!Object.hasOwn(offsets, event.key)) return;
      event.preventDefault();
      const [dx, dy] = offsets[event.key];
      move(position.x + dx, position.y + dy);
      savePosition();
    });
  }

  function setTemplate() {
    const path = templates[template.value];
    outline = path ? new Path2D(path) : null;
    guide.setAttribute("d", path);
  }

  function openEditor() {
    if (!day || editor.open) return;
    const artwork = read(day);
    history.length = 0;
    dirty = false;
    busy = !!artwork;
    template.value = artwork?.template || "Bauble";
    setTemplate();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    editorStatus.textContent = "";
    updateControls();
    editor.showModal();
    if (!artwork) return;
    const image = new Image();
    image.onload = () => {
      ctx.drawImage(image, 0, 0);
      busy = false;
      dirty = true;
      updateControls();
    };
    image.onerror = () => {
      busy = false;
      editorStatus.textContent = "The saved ornament could not load.";
      updateControls();
    };
    image.src = artwork.png;
  }

  function brush(shade) {
    if (brushCache.has(shade)) return brushCache.get(shade);
    const stamp = document.createElement("canvas");
    stamp.width = stamp.height = 34;
    const ink = stamp.getContext("2d");
    ink.fillStyle = shade;
    for (let y = 0; y < 34; y++) {
      for (let x = 0; x < 34; x++) {
        const edge = Math.hypot(x - 16.5, y - 16.5) / 17;
        if (edge > 1 || Math.random() < .33) continue;
        ink.globalAlpha = (1 - edge) ** .65 * (.1 + Math.random() * .48);
        ink.fillRect(x, y, 1, 1);
      }
    }
    brushCache.set(shade, stamp);
    return stamp;
  }

  function point(event) {
    const bounds = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - bounds.left) * 240 / bounds.width,
      y: (event.clientY - bounds.top) * 240 / bounds.height,
      pressure: event.pointerType === "pen" ? event.pressure || .45 : .55
    };
  }

  function paint(from, to) {
    const steps = Math.max(1, Math.ceil(Math.hypot(to.x - from.x, to.y - from.y) / (2.5 * pencilScale)));
    ctx.save();
    if (outline) ctx.clip(outline);
    for (let step = 1; step <= steps; step++) {
      const t = step / steps;
      const x = from.x + (to.x - from.x) * t;
      const y = from.y + (to.y - from.y) * t;
      const width = (5 + to.pressure * 12) * pencilScale;
      if (erase) {
        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.drawImage(brush(color), x - width / 2, y - width / 2, width, width);
      }
    }
    ctx.restore();
  }

  for (const name of Object.keys(templates)) template.add(new Option(name, name));
  for (const [name, shade] of palette) {
    const swatch = document.createElement("button");
    swatch.type = "button";
    swatch.className = "editor-swatch";
    swatch.style.backgroundColor = shade;
    swatch.setAttribute("aria-label", name);
    swatch.setAttribute("aria-pressed", shade === color);
    swatch.addEventListener("click", () => {
      color = shade;
      erase = false;
      eraser.setAttribute("aria-pressed", "false");
      byId("ornamentPalette").querySelectorAll("button").forEach(button =>
        button.setAttribute("aria-pressed", button === swatch));
    });
    byId("ornamentPalette").append(swatch);
  }
  for (const [button, scale] of [[wide, 1], [fine, .55]]) {
    button.addEventListener("click", () => {
      pencilScale = scale;
      erase = false;
      eraser.setAttribute("aria-pressed", "false");
      wide.setAttribute("aria-pressed", button === wide);
      fine.setAttribute("aria-pressed", button === fine);
    });
  }
  template.addEventListener("change", setTemplate);
  eraser.addEventListener("click", () => {
    erase = !erase;
    eraser.setAttribute("aria-pressed", erase);
  });
  canvas.addEventListener("pointerdown", event => {
    if (busy || pointer !== undefined || event.button !== 0) return;
    history.push({ image: ctx.getImageData(0, 0, canvas.width, canvas.height), dirty });
    if (history.length > 14) history.shift();
    canvas.setPointerCapture(event.pointerId);
    pointer = event.pointerId;
    last = point(event);
    paint(last, last);
    dirty = true;
    updateControls();
  });
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== pointer) return;
    const next = point(event);
    paint(last, next);
    last = next;
  });
  for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) {
    canvas.addEventListener(event, () => { pointer = undefined; updateControls(); });
  }
  undo.addEventListener("click", () => {
    const previous = history.pop();
    if (!previous) return;
    ctx.putImageData(previous.image, 0, 0);
    dirty = previous.dirty;
    updateControls();
  });
  byId("treeCancel").addEventListener("click", () => editor.close());
  tools.addEventListener("click", openEditor);
  hang.addEventListener("click", async () => {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    if (!pixels.some((value, index) => index % 4 === 3 && value > 0)) {
      editorStatus.textContent = "Draw a little something first.";
      return;
    }
    busy = true;
    updateControls();
    editorStatus.textContent = "Saving your ornament…";
    let saved = false;
    try {
      saved = await account.saveNow(cacheKey + day, {
        template: template.value,
        png: canvas.toDataURL("image/png"),
        name: account.getName()
      });
    } finally {
      busy = false;
      updateControls();
    }
    if (!saved) {
      editorStatus.textContent = "Your ornament hasn’t reached the shared tree yet. Keep this tab open and tap Hang it up again when you’re back online.";
      return;
    }
    displayTree();
    editor.close();
    byId("treeMoveHint").hidden = false;
    treeStatus.textContent = "Day " + day + " ornament saved.";
  });
  byId("treeBack").addEventListener("click", () => { if (gallery.open) gallery.close(); scene.hidden = true; });
  displayTree();
  window.AdventTree = {
    refresh() {
      displayTree();
      void refreshClassmates();
      setInterval(refreshClassmates, 30000);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) void refreshClassmates();
      });
    },
    frame(page) {
      page.classList.add("framed");
    },
    open(dayNumber, draw = false) {
      day = dayNumber;
      scene.hidden = false;
      tools.disabled = !day;
      byId("treeMoveHint").hidden = !Array.from({ length: 31 }, (_, i) => read(i + 1)).some(Boolean);
      treeStatus.textContent = "";
      displayTree();
      void refreshClassmates();
      if (draw) openEditor();
      else byId("treeBack").focus();
    }
  };
})();
