const button = document.querySelector("#details");
const summary = document.querySelector("#summary");

button.addEventListener("click", async () => {
  try {
    const response = await fetch("/api/project");
    if (!response.ok) {
      summary.textContent = "Details unavailable.";
      return;
    }

    const project = await response.json();
    summary.textContent = project.summary;
  } catch {
    summary.textContent = "Details unavailable.";
  }
});
