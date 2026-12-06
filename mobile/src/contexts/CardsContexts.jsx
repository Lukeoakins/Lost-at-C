import React, {createContext, useState, useEffect, useContext} from 'react'

const CardContext = createContext()

export function CardProvider ({ children }) {

    const [cards, setCards] = useState([])
    // console.log('CardProvider rendered');

    useEffect(() => {
        // console.log('CardProvider mounted - fetching data');
        async function fetchInfo() {
            try{
                const response = await fetch('https://lost-at-c.onrender.com/activities')
                const cardInfoData = await response.json()
                // console.log(
                //     'API activity IDs:',
                //     cardInfoData.activities.map(event => event.activity_id)
                //     );
                // console.log(cardInfoData);
                setCards(cardInfoData.activities)
            } catch (error) {
                console.log(error)
            }
        }
        fetchInfo()
    }, [])

    return (
        <CardContext.Provider value={{ cards, setCards}}>
            {children}
        </CardContext.Provider>
  )
}

export const useCard = () => useContext(CardContext)