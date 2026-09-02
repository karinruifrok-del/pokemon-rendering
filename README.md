# Pokemon Application
A next.js app

## Folder sturcture
    - app/profile -> Profile page
    - app/components -> (Shared) components
    - app/pokemon -> Rendered pokemons

# Steps for building project:

I need to build three pages.
1. Static page with info about myself
2. page with client-side rendering with the API
3. page with server-side rendering with API

## 1. Static page with info about myself
Goal is to create a static profile page
1. Create homepage and look to the layout component
2. Add static profile page with info about myself, with App Routing:
    - Add personal details, like name, age, study
    - Add image of myself
    - Add like two coloms of fun facts about me
    - add CSS (styled components)
    - Add navigation back to Home page
3. Add navigation component and add navigation to profile and visa versa (like a link in the navigationbar or/and clicking profile picture (static img?))

## 2. Client-side rendering
Goal is to create a page with a grid/list with 20 pokemons from the following API:  https://pokeapi.co/docs/v2. It needs to be client-side rendered.  
1. Create pokemon page
2. Add navigation to navigation component(like to home, profile and visa versa)
3. Create (parent) pokemonContainer component: (fetches API min 20 pokemons)
    - create component
    - Put "use client" on top of the page/component, so it will be a client-side component. Because via App Router, the component will be a server-side component by default.
4. Fetch Pokemon API
    - Create state for the pokemon
    - use useEffect to fetch the pokemon when component loads
    - Request at least 20 pokemon
    - Take only the relevant data, like the id, image, name, etc. (use ChatGPT/Claude to search in the API which tags you will need in the JSON body to fetch the correct data)
    - store the fetched data in the state with setPokemon
    - create try/catch block
    - create loading/error stated
5. Render pokemon Grid
    - use the map function to display the necessary data that is fetched from the api 
6. pokemon grid
    - Create pokemonGrid component
    - pass the pokemon data from pokemonContainer trough props to the pokemonGrid component
    display the data/pokemons
    - style it with css so that it is a grid
7. pokemon list
    - Create pokemonList component
    - pass the pokemon data from pokemonContainer trough props to the pokemonList component
    display the data/pokemons
    - add pagnation. The offset and limit params from the api should be used on each request. 
    - style it with css so that it is a List

## 3. Server-side rendering
Goals is to navigate to a specific id to see the details of the clicked pokemon using server-side rendering
1. create dynamic page with the param: [id] (id of the clicked pokemon) 
2. get the [id] form the URL param (the [id] comes from the URL, not the API)
3. create API URL, like `/api/pokemon/${id}`
4. fetch the data in page.tsx where the details will be renderd.
5. wait for API response
6. get data you want
7. for above i think use try/catch block
7. render details on page
8. style the page using styled components
