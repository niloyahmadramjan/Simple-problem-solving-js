// -- Problem solving total -10 Problem

// problem #01 Reverse a String
const reverseStr = function (str) {
  return str.split('').reverse().join('')
}

// console.log(reverseStr('Hello'))

// Problem #02 Count vowels in a string
const countVowels = function (str) {
  let count = ''
  const vowels = 'aeiou'
  for (let char of str) {
    if (vowels.includes(char.toLowerCase())) {
      count++
    }
  }
  return count
}
// console.log(countVowels('Hello jAvAScript'))

// problem #03 Check for Palindrome
const checkPalindrome = (str) => {
  const revStr = str.split('').reverse().join('')
  return revStr === str ? true : false
}

// console.log(checkPalindrome('madam'))

// problem #4 Find the Maximum Number
const checkMaxNum = (arrayNum) => {
  return Math.max(...arrayNum)
}

const number = [1, 2, 4, 54, 76, 8, 54, 2, 5]
// console.log(checkMaxNum(number))

// problem #5 Remove Duplicates from an Array

const remDupNum = (array) => {
  const uniq = [...new Set(array)]
  return uniq
}

// console.log(remDupNum([1, 1, 1, 1, 1, 2, 2, 2]))

// problem #6 Sum of All Numbers in an Array
const sumOfNum = (number) => {
  let totalSum = 0
  for (let i = 0; i < number.length; i++) {
    totalSum += number[i]
  }
  return totalSum
}
// console.log(sumOfNum([1, 2, 3, 4, 5]))

// problem #7 Find Even Numbers in an Array

const findEvenNum = (array) => {
  let everNum = []
  for (let num of array) {
    num % 2 === 0 ? everNum.push(num) : ''
  }
  return everNum
}
const number1 = [2, 3, 4, 5, 6, 7, 8, 2]
// console.log(findEvenNum(number1))

// problem #8 Capitalize First Letter of Each Word
const firstCharUpercase = (str) => {
  const strUp = str
    .split(' ') // split into words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize first letter
    .join(' ') // join back into sentence
  console.log(strUp)
}

// firstCharUpercase('hello world')

// Problem #9 Find the Factorial of a Number

const factorialNum = (num) => {
  let result = 1
  for (let i = 1; i <= num; i++) {
    result *= i
  }
  return result
}
// console.log(factorialNum(5))

// Problem #10 PingPong Challenge

const pingPong = (num) => {
  for (let i = 1; i <= num; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log('PingPong')
    } else if (i % 3 === 0) {
      console.log('Ping')
    } else if (i % 5 === 0) {
      console.log('pong')
    } else {
      console.log(i)
    }
  }
}

pingPong(20)
