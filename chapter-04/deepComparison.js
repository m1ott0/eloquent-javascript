function deepEqual(value1, value2){
  if (typeof value1 === "object" && typeof value2 === "object" && value1 !== null && value2 !== null) {
    let value1Keys = Object.keys(value1).join('')
    let value2Keys = Object.keys(value2).join('')
    let value1Values = Object.values(value1).join('')
    let value2Values = Object.values(value2).join('')
    if (value1Keys === value2Keys && value1Values === value2Values){
      return true;
    } else{
      return false;
    }
  } else {
    if (value1 === value2) {
      return true
    } else {
      return false
    }
  }
}
console.log(deepEqual({
  value: 1,
  rest: {
    value: 2,
    rest: {
      value: 3,
      rest: null
    }
  }
}, {
  value: 1,
  rest: {
    value: 2,
    rest: {
      value: 3,
      rest: null
    }
  }
}))
console.log(deepEqual(null, 0))
console.log(deepEqual(null, {
  value: 1,
  rest: {
    value: 2,
    rest: {
      value: 3,
      rest: null
    }
  }
}))