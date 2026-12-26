window.A2Validation = {
  phone(value) { return /^[6-9]\\d{9}$/.test(String(value).trim()); },
  uid(value) { return /^\\d{5,20}$/.test(String(value).trim()); },
  clean(value) { return String(value ?? "").trim(); },
  escape(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }
};