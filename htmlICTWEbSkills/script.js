console.log("script.js is running");

document.addEventListener("DOMContentLoaded", () => {

    // Load Header
fetch("header.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("header").innerHTML = data;
    });

// Load Footer
fetch("footer.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("footer").innerHTML = data;
    });
    /* ============================
       USER RESET SYSTEM
    ============================ */

    const resetSection = document.getElementById("resetSection");
    const verifySection = document.getElementById("verifySection");

    const forgotBtn = document.getElementById("forgotPasswordBtn");
    if (forgotBtn) {
        forgotBtn.addEventListener("click", () => {
            resetSection.style.display = "block";
            verifySection.style.display = "none";
        });
    }

    const sendBtn = document.getElementById("sendResetBtn");
    if (sendBtn) {
        sendBtn.addEventListener("click", () => {
            let email = document.getElementById("resetEmail").value.trim();

            if (email === "") {
                document.getElementById("resetMessage").textContent = "Enter your email";
                return;
            }

            fetch("sendresetcode.php", {
                method: "POST",
                body: new URLSearchParams({ email })
            })
            .then(res => res.text())
            .then(response => {
                document.getElementById("resetMessage").textContent = response;

                if (response.toLowerCase().includes("sent")) {
                    resetSection.style.display = "none";
                    verifySection.style.display = "block";
                }
            });
        });
    }

    const submitBtn = document.getElementById("submitResetBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", () => {
            let code = document.getElementById("resetCode").value.trim();
            let newPass = document.getElementById("newPassword").value.trim();

            fetch("verify_reset.php", {
                method: "POST",
                body: new URLSearchParams({ code, newPass })
            })
            .then(res => res.text())
            .then(response => {
                document.getElementById("verifyMessage").textContent = response;

                if (response.trim() === "success") {
                    alert("Password updated successfully");
                    location.reload();
                }
            });
        });
    }


    /* ============================
       ADMIN RESET SYSTEM
    ============================ */

    const adminForgotBtn = document.getElementById("adminForgotPasswordBtn");
    const adminResetSection = document.getElementById("adminResetSection");
    const adminVerifySection = document.getElementById("adminVerifySection");

    if (adminForgotBtn) {
        adminForgotBtn.addEventListener("click", () => {
            adminResetSection.style.display = "block";
            adminVerifySection.style.display = "none";
        });
    }

    const adminSendBtn = document.getElementById("adminSendResetBtn");
    if (adminSendBtn) {
        adminSendBtn.addEventListener("click", () => {
            let email = document.getElementById("adminResetEmail").value.trim();

            if (email === "") {
                document.getElementById("adminResetMessage").textContent = "Enter your email";
                return;
            }

            fetch("sendresetcode.php", {
                method: "POST",
                body: new URLSearchParams({ email })
            })
            .then(res => res.text())
            .then(response => {
                document.getElementById("adminResetMessage").textContent = response;

                if (response.toLowerCase().includes("sent")) {
                    adminResetSection.style.display = "none";
                    adminVerifySection.style.display = "block";
                }
            });
        });
    }

    const adminSubmitBtn = document.getElementById("adminSubmitResetBtn");
    if (adminSubmitBtn) {
      /* ============================
   ADMIN LOGIN VALIDATION
============================ */

const adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {
    adminLoginForm.addEventListener("submit", function(e) {
        e.preventDefault(); // stop form submission

        const email = document.getElementById("adminLoginEmail").value.trim();
        const password = document.getElementById("adminLoginPassword").value.trim();

        // Create error box if not present
        let errorBox = document.getElementById("adminLoginError");
        if (!errorBox) {
            errorBox = document.createElement("div");
            errorBox.id = "adminLoginError";
            errorBox.style.color = "red";
            errorBox.style.fontWeight = "bold";
            errorBox.style.marginBottom = "10px";
            adminLoginForm.prepend(errorBox);
        }

        errorBox.innerHTML = "";

        // VALIDATION RULES
        if (email === "") {
            errorBox.innerHTML = "Admin email is required";
            return;
        }

        // Email format check
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            errorBox.innerHTML = "Invalid email format";
            return;
        }

        if (password === "") {
            errorBox.innerHTML = "Password is required";
            return;
        }

        if (password.length < 6) {
            errorBox.innerHTML = "Password must be at least 6 characters";
            return;
        }

        // If everything is valid
        window.location.href = "adminloginsuccess.html";
    });
}

    }


/* ============================
   BOOK SEARCH + HIGHLIGHT
============================ */

const searchInput = document.getElementById("searchInput");
const bookCards = document.querySelectorAll(".book-card");

// STOP if search bar does not exist (prevents script errors)
if (searchInput && bookCards.length > 0) {

    searchInput.addEventListener("keyup", () => {
        const keyword = searchInput.value.trim().toLowerCase();

        bookCards.forEach(card => {
            const titleEl = card.querySelector(".book-title");
            const infoEl = card.querySelector(".book-info");

            // Store original text once
            if (!titleEl.dataset.original) {
                titleEl.dataset.original = titleEl.innerHTML;
            }
            if (!infoEl.dataset.original) {
                infoEl.dataset.original = infoEl.innerHTML;
            }

            const originalTitle = titleEl.dataset.original;
            const originalInfo = infoEl.dataset.original;

            const titleLower = originalTitle.toLowerCase();
            const infoLower = originalInfo.toLowerCase();

            const isMatch =
                titleLower.includes(keyword) ||
                infoLower.includes(keyword);

            // Show/hide card
            card.parentElement.style.display = isMatch ? "block" : "none";

            // Reset text
            titleEl.innerHTML = originalTitle;
            infoEl.innerHTML = originalInfo;

            // Apply highlight
            if (keyword !== "" && isMatch) {
                const regex = new RegExp(`(${keyword})`, "gi");

                titleEl.innerHTML = originalTitle.replace(regex, `<span class="highlight">$1</span>`);
                infoEl.innerHTML = originalInfo.replace(regex, `<span class="highlight">$1</span>`);
            }
        });
    });

    const searchBtn = document.getElementById("searchBtn");
    if (searchBtn) {
        searchBtn.addEventListener("click", () => {
            searchInput.dispatchEvent(new Event("keyup"));
        });
    }
}


});
document.addEventListener("DOMContentLoaded", function () {
    const supportHelpBtn = document.getElementById("openHelpFromSupport");
    const headerHelpBtn = document.getElementById("helpToggle");

    if (supportHelpBtn && headerHelpBtn) {
        supportHelpBtn.addEventListener("click", function (e) {
            e.preventDefault();
            headerHelpBtn.click(); // Opens the header help menu
        });
    }
});

