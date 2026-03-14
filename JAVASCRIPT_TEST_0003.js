for (let row = 0; row < 6; row++) {
    let line = "";
    for (let col = 0; col <= row; col++) {
        let value = (row + col) % 2 === 0 ? 1 : 0;
        if (col === 0) {
            line += value;
        } else {
            line += " " + value;
        }
    }
    console.log(line);
}