console.log('This is about Promises');

let prom1 = new Promise((resolve, reject) => {
    let a = Math.random();
    if (a < 0.5) {
        reject("no random number ")
    }
    else {
        setTimeout(() => {
            console.log('yes i am done');
            resolve("srijal")

        }, 3000);
    }

    
})
let prom2 = new Promise((resolve, reject) => {
        let a = Math.random();
        if (a < 0.5) {
            reject("no random number 2 ")
        }
        else {
            setTimeout(() => {
                console.log('yes i am done 2');
                resolve("srijal 2")

            }, 1000);
        }


    })
let p3 = Promise.allSettled([prom1,prom2]);
p3.then((a) => {
    console.log(a);

}).catch((err) => {
    console.log(err)
})
