const path = require('path');

console.log(__dirname);

console.log(__filename);

console.log(path.extname('path'));

console.log(path.basename('path'));

console.log(path.join("users", "arjun", "documents", "project"));

console.log(path.normalize("//folder//subfolder////file.txt"));

console.log(path.isAbsolute("//folder//subfolder////file.txt"));
console.log(path.isAbsolute("C:/user/"));
console.log(path.isAbsolute("./n.js"));

console.log(path.resolve("folder", "subfolder", "app.js" ));

















