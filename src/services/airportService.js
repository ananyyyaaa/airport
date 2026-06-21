export async function getAirports(){
const response = await fetch("/airports.json");

if(!response.ok){
    throw new Error('failed to fetch json file. Try again!')
}
return response.json();
}
