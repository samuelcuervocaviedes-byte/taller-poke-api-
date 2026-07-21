const prompt = require("prompt-sync")();

async function buscarPokemon(nombre) {

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);

    if (!respuesta.ok) {
        console.log("Pokémon no encontrado.");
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

async function compararPokemon(nombre1, nombre2, stat) {

    const pokemon1 = await buscarPokemon(nombre1);
    const pokemon2 = await buscarPokemon(nombre2);

    if (pokemon1 === null || pokemon2 === null) {
        return;
    }

    const valor1 = obtenerStat(pokemon1, stat);
    const valor2 = obtenerStat(pokemon2, stat);

    if (valor1 === null || valor2 === null) {
        console.log("La stat no existe.");
        return;
    }

    if (valor1 > valor2) {
        console.log(`${pokemon1.name} gana con ${valor1}`);
    } else if (valor2 > valor1) {
        console.log(`${pokemon2.name} gana con ${valor2}`);
    } else {
        console.log("Empate.");
    }

}

async function main() {

    const nombre1 = prompt("Primer Pokémon: ");
    const nombre2 = prompt("Segundo Pokémon: ");
    const stat = prompt("Stat (attack, defense, hp, speed...): ");

    await compararPokemon(nombre1, nombre2, stat);

}

main();