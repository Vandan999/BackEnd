const fs=require('fs')

fs.readFile("hello.txt", (error,data) => {
    if (error) {
        console.log(`Error: ${error.message}`);
        return;
    }
    if (data) {
        console.log(`Data: ${data}`);
    }
    console.log(`end`);
    
});