import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { Container,Grid, Card, CardMedia,CardContent, Typography,Box  } from '@mui/material'
import  NavBar  from '../components/NavBar'
import Slider from "react-slick";

export const PokemonDetails = () =>{
  const { id } = useParams();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    if (!id) return;

    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!pokemon) return <p>Carregando...</p>;

  // Coleta algumas imagens do objeto sprites
  const images = [
    pokemon.sprites.front_default,
    pokemon.sprites.back_default,
    pokemon.sprites.front_shiny,
    pokemon.sprites.back_shiny,
    pokemon.sprites.other["official-artwork"].front_default,
  ].filter(Boolean); // remove null/undefined

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
  };

  return (
    <div>
      <NavBar/>
      <Typography variant="h3" gutterBottom marginLeft="17em">
        {pokemon.name.toUpperCase()}
      </Typography>
      <Grid container spacing={4}>
        {/* Carrossel de imagens */}
        <Grid item xs={12} md={5} lg={4}>
        <Slider
          {...settings}
          className="pokemon-slider" // adiciona uma classe para customizar
        >
          {images.map((img, index) => (
            <Box
              key={index}
              sx={{ display: "flex", justifyContent: "center", p: 2 }}
            >
              <img
                src={img}
                alt={`pokemon-${index}`}
                style={{
                  width: "100%",
                  maxWidth: 300,
                  borderRadius: "8px",
                  boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
                  marginLeft: "800px"
                }}
              />
            </Box>
          ))}
        </Slider>
        </Grid>

        {/* Informações */}
        <Grid item xs={12} md={7} lg={8} marginLeft="50em">
          <Box>
            <Typography variant="body1">Altura: {pokemon.height}</Typography>
            <Typography variant="body1">Peso: {pokemon.weight}</Typography>
            <Typography variant="body1">
              Tipos: {pokemon.types.map((t) => t.type.name).join(", ")}
            </Typography>
            <Typography variant="body1" sx={{ mt: 2 }}>
              Habilidades:{" "}
              {pokemon.abilities.map((a) => a.ability.name).join(", ")}
            </Typography>
          </Box>
        </Grid>
      </Grid>
    </div>
  );
}
