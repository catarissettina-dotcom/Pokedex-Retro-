const searchBtn = document.getElementById('searchBtn');
const pokemonInput = document.getElementById('pokemonInput');
const pokemonCard = document.getElementById('pokemonCard');

searchBtn.addEventListener('click', () => {
    const name = pokemonInput.value.toLowerCase().trim();
    
    if (name === "") return;

    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
        .then(response => {
            if (!response.ok) throw new Error("Pokémon no encontrado :(");
            return response.json();
        })
        .then(data => {
        
            const name = data.name.toUpperCase();
            const imageUrl = data.sprites.front_default;
            const types = data.types.map(t => t.type.name).join(', ');

            pokemonCard.innerHTML = `
                <h2>${name}</h2>
                <img src="${imageUrl}" alt="${name}">
                <p><strong>Tipo:</strong> ${types}</p>
            `;
        })
        .catch(error => {
         
            pokemonCard.innerHTML = `<p style="color: red;">${error.message}</p>`;
        });
});
