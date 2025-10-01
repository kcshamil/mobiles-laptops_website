const login = () => {
    const userInputName = username.value
    const userInputPasswd = password.value

    if (userInputName && userInputPasswd) {
        // store username to local storage
        localStorage.setItem("user", userInputName);
        // redirect to dashboard
        window.location = "dashboard.html";
    } else {
        alert("Please input valid data");
    }
}

