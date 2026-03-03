const ppro = require("premierepro");

function setStatus(message, type) {
  const status = document.getElementById("status");
  status.textContent = message;
  status.classList.remove("ok", "error");

  if (type) {
    status.classList.add(type);
  }
}

async function getActiveSequenceName() {
  const project = await ppro.Project.getActiveProject();

  if (!project) {
    return "No active project.";
  }

  const sequence = await project.getActiveSequence();

  if (!sequence) {
    return "No active sequence.";
  }

  return sequence.name || "Unnamed sequence";
}

async function testConnection() {
  setStatus("Calling Premiere Pro UXP API...");

  try {
    const sequenceName = await getActiveSequenceName();
    setStatus(`UXP bridge OK. Active sequence: ${sequenceName}`, "ok");
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    setStatus(`Host call failed: ${message}`, "error");
  }
}

window.addEventListener("load", () => {
  const testButton = document.getElementById("test-connection");
  testButton.addEventListener("click", testConnection);
  setStatus("Panel loaded. Click the button to test UXP host bridge.");
});
