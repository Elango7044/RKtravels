console.log("map.js loaded");

let map;

function initMap() {

    const defaultLocation = {
        lat: 20.5937,
        lng: 78.9629
    };

    map = new google.maps.Map(
        document.getElementById("map"),
        {
            center: defaultLocation,
            zoom: 5
        }
    );

    console.log("Google Map initialized");
}