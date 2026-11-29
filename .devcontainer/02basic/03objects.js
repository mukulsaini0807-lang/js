// singleton
// object.create

// objects literals
const mySym=Symbol("key1")

const JsUser={
    name:"MUKUL",
    age:19,
    [mySym]:"mykey1",
}

console.log(JsUser.name); //AVOID THIS
console.log(JsUser["name"]);
console.log(JsUser[mySym])