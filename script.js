
// Get users from Local Storage
let users = JSON.parse(
    localStorage.getItem("instagramUsers")
) || [];


// SIGNUP
let signupForm = document.getElementById("signupForm");

if (signupForm) {

    signupForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let fullname = document.getElementById("fullname").value.trim();
        let username = document.getElementById("username").value.trim();
        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;

        let message = document.getElementById("message");

        let existingUser = users.find(user =>
            user.username.toLowerCase() === username.toLowerCase() ||
            user.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
            message.innerText = "Username or Email already exists!";
            message.style.color = "red";
            return;
        }

        let user = {
            fullname,
            username,
            email,
            password
        };

        users.push(user);

        localStorage.setItem(
            "instagramUsers",
            JSON.stringify(users)
        );

        message.innerText = "Registration Successful!";
        message.style.color = "green";

        signupForm.reset();

    });

}


// LOGIN
let loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(e) {

        e.preventDefault();

        let loginUser = document.getElementById("loginUser").value.trim();
        let loginPassword = document.getElementById("loginPassword").value;

        let message = document.getElementById("loginMessage");

        let user = users.find(u => {

            return (
                (
                    u.username.toLowerCase() === loginUser.toLowerCase() ||
                    u.email.toLowerCase() === loginUser.toLowerCase()
                ) &&
                u.password === loginPassword
            );

        });

        if (user) {

            localStorage.setItem(
                "loggedInUser",
                JSON.stringify({
                    username: user.username,
                    fullname: user.fullname
                })
            );

            window.location.href = "home.html";

        } else {

            message.innerText = "Invalid Username or Password!";
            message.style.color = "red";

        }

    });

}
