// Black 3-5 minutes, green 1-2 minutes, white 2-3 minutes, herbal 5 minutes.

//const DEFAULT_MINUTES = 3;
const DEFAULT_MINUTES = 1;

const DOM = {};   // Certain DOM elements, initialized by 'init()'.

let counter;   // Elapsed time in seconds.
let goal;      // Goal time in seconds.
let initialized = false;  // Has 'initialized()' been called?
let interval_id;

function init() {
    if (!initialized) {
        DOM.state    = document.querySelector(".state");
        DOM.minutes  = document.querySelector("#minutes");
        DOM.minute  = document.querySelector("#minute");
        DOM.second  = document.querySelector("#second");
        DOM.colon  = document.querySelector("#colon");
        DOM.progress = document.querySelector("progress");
        DOM.reset    = document.querySelector("#reset");
        DOM.start    = document.querySelector("#start");
        DOM.stop     = document.querySelector("#stop");

        reset();

        DOM.start.addEventListener("click", start);
        DOM.stop.addEventListener("click", stop);
        DOM.reset.addEventListener("click", reset);

        initialized = true;
    }
}

// Callback for 'Start' button.
function start() {
    if (DOM.minutes.value) {
        goal = DOM.minutes.value * 60;
        counter = 0;
        DOM.progress.value = counter;
        DOM.progress.max = goal;
        clearInterval(interval_id);
        tick();
        DOM.colon.classList.remove("invisible");
        interval_id = setInterval(tick, 1000);
    }
}

// Callback for 'Stop' button.
function stop() {
    clearInterval(interval_id);
    DOM.colon.classList.remove("invisible");
}

// Callback for 'Reset' button.
function reset() {
    clearInterval(interval_id);
    DOM.minutes.value = DEFAULT_MINUTES;
    DOM.colon.classList.remove("invisible");
}

function tick() {
    counter++;
    console.log("tick", counter);
    if (counter <= goal) {
        const waiting = goal - counter;
        const minute = Math.floor(waiting / 60);
        const second = Math.floor(waiting % 60).toString().padStart(2, "0");
        DOM.minute.innerText = minute;
        DOM.second.innerText = second;
        DOM.colon.classList.toggle("invisible");
        DOM.progress.value = counter;
    } else {
    }
}


init();
