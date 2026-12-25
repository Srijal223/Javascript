async function getdata(){
    return new Promise((resolve, reject) => {
         setTimeout(() => {
            resolve ("Initializing Hacking...")
         }, 4000);

     })
}
async function getdata1(){
    return new Promise((resolve, reject) => {
         setTimeout(() => {
            resolve ("Reading your files...")
         }, 4000);

     })
}
async function getdata2(){
    return new Promise((resolve, reject) => {
         setTimeout(() => {
            resolve ("Password files Detected...")
         }, 4000);

     })
}
async function getdata3(){
    return new Promise((resolve, reject) => {
         setTimeout(() => {
            resolve ("Sending all Password and files to Server...")
         }, 4000);

     })
}
async function getdata4(){
    return new Promise((resolve, reject) => {
         setTimeout(() => {
            resolve ("Cleaning Up...")
         }, 4000);

     })
}


async function main(){
    console.log(await getdata());
    console.log(await getdata1());
    console.log(await getdata2());
    console.log(await getdata3());
    console.log(await getdata4());

    
    

}
main()





