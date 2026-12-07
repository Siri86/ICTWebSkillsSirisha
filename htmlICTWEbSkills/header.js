document.getElementById("header").innerHTML = `
<nav class="navbar navbar-expand-lg custom-nav cw-100 px-3">
    <div class="navbar-logo-wrapper">
        <img src="images2/GelosLogoHeader.jpeg" alt="University Logo" width="200px">
    </div>

    <a class="navbar-brand" href="#"><p>ICT WebSkills-Library Website</p></a>

    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu">
        <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav ms-auto">
            <li class="nav-item"><a class="nav-link" href="home.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="signup.html">Sign Up</a></li>

            <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">
                    Account Sign In
                </a>
                <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="login.html">Member Log In</a></li>
                    <li><a class="dropdown-item" href="adminlogin.html">Admin Log In</a></li>
                </ul>
            </li>

            <li><a class="nav-link" href="#" id="helpToggle">Help</a></li>
        </ul>
    </div>
</nav>

<section class="scroll-container">
    <div class="scroll-content">
        <p style="background-color:#E3F2FD;">
            Our University would like to pay our respect and acknowledge Aboriginal and Torres Strait Islander Peoples  as the Traditional Custodians of the Land, Rivers and Sea. We acknowledge and pay our respect to the Elders, both past and present of all Nations.
        </p>
    </div>

    <div class="scroll-content" aria-hidden="true">
        <p style="background-color:#E3F2FD;">
            Our University would like to pay our respect and acknowledge Aboriginal and Torres Strait Islander Peoples  as the Traditional Custodians of the Land, Rivers and Sea. We acknowledge and pay our respect to the Elders, both past and present of all Nations.
        </p>
    </div>
</section>
`;
document.addEventListener("DOMContentLoaded", () => {

    document.getElementById("navSignup").onclick = () => {
        window.location.href = "signup.html";
    };

    document.getElementById("navMemberLogin").onclick = () => {
        window.location.href = "login.html";
    };

    document.getElementById("navAdminLogin").onclick = () => {
        window.location.href = "adminlogin.html";
    };

    document.getElementById("helpToggle").onclick = () => {
         window.location.href = "help.html";
    };

});
