(function () {
  function getConfig() {
    const config = window.SUPABASE_CONFIG;
    if (!config?.url || !config?.anonKey) return null;
    if (config.url.includes("YOUR_PROJECT") || config.anonKey.includes("YOUR_SUPABASE")) return null;
    return config;
  }

  function setFormMessage(type, text) {
    const el = document.getElementById("waitlist-message");
    if (!el) return;

    el.hidden = false;
    el.textContent = text;
    el.className =
      type === "success"
        ? "mt-4 text-label-sm text-primary"
        : "mt-4 text-label-sm text-error";
  }

  function clearFormMessage() {
    const el = document.getElementById("waitlist-message");
    if (!el) return;
    el.hidden = true;
    el.textContent = "";
  }

  function setSubmitting(form, isSubmitting) {
    const button = form.querySelector('button[type="submit"]');
    if (!button) return;

    button.disabled = isSubmitting;
    button.textContent = isSubmitting ? "Submitting..." : "Get Early Access";
    button.classList.toggle("opacity-70", isSubmitting);
    button.classList.toggle("cursor-not-allowed", isSubmitting);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("waitlist-form");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      clearFormMessage();

      const config = getConfig();
      if (!config) {
        setFormMessage(
          "error",
          "Supabase is not configured. Copy js/config.example.js to js/config.js and add your credentials."
        );
        return;
      }

      const email = form.email.value.trim().toLowerCase();
      const tool = form.tool.value;

      if (!email || !tool) {
        setFormMessage("error", "Please enter your email and select a tool.");
        return;
      }

      setSubmitting(form, true);

      try {
        const supabase = window.supabase.createClient(config.url, config.anonKey);
        const { error } = await supabase.from("waitlist_signups").insert({ email, tool });

        if (error) {
          if (error.code === "23505") {
            setFormMessage("error", "This email is already on the waitlist.");
          } else {
            setFormMessage("error", "Something went wrong. Please try again.");
            console.error("Waitlist signup error:", error);
          }
          return;
        }

        setFormMessage("success", "You're on the list! We'll be in touch soon.");
        form.reset();
      } catch (err) {
        setFormMessage("error", "Could not connect to the server. Please try again.");
        console.error("Waitlist signup error:", err);
      } finally {
        setSubmitting(form, false);
      }
    });
  });
})();
