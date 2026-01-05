let input = document.querySelector('input')
let text = document.querySelector('textarea')
let btn = document.querySelector('button')
let container = document.querySelector('.container')



btn.addEventListener('click', ()=> {
    let date = new Date()
    let formatDate = date.toLocaleDateString()

    if(input.value == "" && text.value == "") {
        alert('i campi sono vuoti')
    } else {
        let div = document.createElement('div')
        div.style.backgroundColor = '#ddf7f8'
        div.style.padding = '20px'
        div.style.marginTop ='20px'
        div.style.border = '2px solid black'
        div.innerHTML = `<h2>${input.value}</h2> <p>${text.value}</p> <i>${formatDate}`
        container.appendChild(div)
        input.value = ''
        text.value = ''
    }
})