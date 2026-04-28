// this code demonstrates the use of setInterval and clearInterval to create a timer that counts seconds and stops after a certain time.
var time = 0;
var timer = setInterval(function() {
    
    time +=2;
    console.log(time + " seconds have passed.");

    if (time >= 5) {
        clearInterval(timer);
        console.log("Time's up! Stopping the timer.");
    }
}, 2000);