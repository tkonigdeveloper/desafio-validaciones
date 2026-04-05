const checkButton = document.querySelector('.check')
const num1 = document.querySelector('#poke1')
const num2 = document.querySelector('#poke2')
const num3 = document.querySelector('#poke3')
const resultSticker = document.querySelector('#resultSticker')

checkButton.addEventListener('click', () => {
    const total = Number(num1.value) + 
    Number(num2.value) +
    Number(num3.value)
    if(total<= 10){
        resultSticker.innerHTML = 'llevas ' + total + ' stickers'
    }else{
        resultSticker.innerHTML = 'Lo siento, llevas demasiados stickers'
    }
})

const img = document.querySelector('#stickerImg')

img.addEventListener('click', () => {
    img.classList.toggle('active')
})

const d1 = document.querySelector('#digit1')
const d2 = document.querySelector('#digit2')
const d3 = document.querySelector('#digit3')
const btn = document.querySelector('#btnIngresar')
const resultado = document.querySelector('#resultado')

btn.addEventListener('click', () => {

    const password = d1.value + d2.value + d3.value

    if (password === '911') {
        resultado.innerHTML = 'password 1 correcto'
    } else if (password === '714') {
        resultado.innerHTML = 'password 2 correcto'
    } else {
        resultado.innerHTML = 'password incorrecto'
    }

})