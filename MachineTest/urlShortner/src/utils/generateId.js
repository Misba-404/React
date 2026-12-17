function generateId(urls) {
  let counter = Number(localStorage.getItem("counter") || 1000);

  if (!Number.isInteger(counter) || counter < 1000) {
    throw new Error("Invalid counter");
  }

  while (
    urls.some((url) => url.id === counter.toString(36)) ||
    counter.toString(36) === "login"
  ) {
    counter++;
  }

  if (counter >= 36 ** 5) {
    throw new Error("Maximum ID limit reached");
  }

  const id = counter.toString(36);

  localStorage.setItem("counter", counter + 1);

  return id;
}

export default generateId;
