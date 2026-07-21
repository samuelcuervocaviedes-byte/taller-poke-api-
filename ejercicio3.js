const prompt = require("prompt-sync")();

async function buscarPokemon(nombre) {

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);

    if (!respuesta.ok) {
        console.log("Pokémon no encontrado.");
        return null;
    }

    return await respuesta.json();
}

function mostrarFicha(datos) {

    if (datos === null) {
        console.log("No hay datos para mostrar.");
        return;
    }

    console.log("\n===== FICHA =====");
    console.log("Nombre:", datos.name.toUpperCase());
    console.log("Número:", datos.id);

    let tipos = [];

    for (const tipo of datos.types) {
        tipos.push(tipo.type.name);
    }

    console.log("Tipos:", tipos.join(" / "));
    console.log("Altura:", datos.height * 10, "cm");
    console.log("Peso:", datos.weight / 10, "kg");

    console.log("\nStats:");
    for (const stat of datos.stats) {
        console.log(stat.stat.name + ": " + stat.base_stat);
    }

    console.log("\nHabilidades:");
    for (const habilidad of datos.abilities) {

        if (habilidad.is_hidden) {
            console.log(habilidad.ability.name + " (oculta)");
        } else {
            console.log(habilidad.ability.name);
        }

    }

}

async function main() {

    const nombre = prompt("Nombre del Pokémon: ");

    const pokemon = await buscarPokemon(nombre);

    mostrarFicha(pokemon);

}

main();