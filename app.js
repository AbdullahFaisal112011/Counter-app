let count = 0

let display = document.getElementById("count")

let plus = document.getElementById("plus")
let minus = document.getElementById("minus")
let reset = document.getElementById("reset")
let heading=document.getElementById("css")
heading.style.color="blue"
heading.style.textAlign="center"
// heading.style.backgroundColor="Black"
plus.onclick = function () {
    count++
    display.innerHTML = count;
}
minus.onclick = function () {
    count--
    display.innerHTML = count
}
reset.onclick = function () {
    count = 0
    display.innerHTML = count;
}