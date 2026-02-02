let startTime = 0
let elapsedTime = 0
let timerInterval = null

const display = document.getElementById("display")
const startBtn = document.getElementById("start")
const pauseBtn = document.getElementById("pause")
const resetBtn = document.getElementById("reset")
const laps = document.getElementById("laps")

function updateDisplay(time) {
    const hours = Math.floor(time / 3600000)
    const minutes = Math.floor((time % 3600000) / 60000)
    const seconds = Math.floor((time % 60000) / 1000)

    display.textContent =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0")
}

startBtn.onclick = () => {
    if (timerInterval) return
    startTime = Date.now() - elapsedTime
    timerInterval = setInterval(() => {
        elapsedTime = Date.now() - startTime
        updateDisplay(elapsedTime)
    }, 1000)
}

pauseBtn.onclick = () => {
    clearInterval(timerInterval)
    timerInterval = null
    const li = document.createElement("li")
    li.textContent = display.textContent
    laps.appendChild(li)
}

resetBtn.onclick = () => {
    clearInterval(timerInterval)
    timerInterval = null
    elapsedTime = 0
    display.textContent = "00:00:00"
    laps.innerHTML = ""
}
