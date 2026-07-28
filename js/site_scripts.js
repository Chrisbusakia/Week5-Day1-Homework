/* ---------- PARTNERS ---------- */

// Store partner image filenames
var partners = [
    "partner-bustour.png",
    "partner-cabinrental.png",
    "partner-campingadv.png",
    "partner-collegetours.png",
    "partner-rentalbike.png",
    "partner-tourgroup.png"
];

// Store image descriptions
var partnerAlt = [
    "Partner Bus Tours",
    "Partner Cabin Rental",
    "Partner Camping Adventure",
    "Partner College Tours",
    "Partner Bike Rental",
    "Partner Tour Group"
];

// Find the partners list on the current page
var partnersList = document.getElementById("partners");

// Only run the script when the page contains the partners list
if (partnersList) {

    for (var i = 0; i < partners.length; i++) {

        // Create list item
        var listItem = document.createElement("li");
        listItem.className = "partner";

        // Create image
        var image = document.createElement("img");
        image.src = "images/partners/" + partners[i];
        image.alt = partnerAlt[i];

        // Add image to list item
        listItem.appendChild(image);

        // Add list item to partners list
        partnersList.appendChild(listItem);
    }
}