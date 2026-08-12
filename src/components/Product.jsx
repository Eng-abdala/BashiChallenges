import React from 'react'

export default function Product( ) {
    const products =[
        {
            "name":"Labtop",
            "price":889,
            "isAvailable":true
        },
        {
            "name":"HeadPhones",
            "price":499,
            "isAvailable":true
        },
        {
            "name":"Keyboard",
            "price":30,
            "isAvailable":false
        },
        {
            "name":"Labtop",
            "price":229,
            "isAvailable":true
        }
    ]
  return (
    <div>
    <h1> Marw's Store</h1>
    {products.map((p) =>(
        <div>
            <p>{p.name} - {p.isAvailable ? p.price:"Sold out"}</p>
        </div>
    ))}
    </div>
  )
}
