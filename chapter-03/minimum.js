function min(arg1, arg2) {
    if (arg2 - arg1 > 0) {
        return arg1
    } else if (arg2 - arg1 < 0) {
        return arg2
    } else if (arg2 == arg1) {
        return arg1
    }
}
