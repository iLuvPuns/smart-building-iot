/**
 * Interactive Agent Chat Panel
 * Sends messages to POST /api/agent so you can later connect an LLM or IoT agent.
 */

(function () {
  const form = document.getElementById("chatForm");
  const input = document.getElementById("chatInput");
  const messagesEl = document.getElementById("chatMessages");

  if (!form || !input || !messagesEl) return;

  const BOT_SVG = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2a1 1 0 0 1 1 1v1.2A6.5 6.5 0 0 1 18.5 10.5v4.5a3 3 0 0 1-3 3h-7a3 3 0 0 1-3-3v-4.5A6.5 6.5 0 0 1 11 4.2V3a1 1 0 0 1 1-1Zm-2.75 9a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Zm5.5 0a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5Z"/>
    </svg>`;

  function appendMessage(role, text, time) {
    const row = document.createElement("div");
    row.className = `chat-row chat-row--${role}`;

    if (role === "bot") {
      const avatar = document.createElement("div");
      avatar.className = "bot-avatar";
      avatar.innerHTML = BOT_SVG;
      row.appendChild(avatar);
    }

    const wrap = document.createElement("div");
    wrap.className = "chat-bubble-wrap";

    const bubble = document.createElement("div");
    bubble.className = `chat-bubble chat-bubble--${role}`;
    bubble.textContent = text;

    const timestamp = document.createElement("span");
    timestamp.className = "chat-time";
    timestamp.textContent = time;

    wrap.appendChild(bubble);
    wrap.appendChild(timestamp);
    row.appendChild(wrap);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    appendMessage("user", text, now);
    input.value = "";

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();
      appendMessage("bot", data.reply, data.time || now);
    } catch (err) {
      appendMessage("bot", "Unable to reach the agent service right now.", now);
    }
  });
})();
