console.log("Google route.js loaded");

let routeLine = null;

async function getRoadRoute() {

    if (!pickupLocation || !dropLocation) {
        console.log("Pickup or drop location missing.");
        return;
    }

    console.log("Calculating Google driving route...");

    try {

        const { Route } =
            await google.maps.importLibrary("routes");

        const { routes } =
            await Route.computeRoutes({

                origin: {
                    location: {
                        lat: pickupLocation.lat,
                        lng: pickupLocation.lng
                    }
                },

                destination: {
                    location: {
                        lat: dropLocation.lat,
                        lng: dropLocation.lng
                    }
                },

                travelMode:
                    google.maps.TravelMode.DRIVING,

                fields: [
                    "path",
                    "distanceMeters",
                    "durationMillis"
                ]

            });


        if (!routes || routes.length === 0) {

            console.error(
                "Google could not find a driving route."
            );

            return;
        }


        const route = routes[0];


        // -------------------------
        // DISTANCE
        // -------------------------

        const distance =
            route.distanceMeters / 1000;

        document.getElementById("km").value =
            distance.toFixed(1) + " KM";


        // -------------------------
        // GOOGLE TRAVEL TIME
        // -------------------------

        const totalSeconds =
            route.durationMillis / 1000;

        const hours =
            Math.floor(totalSeconds / 3600);

        const minutes =
            Math.round(
                (totalSeconds % 3600) / 60
            );


        let travelTime;

        if (hours > 0) {

            travelTime =
                `${hours} hr ${minutes} mins`;

        } else {

            travelTime =
                `${minutes} mins`;

        }


        document.getElementById(
            "duration"
        ).value = travelTime;


        // -------------------------
        // REMOVE OLD ROUTE
        // -------------------------

        if (routeLine) {

            routeLine.setMap(null);

        }


        // -------------------------
        // DRAW BLUE ROUTE
        // -------------------------

        routeLine =
            new google.maps.Polyline({

                path: route.path,

                geodesic: true,

                strokeColor: "#0000FF",

                strokeOpacity: 0.9,

                strokeWeight: 5,

                map: map

            });


        // -------------------------
        // FIT MAP TO ROUTE
        // -------------------------

        const bounds =
            new google.maps.LatLngBounds();

        route.path.forEach(point => {

            bounds.extend(point);

        });

        map.fitBounds(bounds);


        // -------------------------
        // CALCULATE FARE
        // -------------------------

        calculateFare();


        console.log(
            "Distance:",
            distance.toFixed(1),
            "KM"
        );

        console.log(
            "Google Travel Time:",
            travelTime
        );

    }

    catch (error) {

        console.error(
            "Google Routes error:",
            error
        );

    }

}