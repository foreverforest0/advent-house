(() => {
  const onPages = location.origin === "https://foreverforest0.github.io";
  const apiOrigin = onPages ? "https://adventcalendar-pdh4vfh2kq-uc.a.run.app" : "";
  const tokenKey = "advent.house.studentSession";
  let token = "";
  try { if (onPages) token = localStorage.getItem(tokenKey) || ""; } catch {}
  const remember = value => {
    token = value;
    try {
      if (value) localStorage.setItem(tokenKey, value);
      else localStorage.removeItem(tokenKey);
    } catch {}
  };
  let id, state = {}, pending = {}, flight = null, timer, failed = false;
  const cacheKey = () => "advent.pending." + id;
  const status = message => {
    for (const node of document.querySelectorAll("[data-save-status]")) node.textContent = message;
  };
  const persist = () => {
    try {
      if (Object.keys(pending).length) localStorage.setItem(cacheKey(), JSON.stringify(pending));
      else localStorage.removeItem(cacheKey());
    } catch {}
  };
  async function request(path, method = "GET", body, keepalive = false) {
    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (onPages && token) headers.Authorization = "Bearer " + token;
    const reply = await fetch(apiOrigin + path, {
      method, keepalive, cache: "no-store", headers,
      credentials: onPages ? "omit" : "same-origin",
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
    const result = await reply.json();
    if (!reply.ok) {
      const error = new Error(result.error);
      error.status = reply.status;
      throw error;
    }
    return result;
  }
  async function flush(keepalive = false) {
    if (!id) return false;
    if (flight) return flight;
    clearTimeout(timer);
    const batch = Object.entries(pending);
    if (!batch.length) return true;
    status("Saving…");
    flight = (async () => {
      try {
        for (const [key, value] of batch) {
          if (keepalive && JSON.stringify(value).length > 55000) return false;
          await request("/api/progress", "PUT", { id, key, value }, keepalive);
          if (pending[key] === value) delete pending[key];
          persist();
        }
        failed = false;
        status(Object.keys(pending).length ? "Saving…" : "Saved");
        return true;
      } catch (error) {
        failed = true;
        status(error.status === 401 || error.status === 409 ? "Sign in again to sync your changes." : "Sync paused. Retrying…");
        return false;
      } finally {
        flight = null;
        if (Object.keys(pending).length && !keepalive) timer = setTimeout(flush, failed ? 5000 : 0);
      }
    })();
    return flight;
  }

  function read(key, fallback) { return state[key] ?? fallback; }

  function save(key, value) {
    state[key] = value;
    pending[key] = value;
    persist();
    status("Saving…");
    clearTimeout(timer);
    timer = setTimeout(flush, 180);
  }

  async function saveNow(key, value) {
    save(key, value);
    while (Object.hasOwn(pending, key)) {
      if (!await flush()) return false;
    }
    return true;
  }

  async function restore() {
    const profile = await request("/api/progress");
    id = profile.id;
    try { pending = JSON.parse(localStorage.getItem(cacheKey())) || {}; }
    catch { pending = {}; }
    state = { ...profile.progress, ...pending };
    if (Object.keys(pending).length) void flush();
    return state;
  }

  function attach() {
    const gate = document.getElementById("accountGate");
    const form = document.getElementById("accountForm");
    const input = document.getElementById("accountCode");
    const nameInput = document.getElementById("accountName");
    const message = document.getElementById("accountMessage");
    const submit = form.querySelector("button");
    const shell = document.getElementById("calendarShell");
    const logout = document.getElementById("accountLogout");
    const namePrompt = document.getElementById("namePrompt");
    const namePromptForm = document.getElementById("namePromptForm");
    const namePromptInput = document.getElementById("namePromptInput");

    namePrompt.addEventListener("cancel", event => event.preventDefault());

    function open(resolve, progress) {
      input.value = "";
      nameInput.value = "";
      gate.hidden = true;
      shell.inert = false;
      resolve(progress);
    }

    function askName() {
      return new Promise(resolve => {
        namePromptInput.value = "";
        namePrompt.showModal();
        namePromptInput.focus();
        namePromptForm.onsubmit = async event => {
          event.preventDefault();
          const name = namePromptInput.value.trim();
          if (!name) { namePromptInput.focus(); return; }
          await saveNow("profile.name", name);
          namePrompt.close();
          resolve();
        };
      });
    }

    logout.addEventListener("click", async () => {
      logout.disabled = true;
      try {
        await flush();
        if (onPages) remember("");
        else await request("/api/logout", "POST");
        location.reload();
      } catch {
        logout.disabled = false;
        status("Could not sign out. Try again.");
      }
    });

    return new Promise(resolve => {
      form.addEventListener("submit", async event => {
        event.preventDefault();
        const name = nameInput.value.trim();
        if (!name) {
          message.textContent = "Please enter your name.";
          nameInput.focus();
          return;
        }
        submit.disabled = true;
        message.textContent = "Opening your calendar…";
        try {
          const result = await request("/api/login", "POST", { code: input.value });
          if (onPages) remember(result.token);
          const progress = await restore();
          await saveNow("profile.name", name);
          open(resolve, progress);
        } catch (error) {
          message.textContent = error.message || "Could not sign in. Try again.";
          input.focus();
        } finally {
          submit.disabled = false;
        }
      });

      restore().then(async progress => {
        if (!read("profile.name", "")) {
          await askName();
        }
        open(resolve, progress);
      }).catch(error => {
        if (error.status !== 401) message.textContent = "Could not load your calendar. Try your code again.";
        submit.disabled = false;
        input.focus();
      });
    });
  }

  window.addEventListener("online", () => void flush());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") void flush(true);
    else void flush();
  });
  async function sharedOrnaments() {
    const ornaments = [];
    let cursor;
    do {
      const query = cursor ? "?cursor=" + encodeURIComponent(cursor) : "";
      const page = await request("/api/tree" + query);
      ornaments.push(...page.ornaments);
      cursor = page.cursor;
    } while (cursor);
    return ornaments;
  }
  window.AdventAccount = {
    attach, read, save, saveNow, sharedOrnaments,
    getName: () => read("profile.name", "")
  };
})();
