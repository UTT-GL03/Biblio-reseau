import { useParams, Link } from 'react-router'
import { useState, useEffect } from 'react'

function DetailsEvenement() {
    const { id } = useParams()
    const titreRecherche = decodeURIComponent(id)

    const [evenement, setEvenement] = useState({})

    useEffect(() => {
      fetch(`http://localhost:5984/biblio-reseau/${id}`)
        .then(x => x.json())
        .then(data => {
            setEvenement(data)
        })

    }, [id])

  if (!evenement) {
    return (
        <main className="container">
            <h3>Événement introuvable</h3>
            <Link to="/">Retour à l'accueil</Link>
        </main>
    )
  }

  const { title, creator, date, lieu, description } = evenement

  return (
    <main className="container">
      <h3>{title}</h3>
      <p>Créateur : {creator}</p>
      <p>Date : {date}</p>
      <p>Lieu : {lieu}</p>
      <p className='content'>Description de l'événement : {description}</p>

      <Link to="/"  className='bouton go-back'>Retour à l'accueil</Link>
    </main>
  )
}

export default DetailsEvenement