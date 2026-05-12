//9 ის გამრავლების ტაბულა 

let num=9

for( let i=1;i<=10;i++){
     console.log(`${num} x ${i} = ${num * i}`);
}

//დავალება 2
let numbers = [3, 7, 10, 15, 20];
let sum=0;

for (const result of numbers) {
    sum += result;
}
console.log(sum)

//ლუწები
  let done
 let evenNumbers=[];

for (let done of numbers){
    if (done%2===0)
       
    evenNumbers.push(done)
}
 console.log(evenNumbers)
//კენტი
let oddNumbers=[];
for (let done of numbers){
    
    if (done%2===1)
    oddNumbers.push(done)

}
console.log(oddNumbers)

//რიცხვები რომელებიც მეტია 10-ზე
let graterTen=[];
for (let done of numbers){
    if (done>10)  
        graterTen.push(done)
}
console.log(graterTen);

//საშუალო არითმეტიკული
let total = 0;

for (let i = 0; i < numbers.length; i++) {
    total += numbers[i];
}

const average = total/numbers.length;
console.log(average)

// დავალება 3
const words = ["cat", "elephant", "dog", "computer"];
let longestWord ="";

for (let i = 0; i < words.length; i++) {
  if (words[i].length > longestWord.length) {
    longestWord = words[i];
  }
}

console.log(longestWord);

