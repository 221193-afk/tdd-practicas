// ETAPA 1: ESCRIBIR PRUEBAS FALLIDAS
// AÚN NO IMPLEMENTAMOS LA FUNCIÓN

function sumar() {

}

// ------------------ PRUEBAS ------------------

let passed = 0;
let failed = 0;

// 1️⃣ La función debe devolver null si algún parámetro no es numérico
console.log("Test 1: Debe devolver null si algún parámetro no es numérico");
let r1 = sumar("a", 5);
if (r1 === null) {
    console.log("✔ OK");
    passed++;
} else {
    console.log("❌ FAILED — esperado: null, obtenido:", r1);
    failed++;
}

// 2️⃣ La función debe devolver 0 si no se pasó ningún parámetro
console.log("\nTest 2: Debe devolver 0 si no se pasó ningún parámetro");
let r2 = sumar();
if (r2 === 0) {
    console.log("✔ OK");
    passed++;
} else {
    console.log("❌ FAILED — esperado: 0, obtenido:", r2);
    failed++;
}

// 3️⃣ La función debe sumar correctamente dos números
console.log("\nTest 3: Debe sumar correctamente");
let r3 = sumar(2, 3);
if (r3 === 5) {
    console.log("✔ OK");
    passed++;
} else {
    console.log("❌ FAILED — esperado: 5, obtenido:", r3);
    failed++;
}

// 4️⃣ La función debe sumar cualquier cantidad de números
console.log("\nTest 4: Debe sumar cualquier cantidad de números");
let r4 = sumar(1, 2, 3, 4);
if (r4 === 10) {
    console.log("✔ OK");
    passed++;
} else {
    console.log("❌ FAILED — esperado: 10, obtenido:", r4);
    failed++;
}

// ------------------ RESUMEN ------------------
console.log("\n----------------------------");
console.log("PASSED:", passed);
console.log("FAILED:", failed);
console.log("TOTAL:", passed + failed);
console.log("----------------------------");
