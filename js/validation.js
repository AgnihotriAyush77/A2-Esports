window.A2Validation = {
  phone(value) {
    // Accept Indian 10-digit mobile numbers with optional +91 / 91 prefix,
    // spaces, or hyphens.
    let digits = String(value ?? "").replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("91")) digits = digits.slice(2);
    return /^[6-9]\d{9}$/.test(digits);
  },
  uid(value) { return /^\d{5,20}$/.test(String(value).trim()); },
  clean(value) { return String(value ?? "").trim(); },
  escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }
};