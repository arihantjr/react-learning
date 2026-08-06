
import React,{useState} from 'react';
import ReactDOM from 'react-dom/client'
import "./style.css";

function Card (props){
    return(
        <div style={{border:"2px solid black" , padding:"2px"}}>
            <img src={props.image} width="180" height="200" />
            <div style={{textAlign:"center"}}>
                <h2>{props.cloth}</h2>
                <h1>{props.Offer}</h1>
                <h1>{props.price}</h1>
                <h2>shop now</h2>
            </div>
        </div>
    )
}

function Header({ sort }) {
  return (
  <div className ="heading">
    <button className="btn1" onClick={sort}>sort</button>
    <img className ="logo"src ="https://play-lh.googleusercontent.com/G4PzdZ4rHsX_itOqEa603UMdUmCcEgA4uvmuGJ4mSRkA8zJ8UkPGSGYptSK0yM9mmx6WlJCKEASy8WxXE8XBHg" width="100px" height="80px" />

    <div className ="but">
      <button className="btn">Men</button>
      <button className="btn">Women</button>
      <button className="btn">Kids</button>
      <button className="btn">Home and Living</button>
      <button className="btn">Beauty</button>
    </div>
    <input className="search" placeholder="search for product here..."/>
    <div className ="last">
      <button className="bt">profiles</button>
      <button className="bt">Wishlist</button>
      <button className="bt">Bag</button>
    </div>
  </div>
  )
}

const arr = [
  {
    cloth: "Tshirt",
    price: "799",
    Offer: "20-40% Off",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300"
  },
  {
    cloth: "Pant",
    price: "1499",
    Offer: "30-50% Off",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300"
  },
  {
    cloth: "Shirt",
    price: "999",
    Offer: "40-60% Off",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300"
  },
  {
    cloth: "Jeans",
    price: "1799",
    Offer: "25-45% Off",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300"
  },
  {
    cloth: "Jacket",
    price: "₹2499",
    Offer: "35-55% Off",
    image: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=300"
  },
  {
    cloth: "Hoodie",
    price: "1599",
    Offer: "30-60% Off",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300"
  },
  {
    cloth: "Sweater",
    price: "1299",
    Offer: "15-35% Off",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300"
  },
  {
    cloth: "Shorts",
    price: "699",
    Offer: "20-50% Off",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300"
  },
  {
    cloth: "Kurta",
    price: "1199",
    Offer: "40-70% Off",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300"
  },
  {
    cloth: "Blazer",
    price: "3499",
    Offer: "50-80% Off",
    image: "https://i.pinimg.com/236x/ba/2e/b9/ba2eb925ab86607f007748f50d1c7eb5.jpg"
  }
];

function Counter() {
  const [A, setA] = useState(arr);

  function sort() {
    const sorted = [...A].sort((a, b) => a.price - b.price);
    setA(sorted);
  }

  return (
    <>
      <Header sort={sort}  />

      <div
        className="div"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        {A.map((value, index) => (
          <Card
            key={index}
            image={value.image}
            cloth={value.cloth}
            offer={value.offer}
            price={value.price}
          />
        ))}
      </div>
    </>
  );
}
const ele = ReactDOM.createRoot(document.getElementById('root'))
ele.render(<Counter/>)