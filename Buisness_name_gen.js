let random = Math.random();
let first;
let second;
let third;

//  first name
if( random <  0.33){
    first = "crazy";
}
else if( random > 0.33  && random < 0.66){
    first = "engine";
}
else{
    first = "bros";
}

// second name
let random1 = Math.random();
if( random1 <  0.33){
    second = "Amazing";
}
else if( random1 > 0.33  && random1 < 0.66){
    second = "foods";
}
else{
    second = "limited";
}
// third name
let random2= Math.random();
if( random2 <  0.33){
    third = "fire ";
}
else if( random2 > 0.33  && random2 < 0.66){
    third = "garments ";
}
else{
    third = "hub";
}
let Buisness_Name = first + " " + second + " "+ third;
console.log(Buisness_Name)
