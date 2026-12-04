function arrayTolist(arr){
  let list = {
    value: arr[0],
    rest: null,
  }
  let currentList = list;
  for (let i = 1;i < arr.length;i++){
      currentList.rest = {
      value: arr[i],
      rest: null,
      }
      currentList = currentList.rest
    }
  return list
}
function listToArray(list){
  let arr = []
  if (list.value != undefined) {
      arr.push(list.value)
  } else {
    return undefined
  }
  let currentArray = list.rest
  for (let i = 1;currentArray.rest !== null;i++){
      arr.push(currentArray.value)
      currentArray = currentArray.rest
    }
    if (arr.length === 1) {
      return arr
    }
    arr.push(currentArray.value)
    return arr
}
function prepend(element, list){
  let elementList = {
    value: element,
    rest: list
  }
  return elementList
}
function nth(list, desiredPosition){
  let currentElement = list
  let currentPosition = 0
  for (let i = 1;currentElement.rest !== null;i++){
      if (currentPosition === desiredPosition) {
        return `the number element in the given position is: ${currentElement.value}`    
      }
      currentElement = currentElement.rest
      currentPosition++
    }
  }
console.log(arrayTolist([1, 2, 3, 4, 6, 7, 8]))
console.log(listToArray({ value: 1, rest: { value: 2, rest: { value: 3, rest: { value: 4, rest: null } } } }))
console.log(nth({ value: 1, rest: { value: 2, rest: { value: 3, rest: { value: 4, rest: null } } } }, 10))
console.log(prepend(1, { value: 1, rest: { value: 2, rest: { value: 3, rest: { value: 4, rest: null } } } }))