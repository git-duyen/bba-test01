let dem = 0;
for (let i = 1; i <= 100; i++) {
    for (let x = 1; x <= 100; x++) {
        if (x >= i) {
            let sumTwoNumberDevide17 = i + x;
            if (sumTwoNumberDevide17 % 17 === 0) {
                console.log(`(${i} , ${x}) = ${sumTwoNumberDevide17}`);
                dem ++;
            }
        }
    }
}
console.log(`Co tổng ${dem} cap`);

// let count = 0;
// for (let i = 1; i <= 100; i++) {
//     for (let x = i; x <= 100; x++) { // Thêm 'let', đặt x bắt đầu từ i thay vì dùng if(x >= i)
//         if ((i + x) % 17 === 0) {
//             console.log(`(${i}, ${x})`);
//             count++;
//         }
//     }
// }
// console.log(`Tổng cộng: ${count} cặp`);