import React from 'react'
import { useState } from 'react'
import style from './card.module.css'


function Card(props) {

    const image = {
        width: "400px",
        height: "300px"
    }

    return (
       <div className = {style.page}>
            <div className = {style.container1}>
                <img style = {image} src={props.image}/>
            </div>
            <div className = {style.container2}>
                <h2 className = {style.title}>{props.name}</h2>
                <div className = {style.desc}>
                    <div className = {style.desc_box}>{props.code}</div>
                    <div className = {style.desc_box}>{props.color}</div>
                </div>
                <p>{props.desc}</p>

                <div className = {style.bottom}>
                    <div className = {style.price}>
                        <p className = {style.price_p}>Price</p>
                        <h2 className = {style.price_dollar}>{props.price}</h2>
                    </div>
                    <button>Add to cart</button>
                </div>
            </div>
       </div>
    )
}

export default Card