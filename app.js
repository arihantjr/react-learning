

import React from 'react';
import ReactDOM from 'react-dom/client'

function Card (props){
    return(
        <div style={{border:"2px solid black" , padding:"2px"}}>
            <img src={props.image} width="180" height="200" />
            <div style={{textAlign:"center"}}>
                <h2>{props.cloth}</h2>
                <h1>{props.Offer}</h1>
                <h2>shop now</h2>
            </div>
        </div>
    )
}
const arr = [
  {
    cloth: "Tshirt",
    Offer: "20-40% Off",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300"
  },
  {
    cloth: "Pant",
    Offer: "30-50% Off",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300"
  },
  {
    cloth: "Shirt",
    Offer: "40-60% Off",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300"
  },
  {
    cloth: "Jeans",
    Offer: "25-45% Off",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=300"
  },
  {
    cloth: "Jacket",
    Offer: "35-55% Off",
    image: "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=300"
  },
  {
    cloth: "Hoodie",
    Offer: "30-60% Off",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=300"
  },
  {
    cloth: "Sweater",
    Offer: "15-35% Off",
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300"
  },
  {
    cloth: "Shorts",
    Offer: "20-50% Off",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=300"
  },
  {
    cloth: "Kurta",
    Offer: "40-70% Off",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=300"
  },
  {
    cloth: "Blazer",
    Offer: "50-80% Off",
    image: "https://i.pinimg.com/236x/ba/2e/b9/ba2eb925ab86607f007748f50d1c7eb5.jpg"
  }
];

function App (){
   return(
    <div style={{display:"flex" , flexWrap:"wrap" , gap:"10px"}}>

        {
            arr.map((value, index) => (
  <Card
    key={index}
    cloth={value.cloth}
    Offer={value.Offer}
    image={value.image}
  />
))
        }

    </div>
   )

    
}

const ele = ReactDOM.createRoot(document.getElementById('root'))
ele.render(<App/>)