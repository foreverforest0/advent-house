const apiOrigin = location.origin === "https://foreverforest0.github.io" ? "https://advent-house-students.curlylapel2.chatgpt.site" : "";
const form = document.getElementById("teacherForm");
const button = form.querySelector("button");
const status = document.getElementById("teacherStatus");
form.addEventListener("submit", async event => {
  event.preventDefault();
  button.disabled = true;
  status.textContent = "Создаю код…";
  try {
    const reply = await fetch(apiOrigin + "/api/teacher/codes", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: document.getElementById("teacherCode").value })
    });
    const result = await reply.json();
    if (!reply.ok) throw new Error(reply.status === 401 ? "Проверь код преподавателя." : "Не удалось создать код. Попробуй ещё раз.");
    const row = document.createElement("li");
    const code = document.createElement("code");
    code.textContent = result.code;
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Копировать";
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(result.code);
        status.textContent = "Код скопирован.";
      } catch { status.textContent = "Выдели код и скопируй его вручную."; }
    });
    row.append(code, copy);
    document.getElementById("issuedCodes").prepend(row);
    status.textContent = "Скопируй код перед закрытием страницы.";
  } catch (error) {
    status.textContent = error.message;
  } finally { button.disabled = false; }
});
