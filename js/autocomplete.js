console.log("autocomplete.js loaded");

let pickupLocation = null;
let dropLocation = null;

let pickupMarker = null;
let dropMarker = null;


async function initGoogleAutocomplete() {

    console.log("Starting Google Places autocomplete...");

    const {
        PlaceAutocompleteElement
    } = await google.maps.importLibrary("places");


    const pickupContainer =
        document.getElementById("pickup");

    const dropContainer =
        document.getElementById("drop");


    if (!pickupContainer || !dropContainer) {

        console.error(
            "Pickup or Drop container not found"
        );

        return;
    }


    // -------------------------
    // PICKUP
    // -------------------------

    const pickupAutocomplete =
        new PlaceAutocompleteElement();

    pickupAutocomplete.placeholder =
        "Search Pickup Location";

    pickupAutocomplete.style.width =
        "100%";

    pickupContainer.appendChild(
        pickupAutocomplete
    );


    // -------------------------
    // DROP
    // -------------------------

    const dropAutocomplete =
        new PlaceAutocompleteElement();

    dropAutocomplete.placeholder =
        "Search Drop Location";

    dropAutocomplete.style.width =
        "100%";

    dropContainer.appendChild(
        dropAutocomplete
    );


    // -------------------------
    // PICKUP SELECTED
    // -------------------------

    pickupAutocomplete.addEventListener(
        "gmp-select",
        async (event) => {

            console.log(
                "Pickup selected"
            );

            const place =
                event.placePrediction.toPlace();

            await place.fetchFields({
                fields: [
                    "displayName",
                    "formattedAddress",
                    "location"
                ]
            });


            if (!place.location) {

                console.error(
                    "Pickup coordinates unavailable"
                );

                return;
            }


            pickupLocation = {

                lat: place.location.lat(),

                lng: place.location.lng(),

                address:
                    place.formattedAddress ||
                    place.displayName

            };


            console.log(
                "Pickup:",
                pickupLocation
            );


            if (pickupMarker) {

                pickupMarker.setMap(null);

            }


            pickupMarker =
                new google.maps.Marker({

                    position: {
                        lat: pickupLocation.lat,
                        lng: pickupLocation.lng
                    },

                    map: map,

                    title: "Pickup"

                });


            map.setCenter({

                lat: pickupLocation.lat,

                lng: pickupLocation.lng

            });


            checkRoute();

        }
    );


    // -------------------------
    // DROP SELECTED
    // -------------------------

    dropAutocomplete.addEventListener(
        "gmp-select",
        async (event) => {

            console.log(
                "Drop selected"
            );

            const place =
                event.placePrediction.toPlace();

            await place.fetchFields({
                fields: [
                    "displayName",
                    "formattedAddress",
                    "location"
                ]
            });


            if (!place.location) {

                console.error(
                    "Drop coordinates unavailable"
                );

                return;
            }


            dropLocation = {

                lat: place.location.lat(),

                lng: place.location.lng(),

                address:
                    place.formattedAddress ||
                    place.displayName

            };


            console.log(
                "Drop:",
                dropLocation
            );


            if (dropMarker) {

                dropMarker.setMap(null);

            }


            dropMarker =
                new google.maps.Marker({

                    position: {
                        lat: dropLocation.lat,
                        lng: dropLocation.lng
                    },

                    map: map,

                    title: "Drop"

                });


            map.setCenter({

                lat: dropLocation.lat,

                lng: dropLocation.lng

            });


            checkRoute();

        }
    );


    console.log(
        "Google autocomplete ready"
    );
}


function checkRoute() {

    if (
        pickupLocation &&
        dropLocation
    ) {

        console.log(
            "Both locations selected"
        );

        getRoadRoute();

    }

}