console.log("Hello world");

let person= {name:"hussain", class:"7-A"};


console.log(person.name+person.class);

let greeting:  string ="Hello hussian";
greeting.toLowerCase();
console.log(greeting);
export{};

function createUser({name: string, isPaid:boolean}){}
let newUser={name:"hussain", isPaid:true, email:"hk@gmail.com"}
createUser(newUser)


type User={
    name:string;
    age:number;
    isActive:boolean;
}

function creUser(user: User):User{
    return {name:"hussain", age:21 , isActive:true }
}

console.log(creUser({ name: "khan", age: 21, isActive: true }));

type myUser={
    readonly  _id:string;
    name:string;
    email:string;
    isActive:Boolean;
}

let anyUser: myUser ={
    _id:"12345",
    name:"hussain",
    email:"mhk@gmal.com",
    isActive:true
}

