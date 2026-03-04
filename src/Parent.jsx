import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
// import img from "../src/assets/img.png";
// import Hero from "./content/hero";
import Card from "./content/Card";
import Nav from "./content/Nav";
import img3 from "./assets/Tanjiro.jpg";
import img4 from "./assets/Nejuko bf.jpg";
import img5 from "./assets/giyu.jpg";
import img6 from "./assets/inoske.jpg";
import img7 from "./assets/goku.jpg";
import img8 from "./assets/Kiyoru.jpg";
import img9 from "./assets/Tengen.jpg";
import img10 from "./assets/Tokito.jpg";
import img11 from "./assets/obani.jpg";
import img12 from "./assets/Kanroji.jpg";
import img13 from "./assets/Hemijama.jpg";
import img14 from "./assets/Nejuko.jpg";
// import bg from './assets/Background.jpg'

function Parent() {
  
  return (
<>
  <Nav />
  <h1 className="text-4xl font-bold text-center my-10">
    Demon Slayer Characters
  </h1>
  <div className="flex flex-row justify-center flex-wrap items-center">
    <Card name="Tanjiro" img={img3} />
    <Card name="Zenitsu " img={img4} />
    <Card name="Inosuke " img={img6} />
    <Card name="Nejuko" img={img14} />
    <Card name="Hemijama" img={img13} />
    <Card name="Giyu" img={img5} />
    <Card name="Kiyoru" img={img8} />
    <Card name="Tengen" img={img9} />
    <Card name="Tokito" img={img10} />
    <Card name="Obani" img={img11} />
    <Card name="Kyojuro" img={img7} />
    <Card name="Kanroji" img={img12} />
  </div>
  <h1 className="text-4xl font-bold text-center my-10">
    Demon Slayer Villan
  </h1>
</>
)}



export default Parent
