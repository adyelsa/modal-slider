


const tabs = document.querySelectorAll(".tab")

const contents = document.querySelectorAll(".content")

const scrollModal = document.getElementById("scrollModal")



const timeModal = document.getElementById("timeModal")


const closeScrollModal = document.getElementById("closeScrollModal")
const closeTimeModal = document.getElementById("closeTimeModal")

let activeIndex = 0
let scrollModalShown = false

function showTab(index) {
    tabs.forEach((tab) => {
        tab.classList.remove("active")
        
    })

    contents.forEach((content) => {
        content.classList.remove("active")
    })

    tabs[index].classList.add("active")
    contents[index].classList.add("active")
}

setInterval(() => {
    activeIndex++

    if (activeIndex >= tabs.length) {
        activeIndex = 0
    }

    showTab(activeIndex)
}, 3000)




window.addEventListener("scroll", () => {
    const pageBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight

    if (pageBottom && scrollModalShown === false) {
        scrollModal.classList.add("show")
        scrollModalShown = true
        window.removeEventListener("scroll", arguments.callee)
    }
})

setTimeout(() => {
    timeModal.classList.add("show")
}, 10000)

closeScrollModal.addEventListener("click", () => {
    scrollModal.classList.remove("show")
})

closeTimeModal.addEventListener("click", () => {
    timeModal.classList.remove("show")
})


F

