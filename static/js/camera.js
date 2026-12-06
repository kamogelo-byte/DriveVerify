const video = document.getElementById("camera");
const cameraMessage = document.getElementById("cameraMessage");
const statusText = document.getElementById("statusText");
const statusDot = document.getElementById("statusDot");

let cameraStream = null;
let lastCommand = 0;


// ===============================
// OPEN PHONE CAMERA
// ===============================
async function enableCamera() {

    try {

        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: {
                facingMode: "user"
            },
            audio: false
        });

        video.srcObject = cameraStream;

        video.style.display = "block";
        cameraMessage.style.display = "none";

        statusText.textContent = "Camera is active";

        console.log("Camera opened successfully.");

    } catch (error) {

        console.error("Camera error:", error);

        statusText.textContent =
            "Camera permission was not granted.";

        alert(
            "Please allow DriveVerify to access your camera."
        );
    }
}


// ===============================
// CHECK FOR PC COMMAND
// ===============================
async function checkCommand() {

    try {

        const response = await fetch(
            "/api/command?t=" + Date.now()
        );

        const command = await response.json();


        if (
            command.open_camera &&
            command.timestamp > lastCommand
        ) {

            console.log("START CAR command received.");

            lastCommand = command.timestamp;


            // Open camera
            if (!cameraStream) {

                await enableCamera();

            }


            statusText.textContent =
                "🚗 START CAR received — camera opened.";


            // Tell Flask that the command was received
            await fetch("/api/ack", {
                method: "POST"
            });

        }

    } catch (error) {

        console.log(
            "Waiting for DriveVerify server..."
        );

    }
}


// Check the server every 500 milliseconds
setInterval(checkCommand, 500);