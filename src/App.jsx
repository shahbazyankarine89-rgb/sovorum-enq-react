import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/Card";
import Loader from "./Loader";

function App() {
  const [products, setProducts] = useState([]);
  const [inpVal, setInpVal] = useState("");
  const [timerId, setTimerId] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    clearTimeout(timerId);
    setTimerId(
      setTimeout(() => {
        setLoading(true);
        fetch(`https://dummyjson.com/products/search?q=${inpVal}`)
          .then((res) => res.json())
          .then((res) => {
            setProducts(res.products);
            setLoading(false);
          });
      }, 1000),
    );
  }, [inpVal]);

  if (loading) {
    return (
      <>
        <Loader />
      </>
    );
  }
  if (!products.length) {
    return(<>
      <div>
        <input
         type="text"
         value={inpVal}
         onChange={(e) => setInpVal(e.target.value)}
         />
      </div>
      <div>
        ays {inpVal} arjeqi voronman ardyunqum apranqy chi gtnvel
      </div>
    </>)

    
  }

  return (
    <>
      <div>
        <input
          type="text"
          value={inpVal}
          onChange={(e) => setInpVal(e.target.value)}
        />
        
        <div className="parent">
          {products.map((e) => (
            <Card key={e.id} name={e.title} imgUrl={e.images[0]} />
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
