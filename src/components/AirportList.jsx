import AirportItem from "./AirportItem";
function AirportList({ airports,onSelect,focusedIndex}){
    if(airports.length == 0){
       return(
        <div className = "dropdown list">
            No airports match
        </div>
       ) ;
    }
    return (
        <div className = "airport-list">
            {airports.map((airport,index)=> (
                <AirportItem
                key={airport.code}
                airport={airport}
                onSelect={onSelect}
                isFocused={focusedIndex == index}
                />
            ))}
        </div>
    );
}
export default AirportList;