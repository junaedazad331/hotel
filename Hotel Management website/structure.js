function searchCity() {
    let city = document.getElementById("city").value.toLowerCase().trim();

    if (city === "dhaka") {
        window.location.href = "dhaka.html";
    }
    else if (city === "chittagong") {
        window.location.href = "chittagong.html";
    }
    else if (city === "cox bazar") {
        window.location.href = "cox.html";
    }
    else {
        alert("City not found!");
    }
}