
//the fourmula 
//clg
//call
//thder calac
//inner text 
//input from user 
//tahder input
//clg
//input add event listiner

const calc = document.getElementById('calc')
//clc area
const area = (radius ) => {
   let area = 3.14 * (radius**2)
   //console.log(area);
   calc.innerText = `Area: ${area}`
}
const input = document.getElementById("input")
input.addEventListener("change",(eo) => {
  area(input.value)
})

