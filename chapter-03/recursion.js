function oddOrEven(N) {
    const evenNumber = 0
    const oddNumber = 1
    const absoluteNumber = Math.abs(N)
    function isEven(number){
        if (number == 0) {
            return true
        } else if (number == 1) {
            return false
        } else {
            return isEven(number - 2)
        }
    }
    return isEven(absoluteNumber)
}
