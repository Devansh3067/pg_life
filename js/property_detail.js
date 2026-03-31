window.onload = function () {
    const url = new URL(window.location.href);
    const propertyId = url.searchParams.get("id"); // MongoDB ID string hoti hai

    if (!propertyId) {
        document.body.innerHTML = "<h1>Property ID missing!</h1>";
        return;
    }

    // 1. Backend se specific PG ka data mangwana
    fetch(`/api/properties/${propertyId}`)
        .then(response => {
            if (!response.ok) throw new Error("Property not found");
            return response.json();
        })
        .then(property => {
            // 2. Page par data bharna
            document.title = `${property.name} | PG Life`;
            
            const breadcrumb = document.getElementById("breadcrumb-name");
            if (breadcrumb) breadcrumb.textContent = property.name;

            document.getElementById("property-name").textContent = property.name;
            document.getElementById("property-address").textContent = property.address;
            document.getElementById("property-rent").textContent = `Rs ${property.rent.toLocaleString()}/-`;

            // Gender image update
            const genderDiv = document.getElementById("property-gender");
            if (genderDiv) {
                genderDiv.innerHTML = `<img src="img/${property.gender}.png" />`;
            }

            // Main image update
            const mainImg = document.querySelector("#property-images .carousel-item.active img");
            if (mainImg) {
                mainImg.src = property.image;
            }
        })
        .catch(err => {
            console.error("Fetch error:", err);
            document.body.innerHTML = "<h1>Property Not Found!</h1><p>Check console for errors.</p>";
        });
};