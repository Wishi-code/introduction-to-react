


function ListGroup() {
    let items = [
        "New York",
        "Los Angeles",
        "Chicago",
        "Houston",
        "Phoenix"
    ];
  

    

    return (
        <>
            <h1>List</h1>
            
            <ul className="list-group">
                {items.map((item) => <li key={item} onClick={() => console.log("clicked")}>{item}</li>)}
            </ul>
        </>
    );
}

export default ListGroup;
  
