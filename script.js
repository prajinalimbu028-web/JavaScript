console.log("This is javascript loops.");

let a = 1;

for (let i = 0; i < 100; i++) {
    console.log(a + i);
}

let obj = {
    name: "Dweep",
    role: "learner",
}

for (const key in obj) {
    console.log(key)
    
}

for (const c in "Dweep") {
    console.log(c)
}

let i = 10;
while (i<6) {
    console.log(i)
    i++;
}


do {
    console.log(i)
    i++;
} while (i<6);

function nice(name) {
    console.log("Hey " + name + " you are nice!")
    console.log("Hey " + name + " you are good!")
    console.log("Hey " + name + " your tshirt is nice!")
    console.log("Hey " + name + " your learning good thing!")
}

function sum(a, b) {
    console.log(a+b)
}
nice("Dweep")
