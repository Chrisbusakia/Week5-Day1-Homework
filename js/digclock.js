// DIGITAL CLOCK


function currentTime() {


    // Get current date and time

    var d = new Date();



    // Get hours, minutes and seconds

    var hr = d.getHours();

    var min = d.getMinutes();

    var sec = d.getSeconds();



    var ampm;



    // Add zero before seconds

    if(sec < 10){

        sec = "0" + sec;

    }



    // Add zero before minutes

    if(min < 10){

        min = "0" + min;

    }



    // Convert to 12 hour format

    if(hr == 12){

        ampm = "PM";

    }

    else if(hr > 12){

        hr = hr - 12;

        ampm = "PM";

    }

    else{

        ampm = "AM";

    }



    // Create time string

    var time = hr + ":" + min + ":" + sec + " " + ampm;



    // Display clock

    document.getElementById("clock").innerHTML = time;


}



// Start clock

currentTime();



// Update every second

setInterval(currentTime,1000);