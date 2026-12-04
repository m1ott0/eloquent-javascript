let testArray = [0, 1, 2, 3, 4]
let reversedArray;
function reverseArray(arr){
reversedArray = undefined
let reversed = []
for (let i = 0;i < arr.length; i++){
  reversed.unshift(arr[i])
}
reversedArray = reversed
}
function reverseArrayInPlace(arr){
let reversed = []
for (let i = 0;i < arr.length; i++){
  reversed.unshift(arr[i])
}
return reversed
}

