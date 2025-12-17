const { exec } = require("child_process");

exec("node --version", (error, stdout, stderr) => {
    if (error) {
        console.log(`Error: ${error.message}`);
        return;
    }
    if (stderr) {
        console.log(`Stderr: ${stderr}`);
        return;
    }
    console.log(`Current Node Version: ${stdout}`);
});
