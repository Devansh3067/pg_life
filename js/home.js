window.addEventListener("load", function () {
    // 1. NAYA LOGIC: Database se cities mangwana aur display karna
    fetch('/api/cities')
        .then(res => res.json())
        .then(cities => {
            // Index.html mein jahan "Major Cities" ke cards hain
            const container = document.querySelector(".page-container .row");
            
            if (container && cities.length > 0) {
                container.innerHTML = ""; // Pehle se maujud static cards ko hatayein

                cities.forEach(city => {
                    // Har city ke liye naya card banayein
                    container.innerHTML += `
                        <div class="city-card-container col-md">
                            <a href="property_list.html?city=${city.name}">
                                <div class="city-card rounded-circle">
                                    <img src="${city.image}" class="city-img" />
                                </div>
                            </a>
                        </div>`;
                });
            }
        })
        .catch(err => console.error("Cities load karne mein error:", err));

    // 2. PURANA LOGIC: Search Form Handling (Ise aise hi rehne dein)
    const searchForm = document.getElementById("search-form");
    if (searchForm) {
        searchForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const cityInput = document.getElementById("city");
            const cityName = cityInput.value.trim();

            if (cityName) {
                window.location.href = `property_list.html?city=${cityName}`;
            } else {
                alert("Please enter a city name.");
            }
        });
    }
});