// Get the cat pictures and start on the first cat
var cats = document.querySelectorAll("#catGallery img");
var currentCat = 0;




// Hide all the cats and show the one we are on
function showCat() {
    for (var i = 0; i < cats.length; i = i + 1) {
        cats[i].style.display = "none";
    }




    cats[currentCat].style.display = "block";
}

// Go to the next cat when the button is clicked
document.getElementById("nextCat").addEventListener("click", function () {
    currentCat = currentCat + 1;


    if (currentCat >= cats.length) {
        currentCat = 0;
    }


    showCat();
});

// Show the first cat when the page loads
showCat();
var cats = document.querySelectorAll("#catGallery img");
var currentCat = 0;




// Hide all the cats and show the one we are on
function showCat() {
    for (var i = 0; i < cats.length; i = i + 1) {
        cats[i].style.display = "none";
    }




    cats[currentCat].style.display = "block";
}




// Go to the next cat when the button is clicked
document.getElementById("nextCat").addEventListener("click", function () {
    currentCat = currentCat + 1;




    if (currentCat >= cats.length) {
        currentCat = 0;
    }




    showCat();
});




// Show the first cat when the page loads
showCat();


// Put an accessory on top of the cat that is showing
function putOnAccessory(itemNumber, imageSource) {
    var overlayId = "overlay" + itemNumber;

    // Find cat position
    var catTop = cats[currentCat].offsetTop;

    // Make a new image and set it up
    var newOverlay = document.createElement("img");
    newOverlay.id = overlayId;
    newOverlay.src = imageSource;
    newOverlay.className = "overlay";
    newOverlay.style.top = catTop + "px";

    // Puts image in gallery and overlays
    document.getElementById("catGallery").appendChild(newOverlay);
    console.log("put on item " + itemNumber);
}

// Click handlers for each accessory
$(document).ready(function () {


    $("#item1").click(function () {
        console.log("clicked item 1");
        putOnAccessory(1, "CatsandItems/Item1_antennas.png");
    });


    $("#item2").click(function () {
        console.log("clicked item 2");
        putOnAccessory(2, "CatsandItems/Item2_hairclip.png");
    });


    $("#item3").click(function () {
        console.log("clicked item 3");
        putOnAccessory(3, "CatsandItems/Item3_glasses.png");
    });


    $("#item4").click(function () {
        console.log("clicked item 4");
        putOnAccessory(4, "CatsandItems/Item4_tie.png");
    });


    $("#item5").click(function () {
        console.log("clicked item 5");
        putOnAccessory(5, "CatsandItems/Item5_mask.png");
    });


    $("#item6").click(function () {
        console.log("clicked item 6");
        putOnAccessory(6, "CatsandItems/Item6_sillyhat.png");
    });


});
