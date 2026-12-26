// Set this up with your own Google Form before accepting live applications.
// Google Forms has no supported public browser API for arbitrary submissions.
// This config supports either the Form response endpoint (test carefully) or
// a Google Apps Script Web App endpoint that you control.
window.A2_GOOGLE_FORM = {
  mode: "demo", // "demo" or "apps-script"
  endpoint: "", // Apps Script Web App URL ending in /exec.
  // For an Apps Script integration, the script should accept JSON POST and
  // append the payload to your Google Sheet / Google Form workflow.
  // Never put private API keys or credentials in this public file.
  directFormActionUrl: "", // Optional: https://docs.google.com/forms/d/e/.../formResponse
  entries: {
    teamName: "",
    leaderName: "",
    contact: "",
    whatsapp: "",
    entryFee: "",
    timeSlot: "",
    players: [
      { uid: "", ign: "", realName: "", role: "" },
      { uid: "", ign: "", realName: "", role: "" },
      { uid: "", ign: "", realName: "", role: "" },
      { uid: "", ign: "", realName: "", role: "" }
    ]
  }
};