var attempts = 0;

const intervalId = setInterval(function() {
    attempts += 1;
    console.log("Attempt #" + attempts, "Accessing: ",  __filename);

    if (attempts === 4) {
        console.log("Logging complete! System exiting...");
        clearInterval(intervalId);
    }
}, 3000);

console.log("current file path: ", __filename);