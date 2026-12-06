// Get the registration form
const form = document.getElementById("registerForm");

// Get the error message area
const errorMessage = document.getElementById("errorMessage");

// Check that the form exists
if (form) {

    form.addEventListener("submit", function(event) {

        // Stop the form temporarily
        // so JavaScript can validate everything first.
        event.preventDefault();


        // Get values from the form
        const fullName =
            document.getElementById("fullName").value.trim();

        const lastName =
            document.getElementById("lastName").value.trim();

        const email =
            document.getElementById("email").value.trim();

        const password =
            document.getElementById("password").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const productKey =
            document.getElementById("productKey").value.trim();


        // Clear previous error message
        errorMessage.textContent = "";


        // -----------------------------
        // CHECK EMPTY FIELDS
        // -----------------------------

        if (
            fullName === "" ||
            lastName === "" ||
            email === "" ||
            password === "" ||
            confirmPassword === "" ||
            productKey === ""
        ) {

            errorMessage.textContent =
                "Please fill in all fields.";

            return;
        }


        // -----------------------------
        // CHECK FULL NAME
        // -----------------------------

        if (!/^[A-Za-z ]+$/.test(fullName)) {

            errorMessage.textContent =
                "Full names can only contain letters.";

            return;
        }


        // -----------------------------
        // CHECK LAST NAME
        // -----------------------------

        if (!/^[A-Za-z ]+$/.test(lastName)) {

            errorMessage.textContent =
                "Last name can only contain letters.";

            return;
        }


        // -----------------------------
        // CHECK EMAIL
        // -----------------------------

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            errorMessage.textContent =
                "Please enter a valid email address.";

            return;
        }


        // -----------------------------
        // CHECK PASSWORD LENGTH
        // -----------------------------

        if (password.length < 8) {

            errorMessage.textContent =
                "Password must be at least 8 characters.";

            return;
        }


        // -----------------------------
        // CHECK PASSWORD MATCH
        // -----------------------------

        if (password !== confirmPassword) {

            errorMessage.textContent =
                "Passwords do not match.";

            return;
        }


        // -----------------------------
        // CHECK PRODUCT KEY
        // -----------------------------

        if (productKey.length < 5) {

            errorMessage.textContent =
                "Please enter a valid product key.";

            return;
        }


        // -----------------------------
        // EVERYTHING IS VALID
        // -----------------------------

        // Allow the form to be submitted
        // to Flask.
        //
        // Flask will receive:
        //
        // full_name
        // last_name
        // email
        // password
        // product_key

        form.submit();

    });

}
