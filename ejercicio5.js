const prompt = require("prompt-sync")();

async function buscarPokemon(nombre) {

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);

    if (!respuesta.ok) {
        return null;
    }

    return await respuesta.json();
}

function obtenerStat(datos, nombreStat) {

    for (const stat of datos.stats) {

        if (stat.stat.name === nombreStat) {
            return stat.base_stat;
        }

    }

    return null;
}

async function pokemonMasFuerte(listaNombres, stat) {

    let mejorNombre = "";
    let mejorValor = -1;

    for (const nombre of listaNombres) {

        const pokemon = await buscarPokemon(nombre);

        if (pokemon === null) {
            continue;
        }

        const valor = obtenerStat(pokemon, stat);

        if (valor === null) {
            continue;
        }

        if (valor > mejorValor) {
            mejorValor = valor;
            mejorNombre = pokemon.name;
        }

    }

    console.log("\nEl Pokémon más fuerte es:", mejorNombre);
    console.log("Valor de", stat + ":", mejorValor);

    return mejorNombre;

}

async function main() {

    const lista = [];

    for (let i = 1; i <= 6; i++) {

        const nombre = prompt(`Pokémon ${i}: `);

        lista.push(nombre);

    }

    const stat = prompt("Stat para comparar: ");

    await pokemonMasFuerte(lista, stat);

}

main();