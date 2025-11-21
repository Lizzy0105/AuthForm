const backendUrl = "http://localhost:5000/api";

document.addEventListener("DOMContentLoaded", () => {

    const createAcctForm = document.getElementById("signupform");

    const fullName = document.getElementById("fullname");
    const address = document.getElementById("address");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const password = document.getElementById("password");

    createAcctForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Basic validation
        if (
            fullName.value.trim() === "" ||
            address.value.trim() === "" ||
            email.value.trim() === "" ||
            phone.value.trim() === "" ||
            password.value.trim() === ""
        ) {
            alert("Please fill out all fields");
            return;
        }

        const userdata = {
            fullName: fullName.value,
            address: address.value,
            email: email.value,
            phone: phone.value,
            password: password.value,
        };

        try {
            const res = await fetch("http://localhost:5000/api/create-account", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(userdata),
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.message || "Sign up failed");
                return;
            }

            alert("Account created successfully");
            window.location.href = "login.html";

        } catch (error) {
            console.error(error);
            alert("Error connecting to backend");
        }
    });

});


// login
const loginForm = document.querySelector("#div2");

    const email = document.getElementById("email");
    const password = document.getElementById("password");

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (email.value === "" || password.value === "") {
            alert("please fill out all fields");
            return;
        }

        const userdata = {
            email: email.value,
            password: password.value,
        };

        try {
            const res = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userdata)
            });

            const result = await res.json();

            if (!res.ok) {
                alert(result.message || "login failed");
                return;
            }

            alert("login successfully");
            window.location.href = "index.html";
        } catch (error) {
            console.error(error);
            alert("error connecting to the backend");
        }
    });





 

    