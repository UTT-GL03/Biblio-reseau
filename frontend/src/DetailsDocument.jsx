import { useParams, Link } from 'react-router'
import { useState, useEffect } from 'react'

function DetailsDocument() {
    const {id} = useParams()
    const [document, setDocument] = useState({tags : []})

    useEffect(() => {
      fetch(`http://localhost:5984/biblio-reseau/${id}`)
        .then(x => x.json())
        .then(data => {
            setDocument(data)
        })

    }, [id])

  	const {title, creator, issued, added, content, editeur, disponibility, identifiant, type, tags, langue} = document

  	return (
		<main className="container document">
            <h3>{title}</h3>
            <p>Auteur : {creator}</p>
            <p>Type : {type}</p>
            <p>Langue : {langue}</p>
            <p className='date'>Date de parution : {issued}</p>
            <p className='date'>Date d'ajout : {added}</p>
            <p>Edité par : {editeur}</p>
            <p>Disponibilité : {disponibility}</p>
            <p>Identifiant : {identifiant}</p>
            <div className="tags">
                {tags ? tags.map((t, i) => (
                    <span className="tag" key={i}>
                        {t}
                    </span>
                )) : ""}
            </div>
            <div className='content'>{content}</div>

            <Link to="/" className='bouton go-back'>Retour à l'accueil</Link>
		</main>	
  	)
}

export default DetailsDocument
   