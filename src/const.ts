const x = 1;

function test() {
    const x = 2;

    if (true) {
        const y = 3;
    }

    console.log(x);
}


test(); 


console.log(x); // 1

