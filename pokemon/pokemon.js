
const axios = require('axios');

// Your Discord webhook URL
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;

// Function to get a random Pokémon from PokeAPI
async function getRandomPokemon() {
  // Generate a random number between 1 and 1000
  const randomId = Math.floor(Math.random() * 1000) + 1;

  try {
    // Make a request to PokeAPI for the random Pokémon
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${randomId}`);

    // Extract Pokémon details
    const pokemon = response.data;
    const pokemonName = pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
    const pokemonId = pokemon.id;
    const pokemonTypes = pokemon.types.map(typeInfo => typeInfo.type.name).join(', ');

    // Height conversions
    const pokemonHeight = pokemon.height / 10; // Metres
    const totalInches = pokemonHeight * 39.3701;
    const feet = Math.floor(totalInches / 12);
    const inches = (totalInches % 12).toFixed(1);

    // Weight conversions
    const pokemonWeight = (pokemon.weight / 10).toFixed(1); // Kilograms
    const pokemonWeightLbs = ((pokemon.weight / 10) * 2.20462).toFixed(1); // Pounds

    const officialArtworkUrl = pokemon.sprites.other['official-artwork'].front_default;

    // Create the message payload
    const discordPayload = {
      content: `🎨 Today's Pokémon is **${pokemonName}**!`,
      embeds: [
        {
          title: `Meet ${pokemonName}!`,
          description: `
**Number**: #${pokemonId}
**Type(s)**: ${pokemonTypes}
**Height**: ${pokemonHeight.toFixed(1)} m (${feet}' ${inches}")
**Weight**: ${pokemonWeight} kg (${pokemonWeightLbs} lbs)
          `,
          image: {
            url: officialArtworkUrl,
          },
          color: 0x1e90ff,
        },
      ],
    };

    // Send the message to the Discord webhook
    await axios.post(DISCORD_WEBHOOK_URL, discordPayload);

    console.log(`Notification sent for ${pokemonName} with official artwork and details!`);
  } catch (error) {
    console.error('Error fetching Pokémon or sending webhook:', error.message);
  }
}

// Call the function to get a random Pokémon and send the notification
getRandomPokemon();
