import { useState, useEffect } from 'react'
import { Link } from 'react-router'

function AffichageDocuments({limite, titre=true}){

    const [documentsByRow, setDocumentsByRow] = useState([])
    const [nextBookmarkDoc, setNextBookmarkDoc] = useState()
    const [requestedBookmarkDoc, setRequestedBookmarkDoc] = useState()

    useEffect(() => {
        fetch('http://localhost:5984/biblio-reseau/_find', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                selector: { objectType:"document" },
                sort: [{ added: "desc" }],
                fields: [ "_id", "title", "creator", "type", "tags" ],
                bookmark: requestedBookmarkDoc,
                limit: limite
            })
        })
        .then(x => x.json())
        .then(data => {
            setDocumentsByRow([
                ...documentsByRow,
                ...Object.values(
                    Object.groupBy(data.docs, (x, i) => Math.floor(i/3))
                )
            ])
            setNextBookmarkDoc(data.bookmark)
        })
    }, [requestedBookmarkDoc])

    return (
        <main>
            { titre? (<h1>Tableau d'affichage des documents</h1>) : ('')}
            <div className='container big-list'>
                {documentsByRow.map((x, i) =>
                    <div key={i} className="grid headlines">
                        {x.map((doc, j) =>
                            <MiniatureDocument {...doc} key={j} />
                        )}
                    </div>
                )}
            </div>

            <div className='container'>
                <button type="submit" className="bouton bouton-suivant" onClick={ () => setRequestedBookmarkDoc(nextBookmarkDoc) }>
                    Afficher plus de documents
                </button>
            </div>
        </main>
    ) 
}


export function MiniatureDocument({title, creator, type, tags, _id}) {
    return (
        <div className='headline'>
    
            <Link to={'/documents/' + _id}>
                <h3>{title}</h3>
            </Link>
            <p>Auteur : {creator}</p>
            <p>Type : {type}</p>
            <div className="tags">
                {tags ? tags.map((t, i) => (
                    <span className="tag" key={i}>
                        {t}
                    </span>
                )) : ""}
            </div>
        </div>
    )
}

export default AffichageDocuments