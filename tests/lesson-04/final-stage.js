for (let i = 1; i <= 100; i++) {
    for (x = 1; x <= 100; x++) {
        if (x >= i) {
            let sumTwoNumberDevide17 = i + x;
            if (sumTwoNumberDevide17 % 17 === 0) {
                console.log(`(${i} , ${x}) = ${sumTwoNumberDevide17}`);
            }
        }
    }
}