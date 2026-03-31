// This script handles all functionality for the admin panel.
// It uses localStorage to simulate a backend database for properties and admin sessions.

window.addEventListener("load", function () {
    // --- ADMIN LOGIN LOGIC ---
    const adminLoginForm = document.getElementById("admin-login-form");
    if (adminLoginForm) {
        adminLoginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            const email = this.elements["email"].value;
            const password = this.elements["password"].value;

            // Hardcoded admin credentials for simulation
            if (email === "admin@pglife.com" && password === "admin123") {
                alert("Admin login successful!");
                // Simulate a session by storing an admin token in localStorage
                localStorage.setItem("admin_logged_in", "true");
                window.location.href = "admin_dashboard.html";
            } else {
                alert("Invalid admin credentials.");
            }
        });
    }

    // --- ADMIN DASHBOARD LOGIC ---
    const propertyListContainer = document.getElementById("property-list-container");
    if (propertyListContainer) {
        // Page Protection: Check if admin is logged in
        if (localStorage.getItem("admin_logged_in") !== "true") {
            alert("You must be logged in as an admin to view this page.");
            window.location.href = "admin_login.html";
            return;
        }

        // Load and display all properties
        loadProperties();
    }

    // --- ADD NEW PROPERTY FORM ---
    const addPropertyForm = document.getElementById("add-property-form");
    if (addPropertyForm) {
        addPropertyForm.addEventListener("submit", function (event) {
            event.preventDefault();

            // Get all properties from our simulated database (properties.js + localStorage)
            let properties = getPropertiesFromStorage();

            // Create a new property object from the form data
            const newProperty = {
                id: properties.length + 1, // Simple ID generation
                name: document.getElementById("name").value,
                address: document.getElementById("address").value,
                rent: parseInt(document.getElementById("rent").value),
                gender: document.getElementById("gender").value,
                image: document.getElementById("image").value,
            };

            // Add the new property to the array
            properties.push(newProperty);
            // Save the updated array back to localStorage
            localStorage.setItem("all_properties", JSON.stringify(properties));

            alert("Property added successfully!");
            this.reset(); // Clear the form
            loadProperties(); // Reload the list to show the new property
        });
    }

    // --- ADMIN LOGOUT ---
    const adminLogoutBtn = document.getElementById("admin-logout");
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", function (event) {
            event.preventDefault();
            localStorage.removeItem("admin_logged_in");
            alert("You have been logged out.");
            window.location.href = "admin_login.html";
        });
    }
});

// --- HELPER FUNCTIONS ---

// Function to get all properties from both the initial file and localStorage
function getPropertiesFromStorage() {
    // Check if there are properties saved in localStorage
    const storedProperties = localStorage.getItem("all_properties");
    if (storedProperties) {
        return JSON.parse(storedProperties);
    } else {
        // If not, use the initial array from properties.js and save it
        localStorage.setItem("all_properties", JSON.stringify(allProperties));
        return allProperties;
    }
}

// Function to display properties in the admin dashboard
function loadProperties() {
    const propertyListContainer = document.getElementById("property-list-container");
    propertyListContainer.innerHTML = ""; // Clear the list first
    const properties = getPropertiesFromStorage();

    properties.forEach(property => {
        const propertyItem = document.createElement("div");
        propertyItem.className = "property-item";
        propertyItem.innerHTML = `
            <img src="${property.image}" alt="${property.name}">
            <div class="property-item-details">
                <div class="property-item-name">${property.name}</div>
                <div class="property-item-rent">Rs ${property.rent}/- per month</div>
            </div>
            <button class="delete-property-btn" data-id="${property.id}">Delete</button>
        `;
        propertyListContainer.appendChild(propertyItem);
    });

    // Add event listeners to the new delete buttons
    addDeleteEventListeners();
}

// Function to add event listeners for the delete buttons
function addDeleteEventListeners() {
    const deleteButtons = document.querySelectorAll(".delete-property-btn");
    deleteButtons.forEach(button => {
        button.addEventListener("click", function () {
            const propertyId = parseInt(this.getAttribute("data-id"));
            if (confirm("Are you sure you want to delete this property?")) {
                deleteProperty(propertyId);
            }
        });
    });
}

// Function to delete a property
function deleteProperty(id) {
    let properties = getPropertiesFromStorage();
    // Filter out the property with the matching ID
    properties = properties.filter(p => p.id !== id);
    // Save the updated array back to localStorage
    localStorage.setItem("all_properties", JSON.stringify(properties));
    alert("Property deleted successfully!");
    loadProperties(); // Reload the list
}
