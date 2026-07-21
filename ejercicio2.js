const prompt = require("prompt-sync")();

async function buscarPokemon(nombre) {

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre.toLowerCase()}`);

    if (!respuesta.ok) {
        console.log("Pokémon no encontrado.");
        return null;
    }

    const datos = await respuesta.json();

    return datos;
}

async function main() {

    const nombre = prompt("Nombre del Pokémon: ");

    const pokemon = await buscarPokemon(nombre);

    if (pokemon !== null) {
        console.log("Nombre:", pokemon.name);
        console.log("ID:", pokemon.id);
    }

}

main();