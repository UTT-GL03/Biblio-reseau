import { useState, useEffect } from 'react'
import {MiniatureEvenement} from './AffichageEvenements'
import {MiniatureDocument} from './AffichageDocuments'
import loupeURL from '../assets/icons8-search.svg'

function Recherche({type='document', sortField="added", order="desc"}) {
    const [answersByRow, setAnswersByRow] = useState([])
    const [nextBookmark, setNextBookmark] = useState()
    const [requestedBookmark, setRequestedBookmark] = useState()
    const [searchParams, setSearchParams] = useState({
        typeSelected : type,
        sortField : sortField,
        sortOrder : order,
        searchVal : ".*.*",
        type: "Tous",
        disponibility: "Tous",
        langue: "Tous",
        lieu: "Tous",
        futurPasse: "Tous"
    })
    const [currentShownSelectedFields, setCurrentShownSelectedFields] = useState({
        sortField : sortField,
        typeSelected : type,
        sortOrder : order,
        searchVal : ".*.*",
        type: "Tous",
        disponibility: "Tous",
        langue: "Tous",
        lieu: "Tous",
        futurPasse: "Tous"
    })

    const fields = {
        "document" : [ "_id", "title", "creator", "type", "tags" ],
        "evenement" : [ "_id", "title", "date", "lieu" ]
    }

    useEffect(() => {
        let or_fields = (searchParams.typeSelected=="document")?
            [
                { "title": { $regex: searchParams.searchVal } },
                { "creator": { $regex: searchParams.searchVal } },
                { "tags": { $elemMatch: { $regex: searchParams.searchVal } } }
            ]:[
                { "title": { $regex: searchParams.searchVal } },
                { "lieu": { $regex: searchParams.searchVal } }
            ]

        let and_fields = [{ objectType: searchParams.typeSelected }, { $or: or_fields }]
        
        for (let key of ["type", "disponibility", "langue", "lieu", "futurPasse"]) {
            if (searchParams[key] != "Tous") {
                if(key == "futurPasse"){
                    const date = new Date()
                    let annee = date.getFullYear();
                    let mois = ((date.getMonth()+1) > 9)? (date.getMonth()+1) : ("0" + (date.getMonth()+1));
                    let jour = (date.getDate() > 9)? date.getDate() : ("0" + date.getDate());
                    let heure = (date.getHours() > 9)? date.getHours() : ("0" + date.getHours());
                    let minute = (date.getMinutes() > 9)? date.getMinutes() : ("0" + date.getMinutes());
                    var dateFormated = annee + '-' + mois + '-' + jour + ' ' + heure + ':' + minute;
                    (searchParams.futurPasse == "futur")?
                        and_fields.push({ date: { $gte: dateFormated } })
                        :
                        and_fields.push({ date: { $lt: dateFormated } })
                } else {
                    and_fields.push({ [key]: { $eq: searchParams[key] } })
                }
            }
        }

        /* console.log(JSON.stringify({
                selector: { $and: and_fields},
                sort: [{ [searchParams.sortField]: searchParams.sortOrder }],
                fields: fields[searchParams.typeSelected],
                bookmark: requestedBookmark,
                limit: 21
            })) */
        

        fetch('http://localhost:5984/biblio-reseau/_find', {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                selector: { $and: and_fields},
                sort: [{ [searchParams.sortField]: searchParams.sortOrder }],
                fields: fields[searchParams.typeSelected],
                bookmark: requestedBookmark,
                limit: 21
            })
        })
        .then(x => x.json())
        .then(data => {
            setAnswersByRow([
                ...answersByRow,
                ...Object.values(
                    Object.groupBy(data.docs, (x, i) => Math.floor(i/3))
                )
            ])
            setNextBookmark(data.bookmark)
        })
    }, [requestedBookmark, searchParams])
    
    function search() {
        if(JSON.stringify(currentShownSelectedFields) != JSON.stringify(searchParams)) {
            setAnswersByRow([])
            setRequestedBookmark()
            setNextBookmark()
            setSearchParams(currentShownSelectedFields)
        }
    }

    function updateCurrentShownSelectedFields(updatedField, newValue) {
        let newFieldValues = {...currentShownSelectedFields}
        newFieldValues[updatedField] = newValue

        if(updatedField == "typeSelected"){    
            if(newFieldValues.typeSelected == "document"){
                newFieldValues.type = "Tous"
                newFieldValues.disponibility = "Tous"
                newFieldValues.langue = "Tous"
                newFieldValues.lieu = "Tous"
                newFieldValues.futurPasse = "Tous"

                if(!['title', 'creator', 'type', 'issued', 'added'].includes(newFieldValues.sortField)){
                    newFieldValues.sortField = 'added'
                    newFieldValues.sortOrder = 'desc'
                }
            } else {
                newFieldValues.type = "Tous"
                newFieldValues.disponibility = "Tous"
                newFieldValues.langue = "Tous"
                newFieldValues.lieu = "Tous"
                newFieldValues.futurPasse = "futur"

                if(!['title', 'creator', 'lieu', 'date'].includes(newFieldValues.sortField)){
                    newFieldValues.sortField = 'date'
                    newFieldValues.sortOrder = 'asc'
                }
            }
        }

        if(updatedField == "sortField"){
            if(["issued", "added", "date"].includes(newValue)){
                newFieldValues.sortOrder = 'desc'
            } else {
                newFieldValues.sortOrder = 'asc'
            }
        }

        setCurrentShownSelectedFields({...newFieldValues})        
    }

    function SearchForm({typeSelected, sortField, sortOrder}) {
        let typeTab = {
            'document':"Documents", 
            'evenement': "Évènements"
        }
        let champType = <fieldset>
                <legend className='legend-not-shown'> Catégorie </legend>
                <select className="champ-select" id="champ-typeSelected" name="champ-typeSelected" onChange={e => {updateCurrentShownSelectedFields("typeSelected", e.target.value)}}>
                    {Object.keys(typeTab).map((key) => {
                        return (typeSelected == key)?
                            (<option value={key} selected> {typeTab[key]} </option>)
                            :
                            (<option value={key}> {typeTab[key]} </option>)
                    })}
                </select>
            </fieldset>


        let docChamps = {
            'title':"Titre", 
            'creator':"Auteur", 
            'type': "Type", 
            'issued': "Date de publication", 
            'added': "Date d'ajout"
        }
        let eventChamps = {
            'title':"Titre", 
            'creator':"Auteur", 
            'date': "Date", 
            'lieu': "Lieu"
        }
        let fieldTab = (typeSelected === "document")? docChamps : eventChamps
        let champField = <fieldset>
                <legend> Trier par </legend>
                <select className="champ-select" id="champ-sortField" name="champ-sortField" onChange={e => {updateCurrentShownSelectedFields("sortField", e.target.value)}}>
                    {Object.keys(fieldTab).map((key) => {
                        return (sortField == key)?
                            (<option value={key} selected> {fieldTab[key]} </option>)
                            :
                            (<option value={key}> {fieldTab[key]} </option>)
                    })}
                </select>
            </fieldset>

        
        let abcOrders = {
            'asc':"A -> Z", 
            'desc':"Z -> A"
        }
        let numOrders = {
            'desc': (currentShownSelectedFields.futurPasse == "futur")? "Les plus lointains d'abord" : "Les plus récents d'abord", 
            'asc': (currentShownSelectedFields.futurPasse == "futur")? "Les plus proches d'abord" : "Les plus anciens d'abord",
        }
        let orderTab = (["issued", "added", "date"].includes(sortField))? numOrders : abcOrders
        let champOrder = <fieldset>
                    <legend className='legend-not-shown'> Order </legend>
                    <select className="champ-select" id="champ-sortOrder" name="champ-sortOrder" onChange={e => {updateCurrentShownSelectedFields("sortOrder", e.target.value)}}>
                    {Object.keys(orderTab).map((key) => {
                        return (sortOrder == key)?
                            (<option value={key} selected> {orderTab[key]} </option>)
                            :
                            (<option value={key}> {orderTab[key]} </option>)
                    })}
                </select>
            </fieldset>


        let docAutresChamps = {
            type : ["Type de document", {
                'Tous': 'Tous',
                'Livre': "Livre",
                'Presse': "Presse",
                'Musique': "Musique",
                'Film': "Film"
            }],
            disponibility : ["Disponibilité", {
                "Tous" : "Tous",
                'Emprunté': "Empruntés",
                'Disponible': "Disponibles"
            }],
            langue : ["Langue", {
                'Tous': 'Toutes',
                'Français': "Français",
                'Anglais': "Anglais",
                'Espagnol': "Espagnol",
                'Portugais': "Portugais",
                'Russe': "Russe",
                'Grec': "Grec",
                'Italien': "Italien",
                'Queshua': "Queshua"
            }]
        }
        let eventAutresChamps = {
            lieu : ["Lieu", {
                'Tous': 'Tous',
                'Troyes': "Troyes",
                'Bréviandes': "Bréviandes",
                'La Rivière-de-Corps': "La Rivière-de-Corps",
                'La Chapelle Saint-Luc': "La Chapelle Saint-Luc",
                'Pont-Sainte-Marie': "Pont-Sainte-Marie",
                'Buchères': "Buchères",
                'Saint-André-les-Vergers': "Saint-André-les-Vergers",
                'Saint-Parres-aux-Tertres': "Saint-Parres-aux-Tertres",
                'Saint-Germain': "Saint-Germain",
                'Sainte-Savine': "Sainte-Savine",
                'Saint-Julien-Les-Villas': "Saint-Julien-Les-Villas"
            }],
            futurPasse : ["Date", {
                "Tous" : "Tous",
                "futur" : "À venir",
                "passe" : "Passés"
            }]
        }

        let autreTab = (typeSelected === "document")? docAutresChamps : eventAutresChamps
        let autresChamps = <div className='grid champs-autres'>
                {Object.keys(autreTab).map((fieldKey) => {
                    return (
                        <fieldset>
                            <legend> {autreTab[fieldKey][0]} </legend>
                            <select className="champ-select" id={"champ-"+fieldKey} name={"champ-"+fieldKey} onChange={e => {updateCurrentShownSelectedFields(fieldKey, e.target.value)}}>
                                {Object.keys(autreTab[fieldKey][1]).map((key) => {
                                    return (currentShownSelectedFields[fieldKey] == key)?
                                        (<option value={key} selected> {autreTab[fieldKey][1][key]} </option>)
                                        :
                                        (<option value={key}> {autreTab[fieldKey][1][key]} </option>)
                                })}
                            </select>
                        </fieldset>
                    )
                })}
            </div>

        return (
            <div className='container search-form'>
                <div className='grid'>
                    {champType}
                    {champField}
                    {champOrder}
                </div>
                {autresChamps}
            </div>
        )
    }

  	return (
		<main>
            <div className='container recherche'>
                <h1>Rechercher</h1>

                <div className='container'>
                    <input type='text'  id="champ-searchVal" onChange={e => {updateCurrentShownSelectedFields("searchVal", e.target.value)}} onKeyDown={e => {if(e.code === "Enter") search()}} className='champ-recherche'></input>
                    <button onClick={search} className='bouton bouton-recherche'>
                        <img src={loupeURL} alt="Loupe"/>
                    </button>
                </div>

                <SearchForm typeSelected={currentShownSelectedFields.typeSelected} sortOrder={currentShownSelectedFields.sortOrder} sortField={currentShownSelectedFields.sortField}/>
                
            </div>

            <div className='container big-list'>
                { (answersByRow.length > 0) ?
                    answersByRow.map((x, i) =>
                    <div key={i} className="grid headlines">
                        {x.map((doc, j) => {
                            if(doc.tags) {
                                return (<MiniatureDocument {...doc} key={j} />)
                            } else {
                                return (<MiniatureEvenement {...doc} key={j} />)
                            }
                        })}
                    </div>) 
                    : ( 
                        <div className='message'>
                            <h3>Aucun résultat trouvé pour cette recherche</h3>
                        </div>
                    )}
            </div>

            <div className='container'>
                <button type="submit" className="bouton bouton-suivant" onClick={ () => setRequestedBookmark(nextBookmark) }>
                    Afficher plus de réponses
                </button>
            </div>
        </main>
  	)
}



export default Recherche
   