// global is a built-in object in Node.js that provides a way to access global variables and functions.
// It is similar to the window object in browsers, but it is specific to Node.js.
let count = 0;

const intervalId = setInterval(()=>{
    console.log("This message will be logged every 2 seconds.");
    count++;

    if (count === 5){
        clearInterval(intervalId);
        console.log("Interval cleared after 5 attempts.");
    }
}, 1000);