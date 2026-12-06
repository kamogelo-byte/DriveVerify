# DriveVerify Two-Phone Camera Prototype

This is a simple website prototype for DriveVerify.

## What it does

- Phone 1 opens the DriveVerify start screen.
- Phone 2 opens the DriveVerify camera screen.
- Pressing START CAR on Phone 1 sends a command.
- Phone 2 receives the command and opens/activates its camera.
- Both phones can work on the same Wi-Fi network.

## Setup

1. Install Python.
2. Open PowerShell/Command Prompt in this folder.
3. Install Flask:

   pip install -r requirements.txt

4. Start the server:

   python app.py

5. On the PC, find its local IP address with:

   ipconfig

   Look for the IPv4 Address, for example:
   192.168.1.10

6. On Phone 1, open:

   http://192.168.1.10:5000/

7. On Phone 2, open:

   http://192.168.1.10:5000/camera

8. On Phone 2, press Enable Camera and allow camera permission.

9. On Phone 1, press START CAR.

## Important

For a real deployment over the internet, this prototype should be changed from simple polling to a proper realtime system such as WebSockets/Firebase/Supabase, plus HTTPS for reliable browser camera permissions.
