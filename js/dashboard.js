// Dashboard functionality using Backend APIs

window.addEventListener("load", function () {
    // 1. Backend se User ka saara data mangwana
    // Ismein profile aur interested properties dono mil jayenge
    fetch('/get_user_info')
        .then(response => {
            if (response.status === 401) {
                // Agar login nahi hai, toh wapas bhej do
                window.location.href = "index.html";
                return;
            }
            return response.json();
        })
        .then(user => {
            if (user) {
                loadUserProfile(user);
                loadInterestedProperties(user.interested_properties);
                addEventListeners();
            }
        })
        .catch(err => console.error("Dashboard load karne mein error:", err));
});

// User profile fields bharna
function loadUserProfile(user) {
    document.getElementById("profile-name").textContent = user.full_name;
    document.getElementById("profile-email").textContent = user.email;
    document.getElementById("profile-phone").textContent = user.phone || "Not Provided";
    document.getElementById("profile-college").textContent = user.college_name || "Not Provided";
}

// Interested Properties dikhana
function loadInterestedProperties(properties) {
    const container = document.getElementById("interested-properties-container");
    container.innerHTML = "<h1>My Interested Properties</h1>"; // Reset section

    if (!properties || properties.length === 0) {
        container.innerHTML += "<p>Aapne abhi tak koi property like nahi ki hai.</p>";
        return;
    }

    properties.forEach(prop => {
        const card = document.createElement("div");
        card.className = "property-card row";
        card.setAttribute("data-property-id", prop._id); // MongoDB ID use karein
        card.innerHTML = `
            <div class="image-container col-md-4">
                <img src="${prop.image}" />
            </div>
            <div class="content-container col-md-8">
                <div class="row no-gutters justify-content-between">
                    <div class="star-container" title="${prop.rating}">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
                    </div>
                    <div class="interested-container">
                        <i class="is-interested-image fas fa-heart" style="color: red; cursor: pointer;"></i>
                    </div>
                </div>
                <div class="detail-container">
                    <div class="property-name">${prop.name}</div>
                    <div class="property-address">${prop.address}</div>
                    <div class="property-gender">
                        <img src="img/${prop.gender}.png">
                    </div>
                </div>
                <div class="row no-gutters">
                    <div class="rent-container col-6">
                        <div class="rent">Rs ${prop.rent.toLocaleString()}/-</div>
                        <div class="rent-unit">per month</div>
                    </div>
                    <div class="button-container col-6">
                        <a href="property_detail.html?id=${prop._id}" class="btn btn-primary">View</a>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function addEventListeners() {
    // Heart click par property remove karna
    document.getElementById("interested-properties-container").onclick = function(event) {
        if (event.target.classList.contains("is-interested-image")) {
            const propertyId = event.target.closest(".property-card").getAttribute("data-property-id");
            removeInterestedProperty(propertyId);
        }
    };

    // Edit profile handlers
    document.querySelector(".edit-profile").onclick = openEditModal;
    document.getElementById("edit-profile-form").onsubmit = handleProfileUpdate;
}

// Backend se property remove karna
function removeInterestedProperty(propertyId) {
    fetch(`/api/toggle_interested/${propertyId}`, { method: 'POST' })
        .then(() => location.reload()); // Refresh karke list update karein
}

function openEditModal() {
    fetch('/get_user_info')
        .then(res => res.json())
        .then(user => {
            document.getElementById("edit-full-name").value = user.full_name;
            document.getElementById("edit-phone").value = user.phone || "";
            document.getElementById("edit-college-name").value = user.college_name || "";
        });
}

// Profile update ke liye backend API call
function handleProfileUpdate(event) {
    event.preventDefault();
    
    const updatedData = {
        full_name: document.getElementById("edit-full-name").value,
        phone: document.getElementById("edit-phone").value,
        college_name: document.getElementById("edit-college-name").value
    };

    fetch('/api/update_profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedData)
    })
    .then(res => {
        if (res.ok) {
            alert("Profile update ho gayi!");
            location.reload();
        }
    });
}