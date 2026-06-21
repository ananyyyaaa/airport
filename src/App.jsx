import { useEffect, useState, useMemo} from "react";
import{getAirports} from "./services/airportService";
import SearchInput from "./components/SearchInput";
import AirportList from "./components/AirportList";
import useDebounce from "./hooks/useDebounce";
import {filterAirports} from "./utils/filterAirports";



function App(){
  const [airports, setAirports] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");
  const[selectedAirport, setSelectedAirport]= useState(null);
  const[showDropdown,setShowDropdown]= useState(false);
  const[focusedIndex, setFocusedIndex]=useState(-1);

  const debounceSearch = useDebounce(searchTerm, 300);  
  useEffect(() => {
    async function loadAirports() {
      try {
         const data = await getAirports();
      setAirports(data);
      } catch (error) {
        setError(error.message);
        
      }
     
    }
    loadAirports();
  }, []);
    const filteredAirports = useMemo(()=>{
    return filterAirports(airports,debounceSearch);
  }, [airports,debounceSearch]);
useEffect(()=> {
  setShowDropdown(debounceSearch.trim().length > 0);

}, [debounceSearch]);
  const handleSelect =(airport) => {
    setSearchTerm(airport.code);
    setSelectedAirport(airport);
    setShowDropdown(false);
  };
  const handleKeyDown = (e) => {
    if(!showDropdown) return;
    switch (e.key){
      case "ArrowDown":
        e.preventDefault();
        setFocusedIndex((prev)=> prev <filteredAirports.length -1 ? prev +1 :prev );
        break;
        case "ArrowUp":
          e.preventDefault();
          setFocusedIndex((prev)=> prev > 0 ? prev -1 :0);
          break;
          case "Enter":
            e.preventDefault();
            if(focusedIndex >= 0){
              handleSelect(filteredAirports[focusedIndex]);
            }
            break;
            case "Escape":
              setShowDropdown(false);
              break;
    }
  };

  return(
    <div className = "app">
      <h1>Airport Search</h1>
      {error && <p>{error}</p>}

      <SearchInput value={searchTerm}
      onChange = {setSearchTerm} onKeyDown={handleKeyDown}/>
              {selectedAirport && (
    <pre>
      {JSON.stringify(selectedAirport, null, 2)}
    </pre>
  )}
      <p>total airports:{airports.length}</p>
      {showDropdown && (<AirportList 
      airports={filteredAirports}
      onSelect={handleSelect}
      focusedIndex={focusedIndex}/>)}
    </div>
  );
}
export default App;