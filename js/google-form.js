window.A2GoogleForm = {
  async submit(payload) {
    const config = window.A2_GOOGLE_FORM || {};
    if (config.mode === "demo") {
      return { mode: "demo", submitted: false, message: "Demo only — no Google Form submission was made." };
    }
    if (config.mode === "apps-script" && config.endpoint) {
      // Apps Script Web Apps can require deployment configuration and CORS handling.
      // Use no-cors only if the script is known to accept POST: its opaque response
      // cannot prove the server stored the record. This implementation uses a normal
      // fetch so a readable success response can be validated.
      const response = await fetch(config.endpoint, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("The registration endpoint returned an error.");
      const result = await response.json().catch(() => null);
      if (!result || result.success !== true) throw new Error("The endpoint did not confirm that the application was saved.");
      return { mode: "live", submitted: true, message: "Application accepted by the configured endpoint." };
    }
    throw new Error("Google Forms integration is not configured. This application has not been submitted.");
  }
};