$(document).ready(function() {
					
	// VARIABLES
	
	
	// EVENT HANDLERS

	let resizeTimer;
	window.addEventListener("resize", () => {
		document.body.classList.add("resize-animation-stopper");
		clearTimeout(resizeTimer);
		resizeTimer = setTimeout(() => {
			document.body.classList.remove("resize-animation-stopper");
		}, 200);
	});
	
	// FUNCTIONS
	$('.buttonContainer').hover(function() {
		$('.buttonCircle').toggleClass('hovered');

	})
	
	// INITIALIZATION
	
	
});