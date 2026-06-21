function AirportItem({airport,onSelect,isFocused}){
    return(
        <div className = {`airport-item ${
        isFocused ? "focused": ""}`}
        onClick ={() => onSelect(airport)}
        >
            <h3>{airport.name}</h3>
            <p> 
                <strong>Code:</strong>{airport.code}
            </p>
                 <p> 
                <strong>City:</strong>{airport.city}
            </p>
                 <p> 
                <strong>Country:</strong>{airport.country}
            </p>
        </div>
    );
}
export default AirportItem;