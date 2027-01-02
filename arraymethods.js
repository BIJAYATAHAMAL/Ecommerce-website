
/**
 * Map
 * Filter
 * Find
 * Includes
 * Some
 * Every
 * Sort
 * Reduce
 */


const list=[1,2,3,4,5,6,65,34,23,67,86,98,65,23,7890,334];



/**const doubleList    =   [];
for(let i=0;i<list.length;i++){
    const   doubledValue =   list[i]*2;
    doubleList.push(doubledValue);
}

console.log(doubleList); */

/**
 * map : array.map() =>array
 * [a,b,c]=>map=>[x,y,z]
 * 
 */


/**const dblList =list.map(function (num){
    return num*2;
} 
);*/

const dblList =list.map((num)=>num*2);

console.log(dblList);


/**
 * filter: array.filter() =>array
 * [a,b,c,a,a,b,c]=>filter(a)=>[b,c,b,c]
 * 
 */

const aboveHundred = [];
for (i=0;i<list.length;i++){
    if (list[i]>=100){
        aboveHundred.push(list[i]);
    }
}

console.log(aboveHundred);

const filteredList=list.filter((num)=>num>40);//num>100?true:false;
console.log(filteredList);

/**
 * find: array.find() =>value
 * [a,b,c,a,a,b,c]=>fid(a)=>a
 */
//json placeholder -website

const posts = [
  { id: 1, title: "The walking dead", year: 2005 },
  { id: 2, title: "Avengers", year: 2012 },
  { id: 3, title: "Imitation game", year: 2015 },
  { id: 4, title: "Sherlock Holmes", year: 2006 },
  { id: 5, title: "Forest gump", year: 1998 },
];

//find movie by id where id=3

const foundItem =posts.find((item)=>{
    return item.id==2;
});

console.log(foundItem);


// sort :insertion sort
// asc=a-b,desc=b-a

list.sort((a,b)=>a-b);
console.log(list);

posts.sort((a,b)=>a.year-b.year);
console.log(posts);

posts.sort((a,b)=>a.title.localeCompare(b.title));
console.log(posts);

/** 
 * includes : array.includes (value)=> boolean
 * some : array.some (()=>condition) =>boolean
 * every :array.every (()=>condition) =>boolean
*/ 

const values=[7,90,12,34,54,76,88,74];

// includes 

console.log(values.includes(7));

// some : one condition meets return true ,like OR gate
console.log(values.some((item)=>item%2==0));

// every : every condition meets return true ,like AND gate

console.log(values.every((item)=>item/2==0));

// join

console.log(values.join(","));

//flat 

const nestedlist =[1,[2,3],4,[4,55,67]];
console.log(nestedlist.flat(2));

