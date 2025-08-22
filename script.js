let colorA = document.querySelector('#color-a')
let colorB = document.querySelector('#color-b')
let buttons = document.querySelectorAll('.buttons button')
let submit = document.querySelector('#submit')
let code = document.querySelector('#code')
let copy = document.querySelector('#copy')

let valueColorA = null
let valueColorB = null
let arrowColor = null
changeColor()

submit.addEventListener('click', changeColor)
function changeColor() {
    document.body.style.backgroundImage = `linear-gradient(${arrowColor},${colorA.value},${colorB.value})`
    code.innerHTML = document.body.getAttribute('style')
}
copy.addEventListener('click', copyGradiant)
function copyGradiant() {
    code.select()

    document.execCommand('copy')
    alert("gradiant copyed!")
}
console.log(buttons);
buttons.forEach((item) => {
    item.addEventListener('click', () => {
        arrowColor = item.dataset.arrow
        activColor(item)
    })
})
function activColor(item) {
    for (let item of buttons) {
        item.classList.remove('active')
    }

    item.classList.add('active')
}
