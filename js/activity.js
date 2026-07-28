$(document).ready(function(){


    $("td").click(function(){


        if($(this).text().trim() != "Not Available"){


            $(this).toggleClass("selected");


        }


    });



    $("td").css("cursor","pointer");



    $("td:contains('Not Available')").css(
        "cursor",
        "default"
    );


});