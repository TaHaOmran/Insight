import { useState } from 'react'
import './App.css'
import { createHascreateHashRouter, hRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import IslamicEtiquette from './Components/IslamicEtiquette/IslamicEtiquette'
import Tajwid from './Components/Tajwid/Tajwid'
import Makharij from './Components/Tajwid/Makharij/Makharij'
import Sifat from './Components/Tajwid/Sifat/Sifat'
import Tafsir from './Components/Tafsir/Tafsir'
import Alnaas from './Components/Tafsir/Alnaas/Alnaas'
import AlIikhlas from './Components/Tafsir/AlIikhlas/AlIikhlas'
import Almasad from './Components/Tafsir/Almasad/Almasad'
import Alfalaq from './Components/Tafsir/Alfalaq/Alfalaq'
import Alnasr from './Components/Tafsir/Alnasr/Alnasr'
import Alkafirun from './Components/Tafsir/Alkafirun/Alkafirun'
import Alkawthar from './Components/Tafsir/Alkawthar/Alkawthar'
import Almaehon from './Components/Tafsir/Almaehon/Almaehon'
import Quraysh from './Components/Tafsir/Quraysh/Quraysh'
import Alfil from './Components/Tafsir/Alfil/Alfil'
import Alhamza from './Components/Tafsir/Alhamza/Alhamza'
import Aleasr from './Components/Tafsir/Aleasr/Aleasr'
import Altakathur from './Components/Tafsir/Altakathur/Altakathur'
import FoodEtiquette from './Components/IslamicEtiquette/FoodEtiquette/FoodEtiquette'
import TalkEtiquette from './Components/IslamicEtiquette/TalkEtiquette/TalkEtiquette'
import MosqueEtiquette from './Components/IslamicEtiquette/MosqueEtiquette/MosqueEtiquette'
import SleepEtiquette from './Components/IslamicEtiquette/SleepEtiquette/SleepEtiquette'
import RoadEtiquette from './Components/IslamicEtiquette/roadEtiquette/roadEtiquette'
import RidingEtiquette from './Components/IslamicEtiquette/ridingEtiquette/ridingEtiquette'
import ClothingEtiquette from './Components/IslamicEtiquette/clothingEtiquette/clothingEtiquette'

function App() {
  const routers = createHashRouter([{
    path: '', element: <Layout />, children: [
      {index: true , element: <Home />},
      {path: 'islamicEtiquette' , element: <IslamicEtiquette />},
      {path: 'tajwid' , element: <Tajwid />},
      {path: 'tajwid/makharij' , element: <Makharij  />},
      {path: 'tajwid/sifat' , element: <Sifat />},
      {path: 'tafsir' , element: <Tafsir />},
      {path: 'tafsir/alnaas' , element: <Alnaas />},
      {path: 'tafsir/alIikhlas' , element: <AlIikhlas />},
      {path: 'tafsir/almasad' , element: <Almasad />},
      {path: 'tafsir/alfalaq' , element: <Alfalaq />},
      {path: 'tafsir/alnasr' , element: <Alnasr />},
      {path: 'tafsir/alkafirun' , element: <Alkafirun />},
      {path: 'tafsir/alkawthar' , element: <Alkawthar />},
      {path: 'tafsir/almaehon' , element: <Almaehon />}, 
      {path: 'tafsir/quraysh' , element: <Quraysh />}, 
      {path: 'tafsir/alfil' , element: <Alfil />}, 
      {path: 'tafsir/alhamza' , element: <Alhamza />}, 
      {path: 'tafsir/aleasr' , element: <Aleasr />}, 
      {path: 'tafsir/altakathur' , element: <Altakathur />}, 
      {path: 'islamicEtiquette/sleepEtiquette' , element: <SleepEtiquette />},
      {path: 'islamicEtiquette/foodEtiquette' , element: <FoodEtiquette />},
      {path: 'islamicEtiquette/talkEtiquette' , element: <TalkEtiquette />},
      {path: 'islamicEtiquette/mosqueEtiquette' , element: <MosqueEtiquette />},
      {path: 'islamicEtiquette/roadEtiquette' , element: <RoadEtiquette />},
      {path: 'islamicEtiquette/ridingEtiquette' , element: <RidingEtiquette />},
      {path: 'islamicEtiquette/clothingEtiquette' , element: <ClothingEtiquette />},
  ]
}])

  return <>
      <RouterProvider router={routers}></RouterProvider>
    </>
}

export default App
