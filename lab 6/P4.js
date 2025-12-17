const fs=require('fs')

fs.appendFile('a.txt','Gondal',(err)=>{
    if(err){
        if(err==EXXIST){
            Console.log('file exist')
        }
        else{
            console.log(err)
        }
    }
    })