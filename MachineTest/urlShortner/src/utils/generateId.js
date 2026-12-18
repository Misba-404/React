function generateId(urls) {
  let counter = Number(localStorage.getItem("counter") || 1000);

  if (!Number.isInteger(counter) || counter < 1000) {
    throw new Error("Invalid counter");
  }

  let id = counter.toString(36);

  while (urls.some((url) => url.id === id) || id === "login") {
    counter++;
    id = counter.toString(36);
  }

  if (id.length > 5) {
    throw new Error("Maximum ID limit reached");
  }

  localStorage.setItem("counter", counter + 1);

  return id;
}

export default generateId;
