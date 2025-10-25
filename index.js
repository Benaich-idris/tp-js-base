/*
//EX3:
function sayHello(name) { 
return `Bonjour ${name}`; 
} 
const sayHelloArrow = (name) => `Bonjour ${name}`; 
    console.log(sayHello("Alice"));
    console.log(sayHelloArrow("Bob"));
    //EX4:
const person = { 
  name: "Sara", 
  sayHello: function () { 
    console.log("Bonjour " + this.name); 
  }, 
  sayHelloArrow: () => { 
    console.log("Bonjour " + person.name); 
  }, 
}; 
 
person.sayHello(); 
person.sayHelloArrow(); 
// IMPORT/EXPORT:
 
import message, { PI, carre } from "./mathutils.js"; 
 
message(); //  Module mathUtils chargé ! 
console.log("PI =", PI); 
console.log("Carré de 5 =", carre(5)); 

//*EX5
const fruits = ["pomme", "banane", "orange"]; 
fruits.push("kiwi"); 
fruits.pop(); 
console.log(fruits); 
//*ex6
const nums = [1, 2, 3, 4, 5]; 
console.log(nums.map(n => n * 2)); 
 
console.log(nums.filter(n => n % 2 === 0)); 
 
console.log(nums.reduce((sum, n) => sum + n, 0)); 
//*ex7
console.log(nums.find(n => n > 3)); 
console.log(nums.some(n => n < 0)); 
console.log(nums.every(n => n > 0)); 
//*ex8
const user = { id: 1, name: "Ali", city: "Rabat" }; 
 
// Déstructuration 
const { name, city } = user; 
console.log(`${name} habite à ${city}`); 
 
// Renommage 
const { name: fullName, ...rest } = user; 
console.log(fullName); 
console.log(rest); 
//ex9
const p = new Promise((resolve) => { 
  setTimeout(() => resolve("Opération terminée !"), 2000); 
}); 
 
p.then(result => console.log(result)); 
//ex10
async function getUsers() { 
  try { 
    const res = await 
fetch("https://jsonplaceholder.typicode.com/users"); 
    const data = await res.json(); 
    console.log(data); 
  } catch (e) { 
    console.error("Erreur :", e.message); 
  } 
} 
 
getUsers(); 
*/
//*ex11
const name = "Nadia"; 
const hour = new Date().getHours(); 
console.log(`Bonjour ${name}, il est ${hour}h`); 

//*ex12
const arr1 = [1, 2]; 
const arr2 = [...arr1, 3, 4]; 
console.log(arr2);
function sum(...numbers) { 
return numbers.reduce((a, b) => a + b, 0); 
} 
console.log(sum(1, 2, 3, 4)); 

//*ex13
const settings = { theme: null }; 
console.log(settings.theme ?? "light"); // light 
const user2 = { profile: { email: "x@y.com" } }; 
console.log(user2.profile?.email); // x@y.com 
console.log(user2.address?.city);  // undefined 

//*ex14
const produits = [
  { nom: "Lait", prix: 10, expiration: "2025-11-10" },
  { nom: "Pain", prix: 5, expiration: "2025-10-20" },
  { nom: "Beurre", prix: 20, expiration: "2025-12-01" },
  { nom: "Yaourt", prix: 7, expiration: "2025-10-24" }
];

const aujourdHui = new Date();
const produitsValides = produits.filter(p => new Date(p.expiration) > aujourdHui);
const total = produitsValides.reduce((somme, p) => somme + p.prix, 0);

console.log("Produits non expirés :");
produitsValides.forEach(p => {
  console.log(`- ${p.nom} (${p.prix} DH) — expire le ${p.expiration}`);
});
console.log(`\n💰 Total à payer : ${total} DH`);

