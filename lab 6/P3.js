const { Console } = require('console')
const fs=require('fs')

const data=fs.writeFile('a.txt','Dhaduk Vandan',(err)=>{
    if(err){
        if(err==EXXIST){
            Console.log('file exist')
        }
        else{
            console.log(err)
        }
    }
})