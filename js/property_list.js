// Global variable to store the properties for the current city
let currentCityProperties = [];

window.addEventListener("load", function () {
    const url = new URL(window.location.href);
    const cityName = url.searchParams.get("city");

    if (!cityName) {
        document.body.innerHTML = "<h1>City not specified!</h1>";
        return;
    }

    // Update the breadcrumb and title
    document.querySelector(".breadcrumb-item.active").textContent = cityName;
    document.title = `Best PG's in ${cityName} | PG Life`;

    // 1. BACKEND SE DATA MANGWANA (FETCH API)
    fetch(`/api/properties?city=${cityName}`)
        .then(response => response.json())
        .then(properties => {
            currentCityProperties = properties;
            renderProperties(currentCityProperties);
            addEventListeners();
        })
        .catch(err => {
            console.error("Data load karne mein error:", err);
            document.getElementById("property-cards-container").innerHTML = 
                "<h3>Error: Database se data nahi mil raha.</h3>";
        });
});

// Function to render property cards on the page
function renderProperties(properties) {
    const container = document.getElementById("property-cards-container");
    container.innerHTML = ""; // Clear existing cards

    if (properties.length === 0) {
        container.innerHTML = `<div class="no-property-container"><p>No properties found in this city.</p></div>`;
        return;
    }

    properties.forEach(prop => {
        const card = document.createElement("div");
        card.className = "property-card row";
        // MongoDB mein ID '_id' hoti hai
        card.setAttribute("data-property-id", prop._id); 
        card.innerHTML = `
            <div class="image-container col-md-4">
                <img src="${prop.image}" />
            </div>
            <div class="content-container col-md-8">
                <div class="row no-gutters justify-content-between">
                    <div class="star-container" title="${prop.rating || 4.5}">
                        <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
                    </div>
                    <div class="interested-container">
                        <i class="far fa-heart"></i>
                    </div>
                </div>
                <div class="detail-container">
                    <div class="property-name">${prop.name}</div>
                    <div class="property-address">${prop.address}</div>
                    <div class="property-gender">
                        <img src="img/${prop.gender}.png" />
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
    updateInterestedHearts();
}

// Function to add event listeners for filters, sorting, and hearts
function addEventListeners() {
    // Sorting (Client-side logic remains same)
    document.getElementById("sort-desc").onclick = () => {
        const sorted = [...currentCityProperties].sort((a, b) => b.rent - a.rent);
        renderProperties(sorted);
    };
    document.getElementById("sort-asc").onclick = () => {
        const sorted = [...currentCityProperties].sort((a, b) => a.rent - b.rent);
        renderProperties(sorted);
    };

    // Filtering
    document.querySelectorAll("#filter-modal .modal-body button").forEach(button => {
        button.onclick = function() {
            const gender = this.getAttribute("data-gender");
            if (gender) {
                const filtered = currentCityProperties.filter(p => p.gender === gender || p.gender === 'unisex');
                renderProperties(filtered);
            } else {
                renderProperties(currentCityProperties);
            }
            $('#filter-modal').modal('hide');
        };
    });

    // Interested hearts (using Delegation)
    document.getElementById("property-cards-container").onclick = function(event) {
        if (event.target.classList.contains("fa-heart")) {
            toggleInterested(event.target);
        }
    };
}

// --- BAKI HEART LOGIC ABHI BHI LOCALSTORAGE USE KAR RAHA HAI ---
// Ise backend se link karne ke liye humein 'Interested' model banana hoga.

function updateInterestedHearts() {
    const interestedProperties = JSON.parse(localStorage.getItem("interested_properties")) || [];
    document.querySelectorAll('.property-card').forEach(card => {
        const propertyId = card.getAttribute('data-property-id');
        const heartIcon = card.querySelector('.fa-heart');
        if (interestedProperties.includes(propertyId)) {
            heartIcon.classList.add("fas");
            heartIcon.classList.remove("far");
        }
    });
}

function toggleInterested(heartIcon) {
    // Backend se check karenge ki user login hai ya nahi
    fetch('/get_user_info')
        .then(res => {
            if (res.status === 401) {
                alert("Please login to mark a property as interested.");
                $('#login-modal').modal('show');
                return;
            }
            
            const propertyCard = heartIcon.closest(".property-card");
            const propertyId = propertyCard.getAttribute("data-property-id");
            let interestedProperties = JSON.parse(localStorage.getItem("interested_properties")) || [];

            if (heartIcon.classList.contains("far")) {
                heartIcon.classList.replace("far", "fas");
                if (!interestedProperties.includes(propertyId)) interestedProperties.push(propertyId);
            } else {
                heartIcon.classList.replace("fas", "far");
                interestedProperties = interestedProperties.filter(id => id !== propertyId);
            }
            localStorage.setItem("interested_properties", JSON.stringify(interestedProperties));
        });
}