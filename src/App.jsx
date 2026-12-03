import { useState } from 'react'
import './App.css'


// constante de programme concerts
const programme = {
  samedi: [
    { id: 1, debut: '15h00', fin: '16h00', artiste: 'Lune Rouge', scene: 'Atlas', style: 'Indie' },
    { id: 2, debut: '15h30', fin: '16h30', artiste: 'Écho Nébula', scene: 'Écho', style: 'Électro' },
    { id: 3, debut: '17h00', fin: '18h00', artiste: 'Milo & June', scene: 'Rivage', style: 'Folk' },
    { id: 4, debut: '17h30', fin: '18h30', artiste: 'Les Orages', scene: 'Atlas', style: 'Rock' },
    { id: 5, debut: '19h00', fin: '20h00', artiste: 'Kobalt', scene: 'Écho', style: 'Techno' },
    { id: 6, debut: '20h00', fin: '21h00', artiste: 'Soleil Noir', scene: 'Rivage', style: 'Soul' },
  ],
  dimanche: [
    { id: 7, debut: '15h00', fin: '16h00', artiste: 'Alba', scene: 'Rivage', style: 'Jazz' },
    { id: 8, debut: '15h30', fin: '16h30', artiste: 'Velours', scene: 'Atlas', style: 'Pop' },
    { id: 9, debut: '17h00', fin: '18h00', artiste: 'Phase 7', scene: 'Écho', style: 'House' },
    { id: 10, debut: '17h30', fin: '18h30', artiste: 'Les Dunes', scene: 'Rivage', style: 'Folk' },
    { id: 11, debut: '19h00', fin: '20h00', artiste: 'Nuit Blanche', scene: 'Atlas', style: 'Rock' },
    { id: 12, debut: '20h00', fin: '21h00', artiste: 'Mirage', scene: 'Écho', style: 'Électro' },
  ],
}

// constante pour les scènes
const scenes = {
  Atlas: { classe: 'atlas', lettre: 'a' },
  Écho: { classe: 'echo', lettre: 'e' },
  Rivage: { classe: 'rivage', lettre: 'r' },
}

// fonction pour afficher et grouper les heures de concerts
function grouperParHeure(concerts) {
  const groupes = []
  concerts.forEach((c) => {
    const existant = groupes.find((g) => g.heure === c.debut && g.heure2 === c.fin)
    if (existant) existant.concerts.push(c)
    else groupes.push({ heure: c.debut, heure2: c.fin, concerts: [c] })
  })
  return groupes
}

// fonction pour afficher les concerts
function Concerts({ concert, choisi, onClick, afficherJour }) {
  const s = scenes[concert.scene]
  return (
    <li className={'concert ' + s.classe + (choisi ? ' choisi' : '')}>
      <span className="lettre" title={'Scène ' + concert.scene}>{s.lettre}</span>
      <div className="infos">
        <strong className="nom">{concert.artiste}</strong>
        <span className="details">
          {afficherJour && afficherJour + ' '}
        Style : {concert.style}
        </span>
        <span className="details">Scéne : {concert.scene}</span>
      </div>
      <button
        type="button"
        className="bouton-choix"
        aria-pressed={choisi}
        aria-label={(choisi ? 'Retirer ' : 'Ajouter ') + concert.artiste}
        onClick={onClick}
      >
        {choisi ? '−' : '+'}
      </button>
    </li>
  )
}

export default function App() {
  const [jour, setJour] = useState('samedi')
  const [page, setPage] = useState('programme')
  const [selection, setSelection] = useState([])

  // fonction pour envoyer le concert dans la sélection
  function basculer(id) {
    if (selection.includes(id)) {
      setSelection(selection.filter((x) => x !== id))
    } else {
      setSelection([...selection, id])
    }
  }

  const groupes = grouperParHeure(programme[jour])
  const maSelection = [
    ...programme.samedi.map((c) => ({ ...c, jour: 'Sam.' })),
    ...programme.dimanche.map((c) => ({ ...c, jour: 'Dim.' })),
  ].filter((c) => selection.includes(c.id))

  return (
    <div className="app">
      <header>
        <h1>Concerts et festivals</h1>
        <p>du 18 au 19 décembre.</p>
      </header>

      <main>
        {page === 'programme' ? (
          <>
            <div className="jours">
              <button
                type="button"
                className={jour === 'samedi' ? 'actif' : ''}
                aria-pressed={jour === 'samedi'}
                onClick={() => setJour('samedi')}
              >
                samedi 18 décembre
              </button>
              <button
                type="button"
                className={jour === 'dimanche' ? 'actif' : ''}
                aria-pressed={jour === 'dimanche'}
                onClick={() => setJour('dimanche')}
              >
                dimanche 19 décembre
              </button>
            </div>

            <div className="legende">
              <span><b className="pastille atlas">a</b>Atlas</span>
              <span><b className="pastille echo">e</b>Écho</span>
              <span><b className="pastille rivage">r</b>Rivage</span>
            </div>

            {groupes.map((g) => (
              <section className="creneau" key={g.heure}>
                <h2>
                  <span>Heure : </span>{g.heure} a {g.heure2}
                  {g.concerts.length > 1 && <small> - {g.concerts.length} concerts en même temps</small>}
                </h2>
                <ul>
                  {g.concerts.map((c) => (
                    <Concerts
                      key={c.id}
                      concert={c}
                      choisi={selection.includes(c.id)}
                      onClick={() => basculer(c.id)}
                    />
                  ))}
                </ul>
              </section>
            ))}
          </>
        ) : (
          <section>
            <h2 className="titre-page">Ma sélection ({selection.length})</h2>
            {maSelection.length === 0 ? (
              <div className="vide">
                <p>Vous n'avez pas de concerts  pour l'instant.</p>
                <button type="button" onClick={() => setPage('programme')}>Choisit un concert.</button>
              </div>
            ) : (
              <ul>
                {maSelection.map((c) => (
                  <Concerts key={c.id} concert={c} choisi={true} afficherJour={c.jour} onClick={() => basculer(c.id)} />
                ))}
              </ul>
            )}
          </section>
        )}
      </main>
      <nav>
        <button
          type="button"
          className={page === 'programme' ? 'actif' : ''}
          aria-current={page === 'programme' ? 'page' : undefined}
          onClick={() => setPage('programme')}
        >
          Programme
        </button>
        <button
          type="button"
          className={page === 'selection' ? 'actif' : ''}
          aria-current={page === 'selection' ? 'page' : undefined}
          onClick={() => setPage('selection')}
        >
          Ma sélection : {selection.length}
        </button>
      </nav>
    </div>
  )
}
