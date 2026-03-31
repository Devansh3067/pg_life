// This is the initial list of properties. It will only be used the first time
// the site is loaded, before the admin makes any changes.
const allProperties = [
    {
        id: 1,
        name: "Navkar Paying Guest",
        city: "Mumbai",
        address: "44, Juhu Scheme, Juhu, Mumbai, Maharashtra 400058",
        gender: "male",
        rent: 9500,
        image: "img/properties/1/1d4f0757fdb86d5f.jpg"
    },
    {
        id: 2,
        name: "Ganpati Paying Guest",
        city: "Mumbai",
        address: "Police Beat, Sainath Complex, Besides, SV Rd, Daulat Nagar, Borivali East, Mumbai - 400066",
        gender: "unisex",
        rent: 8500,
        image: "img/properties/1/eace7b9114fd6046.jpg"
    },
    {
        id: 3,
        name: "PG for Girls Borivali West",
        city: "Mumbai",
        address: "Plot no.258/D4, Gorai no.2, Borivali West, Mumbai, Maharashtra 400092",
        gender: "female",
        rent: 8000,
        image: "img/properties/1/46ebbb537aa9fb0a.jpg"
    },
    {
        id: 4,
        name: "Delhi Dreams PG",
        city: "Delhi",
        address: "H.No. 123, Karol Bagh, New Delhi, Delhi 110005",
        gender: "male",
        rent: 9000,
        image: "img/properties/1/1d4f0757fdb86d5f.jpg" // Using a placeholder image
    },
    {
        id: 5,
        name: "Bangalore Living",
        city: "Bangalore",
        address: "456, Koramangala, Bengaluru, Karnataka 560034",
        gender: "unisex",
        rent: 9200,
        image: "img/properties/1/eace7b9114fd6046.jpg" // Using a placeholder image
    },
    {
        id: 6,
        name: "Hyderabad Comforts",
        city: "Hyderabad",
        address: "789, Hitech City, Hyderabad, Telangana 500081",
        gender: "female",
        rent: 8800,
        image: "img/properties/1/46ebbb537aa9fb0a.jpg" // Using a placeholder image
    }
];

// This function gets the most up-to-date list of properties.
// It checks localStorage first, which is where the admin's changes are saved.
function getPropertiesFromStorage() {
    const storedProperties = localStorage.getItem("all_properties");
    if (storedProperties) {
        return JSON.parse(storedProperties);
    } else {
        // If nothing is in storage, use the initial list and save it.
        localStorage.setItem("all_properties", JSON.stringify(allProperties));
        return allProperties;
    }
}
