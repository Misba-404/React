export function getList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");

    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
}

export function saveList(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

export function getUser() {
  try {
    return localStorage.getItem("loggedInUser");
  } catch {
    return null;
  }
}

export function isValidUrl(value) {
  try {
    const url = new URL(value);

    return (
      (url.protocol === "http:" || url.protocol === "https:") &&
      url.origin !== window.location.origin
    );
  } catch {
    return false;
  }
}
