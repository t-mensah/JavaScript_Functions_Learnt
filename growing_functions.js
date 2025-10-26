console.log("Welcome, Theophilus Mensah");

console.log(" "); //create horizontal space
console.log("Example #1")
function Animals(cow, chicken){
    let cowString = String(cow);
    while(cowString.length < 3){
        cowString = "0" + cowString;
    }console.log(`${cowString} Cows`)

    let chickenString = String(chicken);
    while(chickenString.length < 3){
        chickenString = "0" + chickenString;
    }console.log(`${chickenString} Chicken`)
}
Animals(7, 11);  //calls the function Animals


console.log(" ")// create horizontal space
console.log("Example #2")
function Fruits(orange, banana){
    let orangeString = String(orange);
    while(orangeString.length < 4){
        orangeString = "0" + orangeString;
    }console.log(`${orangeString} oranges`)

    let bananaString = String(banana);
    while(bananaString.length < 4){
        bananaString = "0" + bananaString;
    }console.log(`${bananaString} bananas`)
}
Fruits(7, 11);  //calls the function Fruits