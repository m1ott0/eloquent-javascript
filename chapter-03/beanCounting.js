function countChar(str, char) {
    const strLength = str.length;
    const choosedChar = char.toString();
    let charCounter = 0;
    for (let i = 0; i < strLength; i++) {
        if (str[i] === choosedChar) {
            charCounter += 1;
    } 
    }
    return charCounter;
}
