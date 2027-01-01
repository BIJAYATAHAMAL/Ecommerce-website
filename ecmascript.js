

const first_name = "john";
const address ="ktm";
const age =19;

console.log("hello i am " +first_name +" " +address);

// template literals

console.log(`hello my name is ${first_name} . 
    I live in ${address}.
    I am ${age} years old.`
);

//spread operator : combine both data

const user =  {
    name :"ram",
    age :23,
    address:"ktm"
};

const profile ={
    email:"abc@gmail.com",
    phone:984235671,
    isMale:true,
};

const userDetails ={
    ...user,...profile
};
console.log(userDetails);


const list1 =[12,23,34,56,67,36,89,34];
const list2=[45,90,12,45,65,90,92,13,45,69];

const finalList  =[list1,list2];
console.log(finalList);



// rest operator

//destructuring array/object

const student={
    fname:"john",
    batch:2022,
    rollNo:23,
    address:"Dharan",
    class:5,
    section: "A",
};


console.log(student.fname);
console.log(student.section);

const stName = student.fname;
const Sec = student.section;


// object destructuring

const {section,fname,rollNo,class:Grade} = student;
console.log(section);
console.log(fname);
console.log(rollNo);
console.log(Grade);



const primeList =[2,3,5,7,11,13,17,19,23];
const First_item =primeList[0];
console.log(First_item);

// array destructuring
const [prime1,prime2] =primeList;
console.log(prime1,prime2);


//rest operator

const {address:StudentAddress,phone,batch,...bio} =student;
console.log(bio);

const [prime0,prime4,prime3,...remaining_Prime]=primeList;
console.log(remaining_Prime);

/**function sum (a,b){
    return a+b;
} */

// arrow function

//const sum =(a,b)=>{
//  return a+b;
//};

const sum = (a,b) => a+b;
console.log(sum(7,6));
console.log(sum(13,23));

const square =(num) => num**2;
console.log(square(6));

