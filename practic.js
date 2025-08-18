const maxNumberCheck = (array) => {
  let maxNum = 0
  for (let num of array) {
    if(num > maxNum) {
      maxNum = num
    }
  }
 return maxNum;
}
const number = [1, 2, 3, 4, 5, 6, 9, 1, 2, 5, 4];

console.log(maxNumberCheck(number))
