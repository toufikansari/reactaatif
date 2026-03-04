import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
import "./App.css";
// import img from "../src/assets/img.png";
// import Hero from "./content/hero";
import Card from "./content/Card";
import Nav from "./content/Nav";


function Parent() {
  const characters = [
  {
    id: 1,
    name: "Tanjiro Kamado",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/0b/4a/0a/0b4a0ad2dc4f452c240c7a9f48b8dd01.jpg",
    about: "Kind swordsman protecting sister, master of water breathing style."
  },
  {
    id: 2,
    name: "Nezuko Kamado",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/ee/4f/de/ee4fde14944b8bd603b402898ec1adef.jpg",
    about: "Demon girl protecting brother, uses powerful blood demon art."
  },
  {
    id: 3,
    name: "Zenitsu Agatsuma",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/1200x/dd/7e/39/dd7e3977aa0af91ff8f9c0b558618bfa.jpg",
    about: "Fearful fighter becomes lightning fast using thunder breathing."
  },
  {
    id: 4,
    name: "Inosuke Hashibira",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/66/45/aa/6645aac7bb759f895399673678763439.jpg",
    about: "Wild swordsman wearing boar mask, creator of beast breathing."
  },
  {
    id: 5,
    name: "Kyojuro Rengoku",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/1200x/61/64/6e/61646e778eae090fc26815b7d54ef565.jpg",
    about: "Flame Hashira, brave warrior with strong sense of justice."
  },
  {
    id: 6,
    name: "Tengen Uzui",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/64/55/34/6455347057e075e91bf2ed1ef2c49bf2.jpg",
    about: "Flashy sound Hashira, powerful ninja with explosive techniques."
  },
  {
    id: 7,
    name: "Shinobu Kocho",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/69/c4/34/69c434d42be9256d992700ba662ed667.jpg",
    about: "Insect Hashira using poison techniques to defeat demons."
  },
  {
    id: 8,
    name: "Giyu Tomioka",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/1200x/4a/c6/55/4ac655cbc313c4a1b96051012fd9ddb8.jpg",
    about: "Calm water Hashira, skilled swordsman who saved Tanjiro."
  },
  {
    id: 9,
    name: "Mitsuri Kanroji",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/62/4f/6f/624f6f1433c5cc48d7c2fd359be7e119.jpg",
    about: "Love Hashira with flexible sword and incredible strength."
  },
  {
    id: 10,
    name: "Muichiro Tokito",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/a0/42/eb/a042eb6f55e4a5781aa0534b05782512.jpg",
    about: "Mist Hashira prodigy, extremely talented young demon slayer."
  },
  {
    id: 11,
    name: "Gyomei Himejima",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/736x/d2/f8/a3/d2f8a38b0c91d186166e09d50d4276e5.jpg",
    about: "Stone Hashira, strongest demon slayer with great spiritual power."
  },
  {
    id: 12,
    name: "Sanemi Shinazugawa",
    anime: "Demon Slayer",
    img: "https://i.pinimg.com/1200x/dc/bb/17/dcbb17cb0b638fcb9d41c0ba8b6300e1.jpg",
    about: "Wind Hashira, aggressive fighter with powerful breathing techniques."
  }
];


  return (
<>
  <Nav />
  <h1 className="text-4xl font-bold text-center my-10">
    Demon Slayer Characters
  </h1>
  <div className="flex flex-row justify-center flex-wrap items-center">
      {characters.map(function(char){
        return <Card name={char.name} about={char.about} image={char.img}/>
      })}                   
  </div>
  <h1 className="text-4xl font-bold text-center my-10">
    Demon Slayer Villan
  </h1>
</>
)}



export default Parent
