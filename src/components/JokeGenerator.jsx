import React,{useState} from 'react'

const JokeGenerator = () => {
    const[joke,setJoke] = useState(' ');

    const getData = async() => {
        const response = await fetch('https://sv443.net/jokeapi/v2/joke/Programming?type=single');

        const data= await response.json();
        setJoke(data.joke);
    }

    return (
        <div>
           <h1>Joke Generator</h1>
           <button onClick={getData}>Click Here</button>
           <div className='joke-card'>{joke}</div>
        </div>
    )
}
export default JokeGenerator