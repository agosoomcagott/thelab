$(document).ready(function () { // start of document window carrying all functions.
    
    $("body").scrollspy({target: "#mainnav", offset: 75}); //! Scrollspy
    $("#mainnav a").on("click", function(event) { // Smooth scrolling
        if(this.hash !== "") { // Check for a hash (#) value.
            event.preventDefault(); // Prevent default scrolling behaviour.
            const hash = this.hash; // Store hash

    		$("html, body").animate({scrollTop: $(hash).offset().top}, 900, function() { // Activate the smooth scrolling
                window.location.hash = hash; // Add hash to URL after the scroll
            } );
        }
    } );
} ); // end of document window carrying all functions.