let startTime = 0
let elapsed = 0
let interval = null

const hr = document.getElementById("hr")
const min = document.getElementById("min")
const sec = document.getElementById("sec")
const ms = document.getElementById("ms")

const startBtn = document.getElementById("start")
const pauseBtn = document.getElementById("pause")
const resetBtn = document.getElementById("reset")

function format(value, digits = 2) {
    return String(value).padStart(digits, "0")
}

function update() {
    elapsed = Date.now() - startTime
    hr.textContent = format(Math.floor(elapsed / 3600000))
    min.textContent = format(Math.floor((elapsed % 3600000) / 60000))
    sec.textContent = format(Math.floor((elapsed % 60000) / 1000))
    ms.textContent = format(Math.floor((elapsed % 1000) / 10))
}

function activate(btn) {
    startBtn.classList.remove("active")
    pauseBtn.classList.remove("active")
    resetBtn.classList.remove("active")
    btn.classList.add("active")
}

startBtn.onclick = () => {
    if (interval) return
    startTime = Date.now() - elapsed
    interval = setInterval(update, 10)
    activate(startBtn)
}

pauseBtn.onclick = () => {
    clearInterval(interval)
    interval = null
    activate(pauseBtn)
}

resetBtn.onclick = () => {
    clearInterval(interval)
    interval = null
    elapsed = 0
    hr.textContent = min.textContent = sec.textContent = ms.textContent = "00"
    activate(resetBtn)
}
