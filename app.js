const modeButtons = document.querySelectorAll(".mode");
const uploadArea = document.getElementById("uploadArea");
const imageUpload = document.getElementById("imageUpload");
const prompt = document.getElementById("prompt");
const generateBtn = document.getElementById("generateBtn");
const message = document.getElementById("message");

let selectedMode = "text";

// Switch generation modes
modeButtons.forEach(button => {
  button.addEventListener("click", () => {

    modeButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");

    selectedMode = button.dataset.mode;

    uploadArea.hidden = selectedMode !== "image";

    message.textContent =
      selectedMode === "image"
        ? "Upload a reference image and describe its animation."
        : "Describe the video you want to create.";
  });
});

// Generate button
generateBtn.addEventListener("click", () => {

  const description = prompt.value.trim();

  if (!description) {
    message.textContent = "Please describe your video first.";
    return;
  }

  if (selectedMode === "image" && !imageUpload.files.length) {
    message.textContent = "Please upload a reference image.";
    return;
  }

  message.textContent =
    "Your generation interface is ready. Cloud AI connection is the next step.";

  generateBtn.textContent = "Generation service not connected";
});

// Initial setup
uploadArea.hidden = true;
