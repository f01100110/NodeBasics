// the purpose of setInterval() is to execute a function repeatedly, with a fixed time delay between each call. 
// The first argument is the function to be executed, and the second argument is the time delay in milliseconds.
let time = 0;
setInterval(function(){

    time += 2;
    console.log(time + " seconds have passed.");
}, 2000);