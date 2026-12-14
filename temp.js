// next buttons \/

const n1 = document.getElementById("NextBtn1")
const n2 = document.getElementById("NextBtn2")
const n3 = document.getElementById("NextBtn3")
const n4 = document.getElementById("NextBtn4")
const n5 = document.getElementById("NextBtn5")

// containers \/

const c1 = document.getElementById("container")
const c2 = document.getElementById("container2")
const c3 = document.getElementById("container3")
const c4 = document.getElementById("container4")
const c5 = document.getElementById("container5")
const c6 = document.getElementById("container6")

// oh no \/

const ch1 = document.getElementById("ch1")
const ch2 = document.getElementById("ch2")
const ch3 = document.getElementById("ch3")
const ch4 = document.getElementById("ch4")

// -------------------------------------------

const ch1c2 = document.getElementById("ch1C2")
const ch2c2 = document.getElementById("ch2C2")
const ch3c2 = document.getElementById("ch3C2")
const ch4c2 = document.getElementById("ch4C2")

// -------------------------------------------

const ch1c3 = document.getElementById("ch1C3")
const ch2c3 = document.getElementById("ch2C3")
const ch3c3 = document.getElementById("ch3C3")
const ch4c3 = document.getElementById("ch4C3")

// -------------------------------------------

const ch1c4 = document.getElementById("ch1C4")
const ch2c4 = document.getElementById("ch2C4")
const ch3c4 = document.getElementById("ch3C4")
const ch4c4 = document.getElementById("ch4C4")

// -------------------------------------------

const ch1c5 = document.getElementById("ch1C5")
const ch2c5 = document.getElementById("ch2C5")
const ch3c5 = document.getElementById("ch3C5")
const ch4c5 = document.getElementById("ch4C5")

const btns = document.querySelectorAll(".buttons1")
const btns2 = document.querySelectorAll(".buttons2")
const btns3 = document.querySelectorAll(".buttons3")
const btns4 = document.querySelectorAll(".buttons4")
const btns5 = document.querySelectorAll(".buttons5")

const scoredisplay = document.getElementById("score")

// audio

const r = document.getElementById("R")
const w = document.getElementById("W")

let q1 = false
let q2 = false
let q3 = false
let q4 = false
let q5 = false

let score = 0

btns.forEach(e => {

    e.addEventListener('click', () => {

        switch (true) {
            case e.textContent.trim() === "Spain":
                q1 = true
                r.play()
                e.textContent = "CORRECT"
                console.log("yes")
                score++
                break;
        
            default:
                w.play()
                q1 = true
                e.textContent = "WRONG"
                console.log("no")
                e.classList.add("wrong")
                break;
        }
    })

})

btns2.forEach(e => {

    e.addEventListener('click', () => {

        switch (true) {
            case e.textContent.trim() === "Loa":
                q2 = true
                r.play()
                e.textContent = "CORRECT"
                score++
                break;
        
            default:
                w.play()
                q2 = true
                e.textContent = "WRONG"
                break;
        }
    })

})

btns3.forEach(e => {

    e.addEventListener('click', () => {

        switch (true) {
            case e.textContent.trim() === "Magica":
                q3 = true
                r.play()
                e.textContent = "CORRECT"
                score++
                break;
        
            default:
                w.play()
                q3 = true
                e.textContent = "WRONG"
                break;
        }
    })

})

btns4.forEach(e => {

    e.addEventListener('click', () => {

        switch (true) {
            case e.textContent.trim() === "Battala":
                q4 = true
                r.play()
                e.textContent = "CORRECT"
                score++
                break;
        
            default:
                w.play()
                q4 = true
                e.textContent = "WRONG"
                e.classList.add(".wrong")
                break;
        }
    })

})

btns5.forEach(e => {

    e.addEventListener('click', () => {

        switch (true) {
            case e.textContent.trim() === "Torneo":
                q5 = true
                r.play()
                e.textContent = "CORRECT"
                score++
                break;
        
            default:
                w.play()
                q5 = true
                e.textContent = "WRONG"
                break;
        }
    })

})

// NEXT BUTTON LOGIC DOWN THERE \/ AAAAAA

n1.addEventListener('click', () => 
{
    if (q1)
    {
        c1.style.display = "none"
        c2.style.display = "grid"
    }
    else
    {
        n1.textContent = "Answer this before going to the next page"
    }
})

n2.addEventListener('click', () => 
{
    if (q2)
    {
        c2.style.display = "none"
        c3.style.display = "grid"
    }
    else
    {
        n2.textContent = "Answer this before going to the next page"
    }
})

n3.addEventListener('click', () => 
{
    if (q3)
    {
        c3.style.display = "none"
        c4.style.display = "grid"
    }
    else
    {
        n3.textContent = "Answer this before going to the next page"
    }
})

n4.addEventListener('click', () => 
{
    if (q4)
    {
        c4.style.display = "none"
        c5.style.display = "grid"
    }
    else
    {
        n4.textContent = "Answer this before going to the next page"
    }
})

n4.addEventListener('click', () => 
{
    if (q4)
    {
        c5.style.display = "none"
        c6.style.display = "grid"
    }
    else
    {
        n4.textContent = "Answer this before going to the next page"
    }
})