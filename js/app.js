console.log("app.js loaded");

function updateVehicle() {

    const selected = document.getElementById("vehicle").value;

    console.log("Selected vehicle:", selected);

    console.log(vehicles);

    const vehicle = vehicles[selected];

    console.log(vehicle);

    document.getElementById("vehicleImage").src = vehicle.image;

    document.getElementById("vehicleInfo").innerHTML = `
        <h3>${vehicle.name}</h3>
        <p>Seats: ${vehicle.seats}</p>
    `;
}

document.getElementById("vehicle").addEventListener("change", updateVehicle);

updateVehicle();