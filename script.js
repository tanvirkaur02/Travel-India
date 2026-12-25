let headings = document.querySelectorAll(".about h2");

for (let i = 0; i < headings.length; i++) {

    headings[i].onclick = function() {

        let content = this.nextElementSibling;

        if (content.style.display == "none") {
            content.style.display = "block";
        } else {
            content.style.display = "none";
        }
    };
}

function checkBooking() {

    let name = document.querySelector("input[name='name']").value;
    let email = document.querySelector("input[name='email']").value;
    let phone = document.querySelector("input[name='phone']").value;
    let date = document.querySelector("input[name='date']").value;
    let people = document.querySelector("input[name='people']").value;

    if (name == "" || email == "" || phone == "" || date == "" || people == "") {
        alert("Please fill all required details");
        return false;
    }
    else {
        alert("Booking details submitted successfully!");
        return false;
    }
}

function addReview() {

    let name = document.getElementById("reviewName").value;
    let rating = document.getElementById("reviewRating").value;
    let review = document.getElementById("reviewText").value;

    let newReview = document.createElement("div");

    let heading = document.createElement("h3");
    heading.innerHTML = rating;

    let user = document.createElement("p");
    let bold = document.createElement("b");
    bold.textContent = name;
    user.appendChild(bold);

    let message = document.createElement("p");
    message.textContent = review;
newReview.appendChild(document.createElement("hr"));
    newReview.appendChild(heading);
    newReview.appendChild(user);
    newReview.appendChild(message);
    newReview.appendChild(document.createElement("hr"));

    document.getElementById("reviews").appendChild(newReview);

    alert("Thank you for your review!");

    return false;
}

function sendMessage() {

    let name = document.getElementById("contactName").value;
    let message = document.getElementById("contactMessage").value;

    if (name == "" || message == "") {

        document.getElementById("confirmation").innerHTML =
            "Please fill all required details.";

    }
    else {

        document.getElementById("confirmation").innerHTML =
            "Thank you " + name + "! Your message has been received.";

    }

    return false;
}
