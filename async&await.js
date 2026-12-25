async function getdata() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('processing data');

        }, 3000);
    })

}
async function main() {



    console.log('Searching for modules');
    console.log('Loading Modules');
    console.log(await getdata());
    console.log('Taking Time to get Modules');

    


    

    console.log('Finishing Modules');

    console.log('Task 2');
}
main()

// data.then(()=>{
//     console.log(data);

// console.log('Finishing Modules');

// console.log('Task 2');
// })





