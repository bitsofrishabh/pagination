import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {

  const [products,setProducts]= useState([]);
  const [currentPage,setCurrentPage] = useState(1);

  useEffect(()=>{
    fetchProducts();
  },[])

  const fetchProducts = async() => {
   const res =  await fetch('https://dummyjson.com/products?limit=1000');
   const data = await res.json();
     console.log(data);
   setProducts(data.products || []);
   
  }

  function selectPageHandler (selectedPage){

   if(selectedPage>=1 && 
    selectedPage <= products.length/10 && 
    selectedPage!==currentPage)

      setCurrentPage(selectedPage);
  }

  return (
    <div className="App">
      <h1>Hello World</h1>
      {
        products.length > 0 && (
          <div className="products">
            {products.slice(currentPage*10-10,currentPage*10).map(item => (
              <div key={item.id} className="products__single">
                 <img src={item.thumbnail} alt={item.title} />
                  <h3>{item.title}</h3>
                  <p>${item.price}</p>
              </div>
            ))}
          </div>
        )
      }
    
      {
        products.length > 0 && 
        (
          <div className='pagination'>
            <span
             className={currentPage<products.length/10 ? " " : "pagination_disabled"}
              onClick={()=>selectPageHandler(currentPage-1)} 
            >◀️</span>

            {[...Array(Math.ceil(products.length/10))].map((_,i) => {
              return <span className={currentPage=== i+1 ?  "selectedPage":"" }
              onClick={()=>selectPageHandler(i+1)} key={i}
              >{i+1}</span>
            })}

            <span
            onClick={()=>selectPageHandler(currentPage+1)} 
            className={currentPage<products.length/10 ? " " : "pagination_disabled"}
            >▶️</span>
          </div>
        )
      }
        

    </div>
  );
}

export default App;
