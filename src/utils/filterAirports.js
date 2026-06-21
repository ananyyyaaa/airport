export function filterAirports(airports,serachTerm){
    if(!serachTerm.trim()){
        return [];
    }
    const query = serachTerm.toLowerCase();
    return airports.filter((airport)=> 
         
            airport.city.toLowerCase().includes(query) ||
            airport.code.toLowerCase().includes(query)
         
        )
        .slice(0,5);
}