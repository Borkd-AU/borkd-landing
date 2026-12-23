for (const form of document.querySelectorAll("form.wait")) {
  const email = form.elements.email;
  const trap = form.elements.borkd_check;
  const button = form.querySelector("button");
  const message = form.querySelector(".msg");
  const label = button.textContent;
  trap.value = "";

  function update(text, success = false) {
    form.classList.toggle("bad", !success);
    form.classList.toggle("done", success);
    message.textContent = text;
    form.dispatchEvent(new Event("waitlist-change", { bubbles: true }));
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled) return;

    const value = email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || value.length > 254) {
      email.setAttribute("aria-invalid", "true");
      update("That email doesn’t look right. Check it and try again.");
      email.focus({ preventScroll: true });
      return;
    }

    email.removeAttribute("aria-invalid");
    email.disabled = button.disabled = true;
    button.textContent = "Joining…";
    form.classList.remove("bad");
    message.textContent = "";
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: value, borkd_check: trap.value }),
      });
      const body = await response.json().catch(() => null);
      if (response.ok && body?.ok) {
        update(body.alreadyOnList
          ? "You're already on the list — we'll be in touch when there's something worth opening."
          : "You’re on the list, and Banjo is thrilled. We’ll email you when you can download Borkd.", true);
      } else {
        update(body?.error || "Something went wrong. Try again in a moment.");
      }
    } catch {
      update("Couldn't reach the waitlist service. Check your connection and try again.");
    } finally {
      email.disabled = button.disabled = false;
      button.textContent = label;
      if (form.classList.contains("done")) {
        message.tabIndex = -1;
        message.focus({ preventScroll: true });
      } else {
        email.focus({ preventScroll: true });
      }
    }
  });
  button.disabled = false;
}
