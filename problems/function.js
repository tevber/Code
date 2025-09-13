const fs = require("fs");
const res = fs.readFileSync("text.txt","utf8")
console.log(res)
const add = fs.writeFileSync("text2.txt","utf8")
console.log(add)
const append = fs.appendFileSync("text2.txt","\nnew","utf8")
console.log(append)
//fs.copyFileSync("./text3.txt", "text3-copy.txt")

//fs.unlinkSync("./text3.txt")

fs.renameSync("./text3-copy.txt","kek.txt")