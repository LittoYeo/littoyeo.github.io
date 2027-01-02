(function(exports){

	// Singleton
	var Key = {};
	exports.Key = Key;

	// Keycodes to words mapping
	var KEY_CODES = {
		37:"left", 38:"up", 39:"right", 40:"down",
		65:"left", 87:"up", 68:"right", 83:"down",
		16:"slow",
		32:"action", 13:"action",
		27:"pause", 80:"pause"
	};

	// Event Handling
	// Leave keys the game doesn't use, browser shortcuts, and Enter and Space on
	// the site's header to the browser, so people can always get out of the game
	var isForBrowser = function(event,code){
		if(!code || event.ctrlKey || event.metaKey || event.altKey) return true;
		return code=="action" && event.target.closest && event.target.closest("a, button");
	}
	var onKeyDown = function(event){
		var code = KEY_CODES[event.keyCode];
		if(isForBrowser(event,code)) return;
	    Key[code] = true;
	    if(window.STAGE==4) return;
	    event.stopPropagation();
	    event.preventDefault();
	}
	var onKeyUp = function(event){
		var code = KEY_CODES[event.keyCode];
	    Key[code] = false;
		if(isForBrowser(event,code)) return;
	    if(window.STAGE==4) return;
	    event.stopPropagation();
	    event.preventDefault();
	}
	window.addEventListener("keydown",onKeyDown,false);
	window.addEventListener("keyup",onKeyUp,false);

})(window);