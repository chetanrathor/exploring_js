const path = require('path')

const l = path.join(__dirname,'./defaultFunction')

function myFun(cb){
    console.log('cb :>> ', cb);
    cb()
}

myFun(l)