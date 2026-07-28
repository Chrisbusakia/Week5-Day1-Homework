/* ==========================
   RANDOM VERIFICATION CODE
========================== */


// Function to generate random 8-character code

function generateCode() {


    // Empty variable to store generated code

    var code = "";


    // Characters allowed in the code

    var characters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@$#";



    // Generate 8 random characters

    for (var i = 0; i < 8; i++) {


        // Generate random position

        var randomIndex = Math.floor(
            Math.random() * characters.length
        );


        // Add selected character to code

        code += characters.charAt(randomIndex);


    }



    // Return completed code

    return code;


}




// Display generated code on contact page

document.getElementById("codes").innerHTML = generateCode();





// Disable submit button

function disableButton(){


    document.getElementById("submit").disabled = true;


}



// Run disable button function

disableButton();