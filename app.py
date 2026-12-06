
from flask import Flask, render_template, jsonify, request
import threading
import time
import uuid

app = Flask(__name__)

camera_command = {
    "open_camera": False,
    "timestamp": 0,
    "command_id": None
}

last_ack = {
    "command_id": None,
    "status": None,
    "message": None
}

lock = threading.Lock()


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/camera")
def camera():
    return render_template("camera.html")


@app.post("/api/start")
def start():
    with lock:
        command_id = str(uuid.uuid4())

        camera_command["open_camera"] = True
        camera_command["timestamp"] = time.time()
        camera_command["command_id"] = command_id

        last_ack["command_id"] = command_id
        last_ack["status"] = "pending"
        last_ack["message"] = "Waiting for camera phone."

    return jsonify({
        "success": True,
        "command_id": command_id,
        "message": "Camera command sent."
    })


@app.get("/api/command")
def command():
    with lock:
        return jsonify(camera_command)


@app.post("/api/ack")
def acknowledge():
    data = request.get_json(silent=True) or {}

    command_id = data.get("command_id")
    status = data.get("status")
    message = data.get("message", "")

    if status not in ["success", "error"]:
        return jsonify({
            "success": False,
            "message": "Invalid acknowledgement status."
        }), 400

    with lock:
        if command_id != camera_command["command_id"]:
            return jsonify({
                "success": False,
                "message": "Command ID does not match."
            }), 400

        camera_command["open_camera"] = False

        last_ack["command_id"] = command_id
        last_ack["status"] = status
        last_ack["message"] = message

    return jsonify({
        "success": True,
        "message": "Acknowledgement received."
    })


@app.get("/api/status")
def status():
    command_id = request.args.get("command_id")

    with lock:
        if command_id != last_ack["command_id"]:
            return jsonify({
                "status": "unknown",
                "message": "Command not found."
            })

        return jsonify({
            "status": last_ack["status"],
            "message": last_ack["message"]
        })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
