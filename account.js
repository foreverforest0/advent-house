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
  function send(path, method = "GET", body, keepalive = false) {
    const headers = {};
    if (body !== undefined) headers["Content-Type"] = "application/json";
    if (onPages && token) headers.Authorization = "Bearer " + token;
    return fetch(apiOrigin + path, {
      method, keepalive, cache: "no-store", headers,
      credentials: onPages ? "omit" : "same-origin",
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
  }
  async function request(path, method, body, keepalive) {
    const reply = await send(path, method, body, keepalive);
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
        let blockedItem = false;
        for (const [key, value] of batch) {
          if (keepalive && JSON.stringify(value).length > 55000) continue;
          try {
            await request("/api/progress", "PUT", { id, key, value }, keepalive);
          } catch (error) {
            // Keep a rejected change on this device, but don't let it block
            // all newer changes. Authentication and network errors still stop the batch.
            if (![400, 413, 422].includes(error.status)) throw error;
            blockedItem = true;
            continue;
          }
          if (pending[key] === value) delete pending[key];
          persist();
        }
        failed = blockedItem;
        status(blockedItem ? "Some changes haven’t synced yet. Retrying…" :
          Object.keys(pending).length ? "Saving…" : "Saved");
        return !blockedItem;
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
      if (!await flush()) return !Object.hasOwn(pending, key);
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
    const submit = document.getElementById("openCalendar");
    const role = () => form.elements.role.value;
    const teacherFields = document.getElementById("teacherFields");
    const teacherCode = document.getElementById("teacherAccessCode");
    const issue = document.getElementById("issueStudentCode");
    const issued = document.getElementById("issuedStudentCode");
    const issuedValue = document.getElementById("studentCodeValue");
    const copy = document.getElementById("copyStudentCode");

    function updateRole() {
      const teacher = role() === "teacher";
      teacherFields.hidden = !teacher;
      input.required = !teacher;
      document.getElementById("accountCodeLabel").textContent = teacher
        ? "Teacher’s personal calendar code (leave blank to create one)" : "Your personal code";
      issued.hidden = true;
      message.textContent = "";
    }

    form.querySelectorAll('[name="role"]').forEach(button =>
      button.addEventListener("change", updateRole));
    if (new URLSearchParams(location.search).get("role") === "teacher") {
      form.querySelector('[value="teacher"]').checked = true;
    }
    updateRole();

    async function createCode() {
      if (!teacherCode.value.trim()) {
        teacherCode.focus();
        throw new Error("Enter your teacher code.");
      }
      return (await request("/api/teacher/codes", "POST", { code: teacherCode.value.trim() })).code;
    }

    issue.addEventListener("click", async () => {
      if (!nameInput.reportValidity() || !nameInput.value.trim()) { nameInput.focus(); return; }
      issue.disabled = true;
      issued.hidden = true;
      message.textContent = "";
      try {
        issuedValue.textContent = await createCode();
        issued.hidden = false;
      } catch (error) {
        message.textContent = error.message || "Could not create a student code.";
      } finally { issue.disabled = false; }
    });
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(issuedValue.textContent);
        message.textContent = "Copied.";
      } catch { message.textContent = "Select the code to copy it."; }
    });
    const shell = document.getElementById("calendarShell");
    const logout = document.getElementById("accountLogout");
    const namePrompt = document.getElementById("namePrompt");
    const namePromptForm = document.getElementById("namePromptForm");
    const namePromptInput = document.getElementById("namePromptInput");

    namePrompt.addEventListener("cancel", event => event.preventDefault());

    function open(resolve, progress) {
      input.value = "";
      teacherCode.value = "";
      issuedValue.textContent = "";
      issued.hidden = true;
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
          if (role() === "teacher" && !input.value.trim()) {
            input.value = await createCode();
            message.textContent = "Save your personal calendar code above. Then press Open my calendar again.";
            input.focus();
            input.select();
            return;
          }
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

      if (new URLSearchParams(location.search).get("role") === "teacher") {
        submit.disabled = false;
        nameInput.focus();
        return;
      }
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
  async function dayThreeVideo() {
    async function readPart(offset) {
      const response = await send("/api/day-three-video?offset=" + offset);
      const range = response.headers.get("Content-Range")?.match(/^bytes (\d+)-(\d+)\/(\d+)$/);
      if (response.status !== 206 || !range || Number(range[1]) !== offset) throw Error("Video unavailable.");
      return { blob: await response.blob(), end: Number(range[2]), size: Number(range[3]) };
    }
    const first = await readPart(0);
    const partSize = first.end + 1;
    const offsets = [];
    for (let offset = partSize; offset < first.size; offset += partSize) offsets.push(offset);
    const rest = await Promise.all(offsets.map(readPart));
    return new Blob([first.blob, ...rest.map(part => part.blob)], { type: "video/mp4" });
  }
  window.AdventAccount = {
    attach, read, save, saveNow, sharedOrnaments,
    dayThreeVideo,
    getName: () => read("profile.name", "")
  };
})();
