// -- Problem solving total -10 Problem

// problem #01 Reverse a String
const reverseStr = function (str) {
  return str.split('').reverse().join('')
}

console.log(reverseStr('Hello'))

// Problem #02 Count vowels in a string
let count = [];
const countVowels = function (str) {
  const vowels = "aeiou";
  for(let char of str){
    if(vowels.includes(char.toLowerCase())){
      count++
    }
  }
  return count
}
console.log(countVowels('Hello jAvAScript'))

