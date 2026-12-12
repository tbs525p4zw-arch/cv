

function showDetails(id, button) {
    var details = document.getElementById(id);

    if (details.style.display == "block") {
        details.style.display = "none";
        button.value = "View Details";
    } else {
        details.style.display = "block";
        button.value = "Hide Details";
    }
}
function validateForm() {
    var name = document.getElementById("name").value;
    var message = document.getElementById("message").value;

    if (name == "") {
        alert("Please enter your name.");
        return false;
    }

    if (message == "") {
        alert("Please enter your message.");
        return false;
    }

    return true;
}