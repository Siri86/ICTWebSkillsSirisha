console.log("NEW help.js loaded");
document.addEventListener("DOMContentLoaded", function () {

    const headerHelpBtn = document.getElementById("helpToggle");
    const supportHelpBtn = document.getElementById("openHelpFromSupport");

    const helpMenu = document.getElementById("helpMenu");
    const faqOverlay = document.getElementById("faqOverlay");
    const closeFAQ = document.getElementById("closeFAQ");

    function openHelpMenu() {
        helpMenu.style.display = "block";
        faqOverlay.style.display = "block";
    }

    function closeHelpMenu() {
        helpMenu.style.display = "none";
        faqOverlay.style.display = "none";
    }

    if (headerHelpBtn) {
        headerHelpBtn.addEventListener("click", function (e) {
            e.preventDefault();
            openHelpMenu();
        });
    }

    if (supportHelpBtn) {
        supportHelpBtn.addEventListener("click", function (e) {
            e.preventDefault();
            openHelpMenu();
        });
    }

    if (closeFAQ) {
        closeFAQ.addEventListener("click", closeHelpMenu);
    }

    if (faqOverlay) {
        faqOverlay.addEventListener("click", closeHelpMenu);
    }

    const questions = document.querySelectorAll(".question");

    questions.forEach(q => {
        q.addEventListener("click", () => {
            const answer = q.nextElementSibling;
            answer.classList.toggle("open");
            q.classList.toggle("active");
        });
    });

});
