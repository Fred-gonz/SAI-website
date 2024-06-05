function onLoadScripts() {
	dropdownactions();
	loadSlider();
}

function dropdownactions() {
	var btnBurguer = document.getElementsByClassName("btn-burger")[0];
	btnBurguer.addEventListener('click', handlerMenu, true);
}

function handlerMenu(e) {
	var menu = document.getElementsByClassName('menu')[0];
	var classList = menu.classList;
	var burguer = document.getElementById('lines');
	var classListburguericon = burguer.classList;
	var close = document.getElementById('close');
	var classListcloseicon = close.classList;
	if (classList.contains('dropshow')) {
			classList.remove('dropshow');
			classListburguericon.add('materialShow');
			classListcloseicon.add('materialHide');
			classListburguericon.remove('materialHide');
		} else if(e.target.classList[0]==='material-symbols-outlined') {
			classList.add('dropshow');
			classListburguericon.add('materialHide');
			classListcloseicon.remove('materialHide');
			classListcloseicon.add('materialShow');
		}

	
	
	
}

function loadSlider(){

var btnLeft = document.querySelector(".btn-left"),
	btnRight = document.querySelector(".btn-right"),
	slider = document.querySelector("#slider"),
	sliderSection = document.querySelectorAll(".slider-section");


btnLeft.addEventListener("click", moveToLeft, true)
btnRight.addEventListener("click", moveToRight, true)
	
	setInterval(() => {
		moveToRight()
	}, 10000);

var operacion = 0,
	counter = 0,
	widthImg = 100 / sliderSection.length;

function moveToRight() {
	if (counter >= sliderSection.length-1) {
		counter = 0;
		operacion = 0;
		slider.style.transform = "translate(-" + operacion + "%)";
		slider.style.transition = "none"
		return;
	}
	counter++;
	operacion = operacion + widthImg;
	slider.style.transform = "translate(-" + operacion + "%)";
	slider.style.transition = "all ease .6s";
	
}

function moveToLeft() {
	counter--;
	if (counter < 0) {
		counter = sliderSection.length-1;
		operacion = widthImg * (sliderSection.length-1)
		slider.style.transform = "translate(-" + operacion + "%)";
		slider.style.transition = "none"
		return;
	}
	operacion = operacion - widthImg;
	slider.style.transform = "translate(-" + operacion + "%)";
	slider.style.transition = "all ease .6s";
}
	
}
