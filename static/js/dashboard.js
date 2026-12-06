/* ================= NAVIGATION ================= */

const navItems =
document.querySelectorAll(".nav-item[data-section]");

const sections =
document.querySelectorAll(".content-section");

navItems.forEach(function(item) {


item.addEventListener("click", function() {

    const sectionName =
        item.getAttribute("data-section");


    // Remove active class from all navigation items

    navItems.forEach(function(nav) {

        nav.classList.remove("active");

    });


    // Add active class to clicked item

    item.classList.add("active");


    // Hide all sections

    sections.forEach(function(section) {

        section.classList.remove("active-section");

    });


    // Show selected section

    const selectedSection =
        document.getElementById(sectionName);


    if (selectedSection) {

        selectedSection.classList.add("active-section");

    }

});


});

/* ================= USER INFORMATION ================= */

// Temporary user information.
// Later this will come from Flask/MySQL.

let userName = "User";

document.getElementById("dashboardUserName").textContent =
userName;

document.getElementById("headerUserName").textContent =
userName;

document.getElementById("profileFullName").value =
userName;

/* ================= PROFILE BUTTON ================= */

document.getElementById("profileButton")
.addEventListener("click", function() {


    // Open My Profile

    navItems.forEach(function(nav) {

        nav.classList.remove("active");

    });


    document.querySelector(
        '[data-section="profile"]'
    ).classList.add("active");


    sections.forEach(function(section) {

        section.classList.remove("active-section");

    });


    document.getElementById("profile")
        .classList.add("active-section");

});


/* ================= SAVE PROFILE ================= */

document.getElementById("saveProfile")
.addEventListener("click", function() {


    const name =
        document.getElementById("profileFullName")
            .value.trim();


    if (name === "") {

        alert("Please enter your full name.");

        return;

    }


    userName = name;


    document.getElementById("dashboardUserName")
        .textContent = userName;


    document.getElementById("headerUserName")
        .textContent = userName;


    const message =
        document.getElementById("profileSaveMessage");


    message.textContent =
        "Profile changes saved successfully.";


    setTimeout(function() {

        message.textContent = "";

    }, 3000);

});


/* ================= PROFILE PICTURE ================= */

const changePictureButton =
document.getElementById("changePictureButton");

const profilePictureInput =
document.getElementById("profilePictureInput");

const profilePicture =
document.getElementById("profilePicture");

changePictureButton.addEventListener(
"click",
function() {


    profilePictureInput.click();

}


);

profilePictureInput.addEventListener(
"change",
function() {


    const file =
        profilePictureInput.files[0];


    if (!file) {

        return;

    }


    const reader =
        new FileReader();


    reader.onload = function(event) {

        profilePicture.innerHTML =
            `<img src="${event.target.result}"
                  alt="Profile Picture">`;

    };


    reader.readAsDataURL(file);

}


);

/* ================= NOTIFICATIONS ================= */

const notificationButton =
document.getElementById("notificationButton");

const notificationCount =
document.getElementById("notificationCount");

notificationButton.addEventListener(
"click",
function() {


    const dashboard =
        document.getElementById("dashboard");


    dashboard.scrollIntoView({
        behavior: "smooth"
    });

}


);

/* Mark notifications as read */

document.getElementById("markNotifications")
.addEventListener("click", function() {


    notificationCount.textContent = "0";

    notificationCount.style.display = "none";

    document.getElementById("notificationList")
        .style.opacity = "0.5";

});


/* ================= SETTINGS ================= */

document.getElementById("changePasswordButton")
.addEventListener("click", function() {


    const newPassword =
        prompt("Enter your new password:");

    if (newPassword === null) {

        return;

    }


    if (newPassword.length < 8) {

        alert(
            "Password must be at least 8 characters."
        );

        return;

    }


    alert("Password changed successfully.");

});


document.getElementById("changeEmailButton")
.addEventListener("click", function() {


    const newEmail =
        prompt("Enter your new email address:");

    if (newEmail === null) {

        return;

    }


    if (!newEmail.includes("@")) {

        alert("Please enter a valid email address.");

        return;

    }


    document.getElementById("profileEmail")
        .value = newEmail;


    alert("Email address updated.");

});


document.getElementById("changePhoneButton")
.addEventListener("click", function() {


    const newPhone =
        prompt("Enter your new phone number:");

    if (newPhone === null) {

        return;

    }


    document.getElementById("profilePhone")
        .value = newPhone;


    alert("Phone number updated.");

});


/* Privacy */

document.getElementById("privacyButton")
.addEventListener("click", function() {


    alert(
        "Privacy settings will allow you to control how your information is used."
    );

});


/* Security */

document.getElementById("securityButton")
.addEventListener("click", function() {


    alert(
        "Security settings will contain account security options."
    );

});


/* Notification setting */

document.getElementById("notificationSetting")
.addEventListener("change", function() {


    if (this.checked) {

        alert("Notifications enabled.");

    } else {

        alert("Notifications disabled.");

    }

});


/* ================= HELP & SUPPORT ================= */

document.getElementById("faqButton")
.addEventListener("click", function() {


    alert(
        "Frequently Asked Questions will be available here."
    );

});


document.getElementById("supportButton")
.addEventListener("click", function() {


    alert(
        "Contact Support will be connected to the DriveVerify support system."
    );

});


document.getElementById("problemButton")
.addEventListener("click", function() {


    const problem =
        prompt("Please describe the problem you are experiencing:");

    if (problem !== null && problem.trim() !== "") {

        alert(
            "Your problem has been submitted."
        );

    }

});


document.getElementById("aboutButton")
.addEventListener("click", function() {


    alert(
        "DriveVerify is a driver and vehicle verification platform."
    );

});


/* ================= LOGOUT ================= */

function logout() {


const confirmLogout =
    confirm("Are you sure you want to logout?");


if (confirmLogout) {

    window.location.href = "login.html";

}


}

document.getElementById("logoutButton")
.addEventListener("click", logout);

document.getElementById("settingsLogoutButton")
.addEventListener("click", logout);
