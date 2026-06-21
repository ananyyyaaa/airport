function SearchInput({value, onChange,onKeyDown}){
    return(
        <input 
        type ="text"
value= {value}
onChange = {(e)=> onChange(e.target.value)}
onKeyDown={onKeyDown}

/>
    );
}
export default SearchInput;