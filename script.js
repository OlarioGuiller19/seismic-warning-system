import { db, collection, addDoc } from "./firebase.js";

let currentStatus = "SAFE"

let totalEvents = 0
let vibrationEvents = 0
let alertEvents = 0

let events = []


/* REQUEST NOTIFICATION PERMISSION */

window.onload = function(){

if("Notification" in window){
Notification.requestPermission()
}

}


/* MAIN SIMULATION FUNCTION */

function simulate(level){

if(level === currentStatus){
return
}

currentStatus = level

updateStatus(level)

showAlertBanner(level)

if(level === "HIGH"){
sendNotification()
showPopup()
}

logEvent(level)

updateStats(level)

updateSensitivity(level)

}


/* STATUS DISPLAY */

function updateStatus(level){

const text = document.getElementById("statusText")
const desc = document.getElementById("statusDesc")
const icon = document.getElementById("statusIcon")

icon.classList.remove("safe","low","alert")

if(level === "SAFE"){

text.innerText = "SAFE"
desc.innerText = "No seismic activity detected"
icon.classList.add("safe")

}

if(level === "LOW"){

text.innerText = "LOW VIBRATION"
desc.innerText = "Minor vibration detected"
icon.classList.add("low")

}

if(level === "HIGH"){

text.innerText = "ALERT"
desc.innerText = "Strong vibration detected"
icon.classList.add("alert")

}

}


/* ALERT BANNER + SOUND */

function showAlertBanner(level){

const banner = document.getElementById("alertBanner")
const sound = document.getElementById("alertSound")

if(level === "HIGH"){

banner.classList.remove("hidden")

sound.currentTime = 0
sound.play()

}else{

banner.classList.add("hidden")

}

}


/* BROWSER NOTIFICATION */

function sendNotification(){

if(Notification.permission === "granted"){

new Notification("⚠ Seismic Alert Detected",{
body:"Strong vibration detected by the monitoring system.",
icon:"https://cdn-icons-png.flaticon.com/512/565/565547.png"
})

}

}


/* EVENT LOGGING */

async function logEvent(level){

const now = new Date()

const month = now.getMonth() + 1
const year = now.getFullYear()

const time = now.toLocaleTimeString()

const event = {
level:level,
month:month,
year:year,
time:time
}

events.unshift(event)

renderLogs()

document.getElementById("lastTime").innerText = time


/* SAVE TO FIREBASE */

try{

await addDoc(collection(db,"seismic_events"),{
level:level,
month:month,
year:year,
time:time
})

}catch(error){

console.error("Firebase error:",error)

}

}


/* RENDER EVENT LOGS */

function renderLogs(){

const log = document.getElementById("logList")

log.innerHTML = ""

const monthFilter = document.getElementById("monthFilter").value
const yearFilter = document.getElementById("yearFilter").value

events.forEach(e=>{

if(monthFilter !== "all" && e.month != monthFilter){
return
}

if(yearFilter !== "all" && e.year != yearFilter){
return
}

const entry = document.createElement("div")

entry.className = `log ${e.level.toLowerCase()}`

entry.innerHTML = `
<strong>${e.level}</strong><br>
${e.time}
`

log.appendChild(entry)

})

}


/* STATISTICS */

function updateStats(level){

totalEvents++

if(level === "LOW"){
vibrationEvents++
}

if(level === "HIGH"){
alertEvents++
}

document.getElementById("totalEvents").innerText = totalEvents
document.getElementById("vibrationEvents").innerText = vibrationEvents
document.getElementById("alertEvents").innerText = alertEvents

}


/* SENSITIVITY DISPLAY */

function updateSensitivity(level){

const bar = document.querySelector(".bar")
const text = document.getElementById("sensitivityValue")

let percent = 25

if(level === "SAFE"){
percent = 25
}

if(level === "LOW"){
percent = 60
}

if(level === "HIGH"){
percent = 90
}

bar.style.width = percent + "%"
text.innerText = percent + "%"

}


/* POPUP NOTIFICATION */

function showPopup(){

const popup = document.getElementById("popupNotification")

popup.classList.remove("hidden")

setTimeout(function(){
popup.classList.add("hidden")
},4000)

}


/* MAKE BUTTONS WORK */

window.simulate = simulate
window.renderLogs = renderLogs