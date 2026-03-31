window.onload = function () {
    // Page load hote hi session check karein
    checkLogin();

    // --- Signup Modal (Using Fetch for Alerts) ---
    const signupForm = document.getElementById("signup-form");
    if (signupForm) {
        signupForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Default redirect rokein
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            fetch('/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(() => {
                alert("Signup successful! Ab aap login kar sakte hain.");
                location.reload(); // Page reload karke login status check karein
            });
        });
    }

    // --- Login Modal (Using Fetch for Alerts) ---
    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Redirect rokein taaki alert dikh sake
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);

            fetch('/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            }).then(res => {
                if (res.ok) {
                    alert("Login successful!");
                    window.location.href = "/dashboard"; // Asali redirect
                } else {
                    alert("Ghalat email ya password!");
                }
            });
        });
    }

    // Logout handling
    document.addEventListener('click', function(event) {
        if (event.target && event.target.id === 'logout-link') {
            window.location.href = "/logout";
        }
    });
};

function checkLogin() {
    fetch('/get_user_info')
        .then(res => res.json())
        .then(user => {
            if (user && user.full_name) {
                updateHeaderForLoggedInUser(user.full_name);
            }
        })
        .catch(() => console.log("Guest User Mode"));
}

function updateHeaderForLoggedInUser(userName) {
    const navbarNav = document.querySelector("#my-navbar .navbar-nav");
    if (navbarNav) {
        // Yahan Dashboard aur Logout dono options add ho rahe hain
        navbarNav.innerHTML = `
            <li class="nav-item">
                <span class="nav-link">Hi, ${userName}</span>
            </li>
            <div class="nav-vl"></div>
            <li class="nav-item">
                <a class="nav-link" href="dashboard.html">
                    <i class="fas fa-columns"></i> Dashboard
                </a>
            </li>
            <div class="nav-vl"></div>
            <li class="nav-item">
                <a class="nav-link" href="#" id="logout-link">
                    <i class="fas fa-sign-out-alt"></i> Logout
                </a>
            </li>
        `;
    }
}