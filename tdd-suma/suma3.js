// =============================
//  ETAPA 3 — REFACTORIZACIÓN
// =============================

function sumar(...numeros) {

    if (numeros.some(n => typeof n !== "number")) {
        return null;
    }

    if (numeros.length === 0) {
        return 0;
    }

    return numeros.reduce((acc, n) => acc + n, 0);
}

// ------------------ PRUEBAS (LAS MISMAS) ------------------

let passed = 0;
let failed = 0;

console.log("Test 1: Debe devolver null si algún parámetro no es numérico");
let r1 = sumar("a", 5);
if (r1 === null) { console.log("✔ OK"); passed++; }
else { console.log("❌ FAILED — esperado: null, obtenido:", r1); failed++; }

console.log("\nTest 2: Debe devolver 0 si no se pasó ningún parámetro");
let r2 = sumar();
if (r2 === 0) { console.log("✔ OK"); passed++; }
else { console.log("❌ FAILED — esperado: 0, obtenido:", r2); failed++; }

console.log("\nTest 3: Debe sumar correctamente");
let r3 = sumar(2, 3);
if (r3 === 5) { console.log("✔ OK"); passed++; }
else { console.log("❌ FAILED — esperado: 5, obtenido:", r3); failed++; }

console.log("\nTest 4: Debe sumar cualquier cantidad de números");
let r4 = sumar(1, 2, 3, 4);
if (r4 === 10) { console.log("✔ OK"); passed++; }
else { console.log("❌ FAILED — esperado: 10, obtenido:", r4); failed++; }

console.log("\n----------------------------");
console.log("PASSED:", passed);
console.log("FAILED:", failed);
console.log("TOTAL:", passed + failed);
console.log("----------------------------");
