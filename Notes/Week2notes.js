/*
while loop
do...while
for loop
for....of loop ---> with arrays
for...in loop --> onjects
Object.keys
Object.values
Object.entries
*/

//while loop
/*
syntax:
while(condition){
    //code to run
}



*/
//for..in
/*
syntax:
for(let key in object){
OBJECT[Key]
}
*/
let user = {
    name: "Calvin",
    surname: "Hart",
    age: 66,
    email: "e@e.com"
}

console.log(Object.keys(user));
console.log(Object.values(user));
console.log(Object.entries(user));

//for...of
/*
syntax:
for(let value of array){
value
}
*/

let values = [10, 30, 50, 100];

for(let value of values){
    console.log(value);
}

// console.log(user.name);

for(let key in user){
    console.log(user[key]); ///can not use dot notation because it is an object, not an object itself
    //user[key] = user[name] -> user[surname] -> user[age] -> user[email]
}


    for(let i = 0; i < 10; i++){
    if(i === 4){
        break;
    };
    console.log(i);
};
 
 
//continue ---> skips
for(let i = 0; i < 10; i++){
    if(i === 4){
        continue;
    };
    console.log(i);
};

function gitFunction(){
    console.log("New Branch or change")
        
}
gitFunction();