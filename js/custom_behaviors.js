$(document).ready(function() {
					
	// VARIABLES
	
	
	// EVENT HANDLERS
	
	
	// FUNCTIONS
	$('.buttonContainer').hover(function() {
		$('.buttonCircle').toggleClass('hovered');

	})

	$('.buttonContainer').on('click', function() {
		$('html, body').animate({
			scrollTop: -200 + $('#about').offset().top
		}, 600); // Duration in milliseconds
	});
	
	// INITIALIZATION
	
	
});