import './App.css';
import {useEffect, useState} from "react";
import worldMap from "./assets/worldMap.png";
import regionColors from "./helpers/RegionColors.jsx";






function App() {
    const [countries, setCountries] = useState([]);
    const [showMap, setShowMap] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    useEffect(() => {
        async function getCountry() {

            const response = await fetch(
                "https://countries.dev/countries"
            );

            const data = await response.json();
            console.log(countries[0]);
            setCountries(data);
        }

        getCountry();
    }, []);

    function handleChange(event) {
        setSearchTerm(event.target.value);
    }

    function handleSubmit(event) {
        event.preventDefault();
        console.log(searchTerm);
    }








    function handleClick() {
        setShowMap(true);

        console.log(countries);

    }

    return (

        <>
            <div>

                <button
                    style={{backgroundColor: "green"}}
                    type="button" onClick={handleClick}>
                    Toon kaart
                </button>
                {showMap && (<img src={worldMap} alt="World Map"/>)}
            </div>

            <form onSubmit={handleSubmit}>
                <label>search</label>
                <input
                    className="search-input"
                    type="text"
                    value={searchTerm}
                    onChange={handleChange}
                    placeholder="Search by Country..."
                />
                <button
                    className="search-button"
                    type="submit">
                    search
                </button>
            </form>


            <div className="content">

                <h1>world regions</h1>
                <h2>Countries list</h2>


                <ul>
                    {countries
                        .sort((a, b) => b.population - a.population)
                        .map((country) => {
                            console.log(
                                country.name,
                                country.flag,
                                country.region,
                                country.population,
                                regionColors[country.region]
                            );

                            return (
                                <li key={country.cioc}
                                    style={{
                                        color: regionColors[country.region],
                                        width: "40%",
                                        margin: "auto",
                                        border: `1px solid ${regionColors[country.region]}`

                                    }}
                                >
                                    <img
                                        src={country.flags.png}
                                        alt={`Flag of ${country.name}`}
                                        width="30"
                                    />
                                    <h3
                                        style={{color: regionColors[country.region]}}>
                                        {country.flag}-{country.name}- is situated in {country.region} It has a population
                                        of {(country.population / 1000000).toFixed(0)} million people and is part of {country.region}
                                    </h3>

                                </li>

                            );

                        })}
                </ul>
            </div>
            <div className="search-container">
                <ul>
                    {countries
                        .filter((country) =>
                            country.name
                            .toLowerCase()
                            .includes(searchTerm.toLowerCase())
                        )
                        .map((country) => (
                                <li key={country.name}
                                    style={{
                                        color: country.color,
                                        margin: "auto",
                                        border: `1px solid ${country.color}`

                                    }}
                                >
                                    <h3>
                                        {country.name} - has a population of {(country.population / 1000000).toFixed(0)} million. people and is part of {country.region}
                                    </h3>
                                </li>

                        ))}
                </ul>

            </div>

        </>

    );
}
    export default App;




