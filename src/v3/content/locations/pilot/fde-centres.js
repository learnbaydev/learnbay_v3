
/**
 * Learnbay's centres in the FDE cities, shared by each city page and the India page's centre list, so the India
 * page builds without the other city modules (each city page ships from its own date branch, 7 to 10 Dec 2026).
 */
/** optional classroom labs (client, 8 Dec 2026): each city's Project Innovation Lab (content/contact.ts labsSection).
 *  Pune, Delhi NCR and Chennai share the centre's address; Hyderabad's lab is in HITEC City, its centre in KPHB. */
export const FDE_LABS = {
    hyderabad: { area: "HITEC City", address: "C9WH+W92, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081", sameAsCentre: false },
    pune: { area: "Viman Nagar", address: "Ofc No. 408, 4th Floor, City Space, Opp To Fiserv, Viman Nagar, Pune, Maharashtra 411014", sameAsCentre: true },
    delhi: { area: "Noida Sector 3", address: "Office No. 3, Ground Floor, Building No. D13, Sector 3, Noida, Uttar Pradesh 201301", sameAsCentre: true },
    chennai: { area: "Nungambakkam", address: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai, Tamil Nadu 600006", sameAsCentre: true },
};

export const FDE_CENTRES = {
    hyderabad: {
        area: "KPHB",
        address: "Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally, Hyderabad, Telangana 500085",
        street: "Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally",
        postalCode: "500085",
        // Learnbay's Google listing in KPHB (4.4, 37 reviews on 4 Dec 2026)
        geo: { latitude: 17.4832795, longitude: 78.3935546 },
        map: "https://www.google.com/maps/place/Learnbay/data=!4m7!3m6!1s0x3bcb9111ba959afb:0x1e9251b5636b5de1!8m2!3d17.4832795!4d78.3935546",
        reach: "On Level 3 of NSL Centrum Mall, opposite Forum Mall in KPHB 5th Phase, Kukatpally. Open until 9:00 PM.",
    },
    pune: {
        area: "Viman Nagar",
        address: "Ofc No. 408, 4th Floor, City Space, Opp To Fiserv, Viman Nagar, Pune, Maharashtra 411014",
        street: "Office no. 408, 4th Floor, City Space, opposite Fiserv, Viman Nagar",
        postalCode: "411014",
        // the live Pune AI page's LocalBusiness geo (Learnbay's own schema)
        geo: { latitude: 18.562830973846324, longitude: 73.92150074243546 },
        // Learnbay's own Google listing in Viman Nagar (4.6, 177 reviews on 4 Dec 2026)
        map: "https://www.google.com/maps/place/Learnbay/@18.5628262,73.921501,17z/data=!4m6!3m5!1s0x3bc2c10e9fa6c91f:0x55305f18e1f03525!8m2!3d18.5628262!4d73.921501",
        reach: "Opposite Fiserv in Viman Nagar, about 1.4 km from Ramwadi metro station (Aqua Line). Open Monday to Friday, 9:00 AM - 8:00 PM, and Saturday, 10:00 AM - 8:00 PM.",
    },
    delhi: {
        area: "Noida Sector 3",
        address: "Office No. 3, Ground Floor, Building No. D13, Sector 3, Noida, Uttar Pradesh 201301",
        street: "Office No. 3, Ground Floor, Building No. D13, Sector 3",
        postalCode: "201301",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=D13%2C%20Sector%203%2C%20Noida%2C%20Uttar%20Pradesh%20201301",
        reach: "Sector 3, Noida, close to the Noida Sector 15 and Sector 16 stations on the Blue Line metro. Please book a slot before visiting.",
    },
    chennai: {
        area: "Nungambakkam",
        address: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai, Tamil Nadu 600006",
        street: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam",
        postalCode: "600006",
        // Learnbay's Google listing "Learnbay - Chennai" (4.5, 43 reviews on 4 Dec 2026)
        geo: { latitude: 13.0630852, longitude: 80.2479449 },
        map: "https://www.google.com/maps/place/Learnbay+-+Chennai/@13.0630852,80.2479449,17z/data=!4m6!3m5!1s0x3a5267157fcdb4bb:0x41b85b57fd1d6f0e!8m2!3d13.0630852!4d80.2479449",
        reach: "Haddows Road, Nungambakkam, roughly 1.1 km from the Thousand Lights stop on the metro Blue Line. Hours: Monday to Friday, 10:00 AM - 6:00 PM; Saturday, 10:00 AM - 3:00 PM.",
    },
};
