console.log("booking.js loaded");

function calculateFare() {

    const selected =
        document.getElementById("vehicle").value;

    const vehicle =
        vehicles[selected];

    const km =
        parseFloat(
            document.getElementById("km").value
        ) || 0;

    const tripType =
        document.getElementById("tripType").value;

    let fare = 0;


    // -------------------------
    // PROFESSIONAL DRIVER
    // -------------------------

    if (selected === "driver") {

        fare = vehicle.base;

    }

    // -------------------------
    // VEHICLE
    // -------------------------

    else {

        // One-way fare
        fare =
            vehicle.base +
            (km * vehicle.perKm);

        // Round trip = 2 × one-way
        if (tripType === "Round Trip") {

            fare = fare * 2;

        }

    }


    // -------------------------
    // DISPLAY RESULT
    // -------------------------

    document.getElementById("result").innerHTML = `

        <h3>Estimated Fare</h3>

        🚗 Vehicle :
        ${vehicle.name}<br>

        🔄 Trip :
        ${tripType}<br>

        📏 Distance :
        ${km.toFixed(1)} KM<br>

        ⏱️ Travel Time :
        ${document.getElementById("duration").value}<br>

        💰 Estimated Fare :
        ₹${fare.toFixed(0)}

    `;


    return fare;
}


// =================================
// WHATSAPP BOOKING
// =================================

function bookWhatsApp() {

    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const selected =
        document.getElementById("vehicle").value;

    const vehicle =
        vehicles[selected];

    const pickup = pickupLocation?.address || "";

const drop = dropLocation?.address || "";
    const distance =
        document.getElementById("km").value;

    const duration =
        document.getElementById("duration").value;

    const tripType =
        document.getElementById("tripType").value;

    const journeyDate =
        document.getElementById("journeyDate").value;

    const pickupTime =
        document.getElementById("pickupTime").value;

    const notes =
        document.getElementById("notes").value.trim();


    // -------------------------
    // VALIDATION
    // -------------------------

    if (!name) {

        alert("Please enter your name.");

        return;

    }


    if (!phone) {

        alert("Please enter your phone number.");

        return;

    }


    if (!pickup || !drop) {

        alert(
            "Please select both Pickup and Drop locations."
        );

        return;

    }


    if (!journeyDate) {

        alert("Please select your journey date.");

        return;

    }


    if (!pickupTime) {

        alert("Please select your pickup time.");

        return;

    }


    if (!distance) {

        alert(
            "Please select Pickup and Drop locations so the route can be calculated."
        );

        return;

    }
    if (!pickupLocation) {
    alert("Please select a Pickup Location.");
    return;
}

if (!dropLocation) {
    alert("Please select a Drop Location.");
    return;
}


    // -------------------------
    // CALCULATE FINAL FARE
    // -------------------------

    const fare =
        calculateFare();


    // -------------------------
    // WHATSAPP MESSAGE
    // -------------------------

    const message =

`🚖 RK Travels Booking Request

👤 Name: ${name}

📞 Phone: ${phone}

🚗 Vehicle: ${vehicle.name}

🔄 Trip: ${tripType}

📅 Date: ${journeyDate}

🕒 Pickup Time: ${pickupTime}

📍 Pickup:
${pickup}

🏁 Drop:
${drop}

📏 Distance:
${distance}

⏱️ Travel Time:
${duration}

💰 Estimated Fare:
₹${fare.toFixed(0)}

📝 Notes:
${notes || "None"}

Thank you!
RK Travels`;


    // -------------------------
    // WHATSAPP NUMBER
    // -------------------------

    const whatsappNumber =
        "917708704763";


    const url =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


    window.open(
        url,
        "_blank"
    );

}document
.getElementById("fareBtn")
.addEventListener("click", calculateFare);
