const form = document.getElementById("emailForm");
const result = document.getElementById("result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const tone = document.getElementById("tone").value;
  const purpose = document.getElementById("purpose").value;
  const details = document.getElementById("details").value.trim();

  result.textContent = "Generating email...";

  try {
    const response = await fetch("/api/generate-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ tone, purpose, details }),
    });

    const data = await response.json();

    if (!response.ok) {
      result.textContent = `Error: ${data.error || "Unknown error"}`;
      return;
    }

    result.textContent = data.email;
  } catch (error) {
    result.textContent = `Request failed: ${error.message}`;
  }
});
