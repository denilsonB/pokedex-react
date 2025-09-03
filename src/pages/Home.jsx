import React, { useEffect, useState } from 'react'
import  NavBar  from '../components/NavBar'
import  PokemonCard  from '../components/PokemonCard'
import { Container,Grid } from '@mui/material'
import axios from 'axios'
import { Skeletons } from '../components/Skeletons'


export const Home = () => {
  const [pokemons,setPokemons] = useState([])
  useEffect(() => {
    getPokemons();
  },[]);

  const getPokemons = () => {
      var endpoits = [];
      for (var i=1; i<=50 ;i++) {
        endpoits.push(`https://pokeapi.co/api/v2/pokemon/${i}/`);
      }
      axios.all(endpoits.map((endpoint) => axios.get(endpoint))).then((res) => setPokemons(res));
    }

    const pokemonSearch = (name) => {
      var filteredPokemons = [];
      if (name===""){
        getPokemons();
      }
      for(var i in pokemons) {
        if(pokemons[i].data.name.includes(name)) {
          filteredPokemons.push(pokemons[i])
        }
      }
      setPokemons(filteredPokemons)
    }

  return (
    <div>
      <NavBar pokemonSearch={pokemonSearch}/>
      <Container maxWidth="false">
        <Grid container spacing={2}>
          {pokemons.length == 0 ? <Skeletons/> : 
            pokemons.map((pokemon,key) => 
              <Grid size={{ xs: 12, sm: 6, md: 2 }} key={key}>
                <PokemonCard id= {pokemon.data.id} name={pokemon.data.name} image={pokemon.data.sprites.front_default} types={pokemon.data.types}/>
              </Grid>
            )       
          }

        </Grid>
      </Container>
    </div>
  )
}