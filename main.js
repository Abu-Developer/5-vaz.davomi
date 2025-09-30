//1-misol
/*let num = Number(prompt("3 xonali son kiriting: "));
let a = Math.floor(num / 100);          
let b = Math.floor((num / 10) % 10);    
let c = Math.floor(num % 10);           

let sum = a + c;                        
let farq = sum - b;                     

console.log("1 va 3-raqam yig‘indisi:", sum);
console.log("2-raqam:", b);
console.log("Farq:", farq);*/

//2-m
/*let num = Number(prompt("Son kiriting: "));
let sum = 0;

for (let i = 1; i <= num; i++) {
    if (num % i == 0) {
        sum = sum + i;
    }
}
console.log("Yig'indi:", sum);*/


//3-misol
/*let arr = [true, "Salom", 23, undefined];

for (let i = 0; i < arr.length; i++) {
  if (typeof arr[i] === "string") {
    arr[i] = null;
  }
}
console.log(arr);*/


//4-misol
/*let arr = [2,3,4,52,222,3,4,53,2,23,43,2];

for (let i = 0; i < arr.length; i++) {
  if (max=Math.max(...arr)) {
    arr[i] = max;
  }
}
console.log(max);*/


//5-misol
/*let arr = [54,32,76,12,26];
let sum=0;
for (let i = 0; i < arr.length; i++) {
  sum+=arr[i];
}
console.log(sum);*/


//6-m
/*let arr = [1,2,3,4,5,6,7,8,9,10];

for (let i = 0; i < arr.length; i++) {
  if (arr[i]%2==0) {
    arr[i]=0;
  }
}
console.log(arr);*/


//8-mis

/*let arr = ["Nuriddin", "Shaxboz", "Adham", "Suxrob"];
let ism = prompt("Ism kiriting:");
if (arr.includes(ism)) {
  console.log("Bor ");
} else {
  console.log("Yo‘q ");
*/

//9-mis
/*let name = prompt("Ism kiriting:");

let arr = [
  {
    id: 1,
    age: 20,
    name: "Nuriddin",
    gmail: "nuriddin@gmat1.com"
  },
  {
    id: 2,
    age: 15,
    name: "Komiljon",
    gmail: "komiljon@gmail.com"
  },
  {
    id: 3,
    age: 25,
    name: "Izzatbek",
    gmail: "izzatbek@gmail.com"
  }
];

let find = false;

for (let i = 0; i < arr.length; i++) {
  if (arr[i].name === name) {
    console.log("ID:", arr[i].id);
    console.log("Ism:", arr[i].name);
    console.log("Yosh:", arr[i].age);
    console.log("Email:", arr[i].gmail);
    find = true;
    break;
  }
}

if (!find) {
  console.log("Bunday ism topilmadi ");
}*/

// 12-masala
/*var arr = [23, 45, 32, 12, 55, 7, 8];

 for (var i = 0; i < arr.length; i++) {
   if (arr[i] % 2 != 0) {
     console.log(arr[i]);
   }
 }*/





   // masala 2

// let arr = [3,4,3,2,3,4,5,6,3,5,6,7,8,9,5,4,3];

// let result = [];

// for (let i = 0; i < arr.length; i++) {
//   if (!result.includes(arr[i])) {
//     result.push(arr[i]);
//   }
// }

// console.log(result);



// masala 3
// let arr = [22, 112, 3, 4, 222, 123, 43];

// let maxNum = arr[0];

// for (let i = 1; i < arr.length; i++) {
//   if (arr[i] > maxNum) {
//     maxNum = arr[i];
//   }
// }

// arr.unshiftnu(maxNum);

// console.log(arr);