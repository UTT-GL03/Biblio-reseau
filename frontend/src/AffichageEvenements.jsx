import { useState, useEffect } from 'react'
import { Link } from 'react-router'

function AffichageEvenements({limite, titre=true}){
    
    const [evenementsByRow, setEvenementsByRow] = useState([])
    const [nextBookmarkEvent, setNextBookmarkEvent] = useState()
    const [requestedBookmarkEvent, setRequestedBookmarkEvent] = useState()
    
    let now = new Date();
    let current_date = now.toISOString().split('T')[0]

    useEffect(() => {
        fetch('http://localhost:5984/biblio-reseau/_find', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                selector: { objectType:"evenement", date: { "$gte": current_date } },
                sort: [{ date: "asc" }],
                fields: [ "_id", "title", "date", "lieu" ],
                bookmark: requestedBookmarkEvent,
                limit: limite
            })
        })
        .then(x => x.json())
        .then(data => {
            setEvenementsByRow([
                ...evenementsByRow,
                ...Object.values(
                    Object.groupBy(data.docs, (x, i) => Math.floor(i/3))
                )
            ])
            setNextBookmarkEvent(data.bookmark)
        })
    }, [requestedBookmarkEvent])
    
    return (
        <main>
            { titre? (<h1>Tableau d'affichage des évènements</h1>) : ('')}
            <div className='container big-list'>
                {evenementsByRow.map((x, i) =>
                    <div key={i} className="grid headlines">
                        {x.map((doc, j) =>
                            <MiniatureEvenement {...doc} key={j} />
                        )}
                    </div>
                )}
            </div>

            <div className='container'>
                <button type="submit" className="bouton bouton-suivant" onClick={ () => setRequestedBookmarkEvent(nextBookmarkEvent) }>
                    Afficher plus d'évènements
                </button>
            </div>
        </main>
    ) 
}


export function MiniatureEvenement({title, date, lieu, _id}){
    return (
        <div className='headline'>
            <Link to={'/evenements/' + _id}>
                <h3>{title}</h3>
            </Link>
            <p>Date : {date}</p>
            <p>Lieu : {lieu}</p>
        </div>
    )
}

export default AffichageEvenements