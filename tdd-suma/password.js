const validarPassword = (password) => {

}

let passedTests = 0;
let failedTests = 0;
let totalTests = 4;

// 1: contraseña muy corta
console.log("Test 1: Debe fallar si tiene menos de 6 caracteres");
let result1 = validarPassword("abc");
if (result1 === false) {
    console.log("Test 1: Success");
    passedTests++;
} else {
    console.log("Test 1: ❌ Failed. Expected false but got", result1);
    failedTests++;
}

// 2: contraseña vacía
console.log("\nTest 2: Debe fallar si es null o vacía");
let result2 = validarPassword("");
if (result2 === false) {
    console.log("Test 2: Success");
    passedTests++;
} else {
    console.log("Test 2: ❌ Failed. Expected false but got", result2);
    failedTests++;
}

// 3: no contiene números
console.log("\nTest 3: Debe fallar si no contiene números");
let result3 = validarPassword("abcdef");
if (result3 === false) {
    console.log("Test 3: Success");
    passedTests++;
} else {
    console.log("Test 3: ❌ Failed. Expected false but got", result3);
    failedTests++;
}

// 4: contraseña válida
console.log("\nTest 4: Debe ser válida si cumple todo");
let result4 = validarPassword("abc123");
if (result4 === true) {
    console.log("Test 4: Success");
    passedTests++;
} else {
    console.log("Test 4: ❌ Failed. Expected true but got", result4);
    failedTests++;
}

console.log("\n---------------------");
console.log("Passed:", passedTests);
console.log("Failed:", failedTests);
console.log("Total:", totalTests);
