// // DOM manipulation by selector--------
// const starting = document.getElementById('start');
// const gratitude = document.getElementsByClassName('grate');
// const tagSelector = document.getElementsByTagName("p");
// const heading2 = document.getElementsByTagName("h2")
// // console.log(starting);
// // console.log(gratitude);
// // console.log(tagSelector);

// const gratitude2 = document.querySelector("#grate");
// const starting2 = document.querySelector('.start');
// const inputType = document.querySelector("input");
// const grate = document.querySelectorAll('grate');
// // console.log(gratitude2);
// // console.log(starting2);
// // console.log(inputType);

// // Modify html elements--------------

// // content or text content----
// // console.log(starting.textContent);
// // console.log(starting.innerHTML);
// // console.log(starting.innerText);

// starting.innerHTML ="Kaifa-haluka ?";
// heading2.innerText = "Are you all fine?";
// gratitude.textContent = "Really fine?";

// //modify attribute----------------------

// // CSS selector-------------------


// // Event listener----------------
// const clickBtn = document.getElementById("click-me");

// // document.addEventListener(evenTime, fn) // syntax
// clickBtn.addEventListener("click", () => {
//     // alert("Button Clicked!");
//     img.src="./image/img2.jpeg"
// })

// const emailImp =  document.getElementById("emailInp");
// emailImp.addEventListener("keypress", (e) => {
//     // console.log("Input triggered!");
//     // console.log(emailImp.value);
//     // console.log(e.target);
//     // console.log(e.type);
//     e.target.style.color = "red";
// })

// ============================== BOM ===========================
//console.log(window);
console.log("BOM");
console.log(location);
console.log(history);
const reload = document.querySelector("#reload");
reload.addEventListener('click', () => {
    console.log(reload);
    location.reload();
})

// set time out -------------------------------
console.log('a');
console.log(b);
