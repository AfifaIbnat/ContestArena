
// Sign In button (Home page)
var signin = document.getElementById("signin-btn");

if (signin) {
    signin.addEventListener("click", () => {
        window.location.href = "SignIn.html";
        console.log("Sign In clicked");
    });
}


// Sign Up button (Home page)
var signup = document.getElementById("signup-btn");

if (signup) {
    signup.addEventListener("click", () => {
        window.location.href = "SignUp.html";
        console.log("Sign Up clicked");
    });
}


// Authentication button (Sign In page)
var authbtn = document.getElementById("auth-btn");

if (authbtn) {
    authbtn.addEventListener("click", () => {
        console.log("Auth button clicked!");

        window.location.href = "../Student/StudentDashboard.html";
    });
}
