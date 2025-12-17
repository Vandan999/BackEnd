const fs=require('fs')

fs.unlink('./a.txt',(err)=>{
    if(err){
        console.log(err)
    }
console.log('./a.txt was deleted');
})
