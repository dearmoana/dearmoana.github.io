// Input Lock
$('textarea').blur(function () {
	$('#hire textarea').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('textarea + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('textarea + label + span').css({'opacity': 0});
		}
	});
});

$('#hire .field-container.info1 .field:nth-of-type(1) input').blur(function () {
	$('.field-container.info1 .field:nth-of-type(1) input').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('.field-container.info1 .field:nth-of-type(1) input + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('.field-container.info1 .field:nth-of-type(1) input + label + span').css({'opacity': 0});
		}
	});
});

$('#hire .field-container.info1 .field:nth-of-type(2) input').blur(function () {
	$('.field-container.info1 .field:nth-of-type(2) input').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('.field-container.info1 .field:nth-of-type(2) input + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('.field-container.info1 .field:nth-of-type(2) input + label + span').css({'opacity': 0});
		}
	});
});

$('#hire .field-container.info2 .field:nth-of-type(1) input').blur(function () {
	$('.field-container.info2 .field:nth-of-type(1) input').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('.field-container.info2 .field:nth-of-type(1) input + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('.field-container.info2 .field:nth-of-type(1) input + label + span').css({'opacity': 0});
		}
	});
});

$('#hire .field-container.info2 .field:nth-of-type(2) input').blur(function () {
	$('.field-container.info2 .field:nth-of-type(2) input').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('.field-container.info2 .field:nth-of-type(2) input + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('.field-container.info2 .field:nth-of-type(2) input + label + span').css({'opacity': 0});
		}
	});
});

$('#hire .field-container.reference_site .field:nth-of-type(1) input').blur(function () {
	$('.field-container.reference_site .field:nth-of-type(1) input').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('.field-container.reference_site .field:nth-of-type(1) input + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('.field-container.reference_site .field:nth-of-type(1) input + label + span').css({'opacity': 0});
		}
	});
});

$('#hire .field-container.reference_site .field:nth-of-type(2) input').blur(function () {
	$('.field-container.reference_site .field:nth-of-type(2) input').each(function () {
		$this = $(this);
		if ( this.value != '' ) {
			$this.addClass('focused');
			$('.field-container.reference_site .field:nth-of-type(2) input + label + span').css({'opacity': 1});
		}
		else {
			$this.removeClass('focused');
			$('.field-container.reference_site .field:nth-of-type(2) input + label + span').css({'opacity': 0});
		}
	});
});




/*overview animation*/
function splitWords() {
  let quote = document.querySelector("blockquote q");
  quote.innerText.replace(/(<([^>]+)>)/ig,"");
  quotewords = quote.innerText.split(" "),
  wordCount = quotewords.length;
  quote.innerHTML = "";
  for (let i=0; i < wordCount; i++) {
    quote.innerHTML += "<span>"+quotewords[i]+"</span>";
    if (i < quotewords.length - 1) {
      quote.innerHTML += " ";
    }
  }
  quotewords = document.querySelectorAll("blockquote q span");
  fadeWords(quotewords);
}

function getRandom(min, max) {
  return Math.random() * (max - min) + min;
}

function fadeWords(quotewords) {
  Array.prototype.forEach.call(quotewords, function(word) {
    let animate = word.animate([{
      opacity: 0,
      filter: "blur("+getRandom(2,5)+"px)"
    }, {
      opacity: 1,
      filter: "blur(0px)"
    }], 
    { 
      duration: 1000,
      delay: getRandom(500,3300),
      fill: 'forwards'
    } 
   )
  })
}

splitWords();