const cp= require("child_process");

// const cmd = process.platform === "win32" ? "cmd" : "ls";
// const args = process.platform === "win32" ? ["/c", "dir"] : [];

const child = cp.spawn('cmd.exe',["/c","dir","/s","D:\\"]);

child.stdout.on('data', (data) => {
    console.log(`Output: ${data}`);
});

child.stderr.on('data', (data) => {
    console.log(`Error: ${data}`);
});
