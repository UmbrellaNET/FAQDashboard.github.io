// Finds out whether the signed-in person is an administrator or an agent, and shows the
// administrator-only menu items (anything marked data-admin-only) only to administrators.
// Needs js/api.js loaded first. The real protection is in the FAQ service, which checks the role on every request.
(function () {
  const style = document.createElement("style");
  style.textContent = "body:not(.is-admin) [data-admin-only]{display:none !important}";
  document.head.appendChild(style);
})();

let currentRole = null;

async function initRole() {
  try {
    const me = await api("/api/me");
    currentRole = me.role;
  } catch (e) {
    currentRole = null;
  }
  document.body.classList.toggle("is-admin", currentRole === "admin");
  return currentRole;
}
