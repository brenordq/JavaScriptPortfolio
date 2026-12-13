/*
 * Author: Breanna Gonzalez
 * Date: 12.13.2026
 * Purpose: Handles the welcome modal, skills list loop, custom project objects
 *          stored in sessionStorage and rendered dynamically via JSON, persistent
 *          dark mode, DOM manipulation, and timed form confirmation.
 */

// 1. WELCOME MODAL
const welcomeModal = document.getElementById("welcomeModal");
const closeWelcomeModal = document.getElementById("closeWelcomeModal");

closeWelcomeModal.addEventListener("click", function () {
    welcomeModal.style.display = "none";
});

// Move keyboard focus to the Close button when the modal is displayed.
closeWelcomeModal.focus();


// 2. SKILLS LIST LOOP
const skills = ["HTML", "CSS", "JavaScript", "Git", "GitHub"];
const skillsList = document.getElementById("skillsList");

for (let i = 0; i < skills.length; i++) {
    const skillItem = document.createElement("li");
    skillItem.textContent = skills[i];
    skillsList.appendChild(skillItem);
}


// 3. CUSTOM PROJECT OBJECTS, SESSION STORAGE & DYNAMIC DOM RENDERING

// Define three custom project objects with Title, Summary, Icon/Image URL, and Repo Link.
const figmaProject = {
    title: "High-Fidelity Interface Design",
    summary: "This project focuses on improving user interactivity and accessibility within an existing functional mobile application. It demonstrates high-fidelity interface designs and user experience improvements.",
    imageUrl: "HighFidel.png",
    repoLink: "https://www.figma.com/make/EGCA47MD2GUyA5hEE3GQZC/File--4--%E2%80%9CInterface-Design-I---High-Fidelity-Interface-Designs%E2%80%9D?t=XhfwjGdCs11yKxLx-20&fullscreen=1"
};

const phpProject = {
    title: "PHP Application - SDC310 Final",
    summary: "This PHP application connects to a local host, receives user input, and stores information for future access and updates. It demonstrates application development and data management.",
    imageUrl: "PHPsnip.png",
    repoLink: "https://github.com/brenordq/sdc310_final.git"
};

const csharpProject = {
    title: "Object-Oriented C# Performance Assessment",
    summary: "This assessment demonstrates object-oriented programming concepts within a main application class. It includes constructors, properties, and class methods while managing and updating employee records.",
    imageUrl: "Csnip.png",
    repoLink: "https://github.com/brenordq/SDC220_1.8PA.git"
};

// Store the project objects in an array.
const defaultProjects = [figmaProject, phpProject, csharpProject];

// Check sessionStorage on page load: store if missing, or retrieve and parse if present.
function loadProjectsFromSession() {
    const storageKey = "breannaPortfolioProjects";
    const storedData = sessionStorage.getItem(storageKey);

    if (!storedData) {
        sessionStorage.setItem(storageKey, JSON.stringify(defaultProjects));
        return defaultProjects;
    } else {
        return JSON.parse(storedData);
    }
}

// Select the project section and dynamically create DOM elements for each project.
const projectsSection = document.getElementById("projects");
const dynamicProjectsContainer = document.getElementById("dynamicProjectsContainer") || projectsSection;
const portfolioProjects = loadProjectsFromSession();

for (let i = 0; i < portfolioProjects.length; i++) {
    const currentProject = portfolioProjects[i];

    // Create the project card wrapper matching your existing .project CSS class
    const projectCard = document.createElement("div");
    projectCard.className = "project";

    // Create and append the project icon/image
    const projectImg = document.createElement("img");
    projectImg.src = currentProject.imageUrl;
    projectImg.alt = currentProject.title + " icon";
    projectImg.className = "project-icon";
    projectCard.appendChild(projectImg);

    // Create and append the project title
    const projectTitle = document.createElement("h3");
    projectTitle.textContent = currentProject.title;
    projectCard.appendChild(projectTitle);

    // Create and append the brief summary
    const projectSummary = document.createElement("p");
    projectSummary.textContent = currentProject.summary;
    projectCard.appendChild(projectSummary);

    // Create and append the repository link
    const projectLink = document.createElement("a");
    projectLink.href = currentProject.repoLink;
    projectLink.textContent = "View Project Repository";
    projectLink.target = "_blank";
    projectLink.rel = "noopener noreferrer";
    projectCard.appendChild(projectLink);

    // Append the completed card into the projects container
    dynamicProjectsContainer.appendChild(projectCard);
}


// 4. FEATURED CONTENT VISIBILITY BASED ON RENDERED PROJECT COUNT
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


// 5. PERSISTENT DARK MODE
const darkModeToggle = document.getElementById("darkModeToggle");
const savedDarkMode = localStorage.getItem("darkMode");

if (savedDarkMode === "enabled") {
    document.body.classList.add("dark-mode");
    darkModeToggle.checked = true;
} else {
    document.body.classList.remove("dark-mode");
    darkModeToggle.checked = false;
}

darkModeToggle.addEventListener("change", function () {
    if (darkModeToggle.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("darkMode", "enabled");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("darkMode", "disabled");
    }
});


// 6. DYNAMICALLY CREATE & APPEND NOTIFICATION BANNER & HIGHLIGHT PARAGRAPH

// Add a notification message to the top of the page after a 1.5-second delay.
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

// Create a new paragraph introducing a recent project and append it to #projects.
const recentProjectIntro = document.createElement("p");
recentProjectIntro.innerHTML = "<strong>Recent Project Highlight:</strong> Interactive Target Heart Rate Calculator built with JavaScript input validation and dynamic DOM updates.";
recentProjectIntro.style.padding = "10px 15px";
recentProjectIntro.style.borderLeft = "4px solid #1e3a8a";
recentProjectIntro.style.backgroundColor = "rgba(30, 58, 138, 0.08)";
recentProjectIntro.style.marginTop = "15px";

projectsSection.appendChild(recentProjectIntro);


// 7. REFERENCE AND MODIFY EXISTING ELEMENTS WITH SELECTORS

const mainHeading = document.querySelector("header h1");
mainHeading.textContent = "Breanna Gonzalez — Web Development Portfolio";
mainHeading.style.borderBottom = "2px solid #1e3a8a";
mainHeading.style.paddingBottom = "6px";

const aboutHeading = document.querySelector("#about h2");
aboutHeading.textContent = "About Me";
aboutHeading.style.fontSize = "1.75rem";


// 8. TIMED CONFIRMATION FOR FORM SUBMISSIONS
const contactForm = document.getElementById("contactForm");
const submitButton = document.querySelector("#contactForm button[type='submit']");
const formConfirmation = document.getElementById("formConfirmation");

submitButton.addEventListener("click", function (event) {
    event.preventDefault();

    const contactName = document.getElementById("name").value.trim();

    if (contactName === "") {
        alert("Please enter your name before submitting the form.");
        return;
    }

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
    submitButton.disabled = true;

    setTimeout(function () {
        const confirmation = "Thank you, " + contactName + ", your message has been sent!";

        statusMessage.textContent = confirmation;
        statusMessage.style.backgroundColor = "#d4edda";
        statusMessage.style.color = "#155724";
        statusMessage.style.border = "1px solid #c3e6cb";

        contactForm.reset();
        submitButton.disabled = false;
    }, 2500);
});
