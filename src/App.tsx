

import { useState,useEffect } from 'react'

const Card = ({ title }: { title: string }) => {
  const [count, setCount] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  useEffect(() => {
    console.log(`${title} has been liked: ${hasLiked}`);
  }, [title, hasLiked]);

  return(
    <div className="card" onClick={()=> setCount(count + 1)}>
      <h3>{title}-{count}</h3>

      <button onClick={(e) => { e.stopPropagation(); setHasLiked(!hasLiked); }}>
       {hasLiked ? 'liked' : 'Like'}
      </button>
    </div>
  )
}
const App =()=>{
  
  //const [hideA,setHasLiked] = useState(initialState:false);
  return(
    <div className="cardContainer">
      <h2>Functional Arrow components</h2>
      <Card title="Star wars" />
      <Card title ="Aviator" />
      <Card title="The Lion "/>
    </div>
  )
}

export default App;