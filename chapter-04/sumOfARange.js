function range(start, end, step){
  let rangeArray = [];
  let i = start
  let e = end
  if (step === undefined) {
  while (i <= e){
    rangeArray.push(i)
    i++
  }
} else if (step != undefined && step > 0) {
  while (i <= e){
  rangeArray.push(i)
  i += step
}  
} else {
  while (e <= i){
  rangeArray.push(i)
  i += step  
}
}
return rangeArray;
}
function sum(arr){
let sumArray = arr.reduce((accumulator, current) => accumulator + current, 0)
return sumArray
}