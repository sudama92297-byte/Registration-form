
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const father = document.getElementById("father").value.trim();
    const mother = document.getElementById("mother").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const college = document.getElementById("college").value.trim();
    const course = document.getElementById("course").value;
    const semester = document.getElementById("semester").value;
    const roll = document.getElementById("roll").value.trim();
    const address = document.getElementById("address").value.trim();

    // Mobile number validation
    if (!/^[6-9]\d{9}$/.test(mobile)) {
        alert("Please enter a valid 10 digit mobile number.");
        return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Date validation
    if (dob > new Date().toISOString().split("T")[0]) {
        alert("Date of birth cannot be in the future.");
        return;
    }

    const photo = document.getElementById("photo").files[0];

    if (photo && !photo.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    if (photo && photo.size > 2 * 1024 * 1024) {
        alert("Photo size must be below 2 MB.");
        return;
    }

    // Show student profile
    const profile = document.getElementById("profile");
    const result = document.getElementById("result");

    const details = [
        ["Student Name", name],
        ["Father's Name", father],
        ["Mother's Name", mother],
        ["Date of Birth", dob],
        ["Gender", gender],
        ["Mobile", mobile],
        ["Email", email],
        ["College", college],
        ["Course", course],
        ["Semester", semester],
        ["Roll Number", roll || "Not provided"],
        ["Address", address]
    ];

    profile.replaceChildren();

    details.forEach(function(item) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");

        strong.textContent = item[0] + ": ";
        p.append(strong, document.createTextNode(item[1]));
        profile.appendChild(p);
    });

    // Display selected photo
    if (photo) {
        const img = document.createElement("img");
        const reader = new FileReader();

        reader.onload = function() {
            img.src = reader.result;
        };

        reader.readAsDataURL(photo);
        profile.prepend(img);
    }

    result.hidden = false;

    result.scrollIntoView({
        behavior: "smooth"
    });

    alert("Student Registration Successful!");

});
