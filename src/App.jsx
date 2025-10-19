import { useEffect, useState } from "react";

let App = () => {

  let [productList, steProductList] = useState([]);

  let [search, setSearch] = useState("");

  let getData = async () => {
    let products = await fetch('https://fakestoreapi.com/products');
    let finalpro = await products.json();

    // console.log(finalpro);
    steProductList(finalpro);

  }

  useEffect(() => {
    getData();
  }, [])

  let filterData = productList.filter((e) => {
    return e.title.toLowerCase().includes(search.toLowerCase());
  })



  return (
    <>
      <nav>
        <input type="text" placeholder="🔍 search" value={search} onChange={e => setSearch(e.target.value)} />
      </nav>
      <main>
        {
          filterData.length > 0 ?
            filterData.map((ele) => {
              return (
                <div className="card" key={ele.id}>
                  <img src={ele.image} alt="img" />
                  <h3>title: <span>{ele.title.slice(0, 12)}...</span></h3>
                  <h3>price: <span>{ele.price}</span></h3>
                  <h3>rate: <span>{ele.rating?.rate}</span></h3>
                  <h3>count: <span>{ele.rating?.count}</span></h3>
                </div>
              )
            }):

            <h1>data not found</h1>
        }
      </main>
    </>
  )
}

export default App