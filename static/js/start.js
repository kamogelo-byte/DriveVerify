const button = document.getElementById("startButton");
const statusText = document.getElementById("statusText");
const statusDot = document.getElementById("statusDot");

button.addEventListener("click", async () => {
    button.disabled = true;
    statusText.textContent = "Sending camera command...";

    try {
        const response = await fetch("/api/start", { method: "POST" });
        const data = await response.json();

        if (data.success) {
            statusText.textContent = "Camera phone has been told to open.";
            statusDot.style.background = "#22c55e";
            button.innerHTML = "✓ CAMERA COMMAND SENT";

            setTimeout(() => {
                button.disabled = false;
                button.innerHTML = "🚗 START CAR";
            }, 3000);
        }
    } catch (error) {
        statusText.textContent = "Could not contact the server.";
        button.disabled = false;
    }
});
