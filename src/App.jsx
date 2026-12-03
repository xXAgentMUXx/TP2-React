import { useState, useEffect } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const concerts_Samedi = [
  {id: 1, horaire:"15h00-16h00", scene: "Atlas", artist: "Lune Rouge", style: "Indie"},
  {id: 2, horaire:"15h30-16h30", scene: "Echo", artist: "Nébula", style:"Electro"},
  {id: 3, horaire:"17h00-18h00", scene: "Rivage", artist: "Milo & June", style: "Folk"},
  {id: 4, horaire:"17h30-18h30", scene: "Atlas", artist: "Les orages", style: "Rock"},
  {id: 5, horaire:"19h00-20h00", scene: "Echo", artist: "Kobalt", style: "Techno"},
  {id: 6, horaire:"20h00-21h00", scene: "Rivage", artist: "Soleil Noir", style: "Soul"},
]

const concerts_Dimanche = [
  {id: 1, horaire:"15h00-16h00", scene: "Rivage", artist: "Alba", style: "Jazz"},
  {id: 2, horaire:"15h30-16h30", scene: "Atlas", artist: "Velours", style:"Pop"},
  {id: 3, horaire:"17h00-18h00", scene: "Echo", artist: "Phase 7", style: "House"},
  {id: 4, horaire:"17h30-18h30", scene: "Rivage", artist: "Les Dunes", style: "Folk"},
  {id: 5, horaire:"19h00-20h00", scene: "Atlas", artist: "Nuit blanche", style: "ROck"},
  {id: 6, horaire:"20h00-21h00", scene: "Echo", artist: "Mirage", style: "Electro"},
]

const PAR_PAGE = 6

function App() {
  const [recherche, setRecherche] = useState('')
  const [chargement, setChargement] = useState(true)
  const lignes = liste.slice((pageCourante - 1) * PAR_PAGE, pageCourante * PAR_PAGE)


  useEffect(() => {
    const timer = setTimeout(() => setChargement(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="app">
      <h1>Tableaux de concerts :</h1>
      <div className="Outils" role="group" aria-label="Recherche et filtres">
        <input
          id="champ-recherche"
          type="search"
          aria-label="Rechercher un équipement"
          placeholder="Rechercher un équipement…"
          value={recherche}
          onChange={(e) => {
            setRecherche(e.target.value)
          }}
          />
      </div>
      <h2>Concert globales :</h2>
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Horaire</th>
              <th>Scene</th>
              <th>Artiste</th>
              <th>Style</th>
            </tr>
          </thead>
          <tbody>
          {!chargement && lignes.map((e) => (
            <tr key={e.id}>
            <td>{e.horaire}</td>
            <td>{e.scene}</td>
            <td>{e.artist}</td>
            <td>{e.style}</td>
            </tr>
          ))}
          </tbody>
          </table>
      </div>
    </div>
  )
}

export default App
