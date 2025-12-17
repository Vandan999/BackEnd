const fs=require('fs')


try{
    const data=fs.readFileSync('./hello.txt','utf8')
    console.log(data)
}
catch(error){
    console.log('error')
    return;
}
    