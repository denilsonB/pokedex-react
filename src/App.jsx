import { useState } from 'react'
import './App.css'
import { Home } from './pages/Home'
import { BrowserRouter, Route, Routes } from "react-router";
import { PokemonDetails } from './pages/PokemonDetails';

function App() {
  return (
      <BrowserRouter>
      <Routes>
      <Route >
        <Route index element={<Home/>}/>
        <Route path="/details/:id" element={<PokemonDetails/>}/>
      </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
