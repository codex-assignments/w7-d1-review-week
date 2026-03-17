'use strict'


// how you might design an object, object oriented design
const pokeRequest = {
    method: "GET",
    baseURL: "https://pokeapi.co/api/v2",
    endpoints: ["/pokemon", "/pokemon/ditto"],
    renderPokemon(pokemonData) {
        //clears previous pokemon
        //renders new pokemon
        //transforms and displays the data
  }
};

//function that can create the object for you instead of having static objects for each API

function sendRequest(method, baseURL, endpoints) {
    return {
        method: method, //if key and value is the same, you can just put "method" only, see below
        baseURL, endpoints
    }
}

//Constructor function, allows create object oriented in JS, not written this way by devs anymore but this is what it looks like under the hood
//constructs the object, its a template

//capitalize function name
function SendRequestObject(method, baseURL, endpoints) {
    this.method = method
        this.baseURL = baseURL
        // property name does not have to match parameter name
        this.banana = endpoints
}

//constructors request the "new" keyword to work
const swapi = new SendRequestObject("GET", "https://swapi.dev/api", ["/people","/planets",])


//create a method on the object
SWAPIRequestRules.prototype.renderSWAPI = function () {
    //clears previous request data from DOM
    //appends new data to DOM
    console.log("Finished Rendering")
}

//template for a future object we will create
class SendRequestClass{
    constructor(method, baseURL, endpoints) {
        this.method = method;
        this.baseURL = baseURL;
        this.endpoints = endpoints;
        this.data = {}
    }
    renderTheRequest() {
        this.data
    }

}

const newRequest = new SendRequestClass("GET", "https://www.example.com", ["/google"])

// async function getData(url) {
//      try {
//          const res = await fetch(url)
//          const data = await res.json()
//          //store it on the newRequest object
//          newRequest.data = data

//      } catch (error) {
//         console.log(error)
//      }
// }
 

//template for an object you want to get, a class will allow filtering out data from API
class Weather {
    constructor(temp, day, wind) {
        this.temp = temp;
        this.day = day; 
        this.wind = wind;
    }
}

//what it would look lik if you had real data, how it would be structured

async function getData(url) {
  try {
    const res = await fetch(url);
      const data = await res.json();
      const newWeather = new Weather(data.result[0].temperature, data.DOW, data.wind.day.wind)
      return newWeather
  } catch (error) {
    console.log(error);
  }
}


 