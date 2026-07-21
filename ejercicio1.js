const prompt = require("prompt-sync")();

async function explorar() {

    const nombre = prompt("Ingrese el nombre del Pokémon: ");

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);

    console.log("Status:", respuesta.status);

    const datos = await respuesta.json();

    console.log(datos);

    console.log("\nTipos:");
    for (const tipo of datos.types) {
        console.log(tipo.type.name);
    }

    console.log("\nStats:");
    for (const stat of datos.stats) {
        console.log(stat.stat.name + ": " + stat.base_stat);
    }

    console.log("\nHabilidades:");
    for (const habilidad of datos.abilities) {
        console.log(habilidad.ability.name);
    }

}

explorar();
