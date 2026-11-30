/*
 * Author: Breanna Gonzalez
 * Date: 11.29.2026
 * Purpose: Handles welcome prompt, skills list loop, project display logic,
 *          dark mode toggle, DOM manipulation, and timed form confirmation.
 */

// Ask the visitor for their name and personalize the welcome message.
const userName = prompt("Please enter your name:");
const welcome = document.getElementById("welcomeMessage");

if (userName !== null && userName.trim() !== "") {
    welcome.textContent = "Welcome to my project page, " + userName.trim() + "!";
} else {
    welcome.textContent = "Welcome to my project page!";
}

// Store at least five skills in an array and use a for loop to list them.
const skills = ["HTML", "CSS", "JavaScript", "Git", "GitHub"];
const skillsList = document.getElementById("skillsList");

for (let i = 0; i < skills.length; i++) {
    const skillItem = document.createElement("li");
    skillItem.textContent = skills[i];
    skillsList.appendChild(skillItem);
}

// Count the projects and choose which Featured Content divs to display.
const projectCount = document.querySelectorAll("#projects .project").length;
const universityResources = document.getElementById("universityResources");
const personalProjects = document.getElementById("personalProjects");

if (projectCount < 3) {
    universityResources.style.display = "block";
    personalProjects.style.display = "block";
} else {
    personalProjects.style.display = "block";
    universityResources.style.display = "none";
}

// Toggle the dark-mode class when the checkbox changes.
const darkModeToggle = document.getElementById("darkModeToggle");

darkModeToggle.addEventListener("change", function () {
    if (darkModeToggle.checked) {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
});

// 1. DYNAMICALLY CREATE & APPEND ELEMENTS (createElement & appendChild)

// Add a notification message to the top of the page after a 1.5-second delay
setTimeout(function () {
    const notificationBanner = document.createElement("div");
    notificationBanner.textContent = "Notice: Portfolio updated with dynamic JavaScript DOM features!";
    notificationBanner.style.backgroundColor = "#1e3a8a";
    notificationBanner.style.color = "#ffffff";
    notificationBanner.style.padding = "10px 15px";
    notificationBanner.style.textAlign = "center";
    notificationBanner.style.fontWeight = "bold";
    notificationBanner.style.borderRadius = "4px";
    notificationBanner.style.marginBottom = "12px";

    const header = document.querySelector("header");
    header.insertBefore(notificationBanner, header.firstChild);
}, 1500);

// Create a new paragraph introducing a recent project and append it to #projects
const projectsSection = document.getElementById("projects");
const recentProjectIntro = document.createElement("p");
recentProjectIntro.innerHTML = "<strong>Recent Project Highlight:</strong> Interactive Target Heart Rate Calculator built with JavaScript input validation and dynamic DOM updates.";
recentProjectIntro.style.padding = "10px 15px";
recentProjectIntro.style.borderLeft = "4px solid #1e3a8a";
recentProjectIntro.style.backgroundColor = "rgba(30, 58, 138, 0.08)";
recentProjectIntro.style.marginTop = "15px";

projectsSection.appendChild(recentProjectIntro);

// 2. REFERENCE AND MODIFY EXISTING ELEMENTS WITH SELECTORS

// Select the main heading using querySelector() and update its text & border style
const mainHeading = document.querySelector("header h1");
mainHeading.textContent = "Breanna Gonzalez — Web Development Portfolio";
mainHeading.style.borderBottom = "2px solid #1e3a8a";
mainHeading.style.paddingBottom = "6px";

// Select the About section heading using querySelector() and update text & font size
const aboutHeading = document.querySelector("#about h2");
aboutHeading.textContent = "About Me";
aboutHeading.style.fontSize = "1.75rem";

// 3. TIMED CONFIRMATION FOR FORM SUBMISSIONS (with existing validation)

const contactForm = document.getElementById("contactForm");
const submitButton = document.querySelector("#contactForm button[type='submit']");
const formConfirmation = document.getElementById("formConfirmation");

submitButton.addEventListener("click", function (event) {
    // Prevent default form submission / page refresh
    event.preventDefault();

    // Keep your existing name validation check
    const contactName = document.getElementById("name").value.trim();

    if (contactName === "") {
        alert("Please enter your name before submitting the form.");
        return;
    }

    // Dynamically create and display a "Sending message..." element
    formConfirmation.innerHTML = "";
    const statusMessage = document.createElement("span");
    statusMessage.textContent = "Sending message...";
    statusMessage.style.display = "inline-block";
    statusMessage.style.padding = "8px 12px";
    statusMessage.style.backgroundColor = "#fff3cd";
    statusMessage.style.color = "#856404";
    statusMessage.style.border = "1px solid #ffeeba";
    statusMessage.style.borderRadius = "4px";
    statusMessage.style.fontWeight = "bold";
    formConfirmation.appendChild(statusMessage);

    // Temporarily disable the submit button while sending
    submitButton.disabled = true;

    // Delay the confirmation message by 2.5 seconds using setTimeout()
    setTimeout(function () {
        const confirmation = "Thank you, " + contactName + ", your message has been sent!";
        statusMessage.textContent = confirmation;
        statusMessage.style.backgroundColor = "#d4edda";
        statusMessage.style.color = "#155724";
        statusMessage.style.border = "1px solid #c3e6cb";

        // Clear the form fields and re-enable the button
        contactForm.reset();
        submitButton.disabled = false;
    }, 2500);
}
);
