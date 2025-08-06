import {useState} from "react";

function City(){

    let [cities, setCities] = useState([
        {
            city: 'Belgrade',
            country: 'Serbia',
            temperature: '28'
        }
    ]);

    let [city, setCity] = useState("");
    let [country, setCountry] = useState("");
    let [temperature, setTemperature] = useState("");

    function addCity(){
        if(city === "" || country === "" || temperature === ""){
            return;
        }
        const newCity = {
            city: city,
            country: country,
            temperature: temperature,
        };

        setCities(currentCities => [
            ...currentCities,
            newCity
        ]);
    }

    return (
        <>

            <div className="border-b border-gray-900/10 pb-12">
                <h2 className="text-base/7 font-semibold text-gray-900">Peodaci o gradu</h2>
                <p className="mt-1 text-sm/6 text-gray-600">Dodaj grad, drzavu i njegovu temperaturu.</p>

                <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
                    <div className="sm:col-span-3">
                        <label htmlFor="first-name" className="block text-sm/6 font-medium text-gray-900">
                            Grad
                        </label>
                        <div className="mt-2">
                            <input
                                onInput={e => setCity(e.target.value)}
                                type="text"
                                autoComplete="given-name"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-3">
                        <label htmlFor="last-name" className="block text-sm/6 font-medium text-gray-900">
                            Drzava
                        </label>
                        <div className="mt-2">
                            <input
                                onInput={e => setCountry(e.target.value)}
                                type="text"
                                autoComplete="family-name"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                        </div>
                    </div>

                    <div className="sm:col-span-4">
                        <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                            Temperatura
                        </label>
                        <div className="mt-2">
                            <input
                                onInput={e => setTemperature(e.target.value)}
                                type="email"
                                autoComplete="email"
                                className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                            />
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <button onClick={addCity} type='button' className="mt-5 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                        Button
                    </button>
                </div>
            </div>

            {cities.map((cityObj, index) => (
            <div key={index}>
                <p>{cityObj.city} ({cityObj.country}): {cityObj.temperature} degrees celsius</p>
            </div>
            ))}
        </>

    );
}
export default City;