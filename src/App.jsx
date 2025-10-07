import { useState } from "react";
import "./App.css";
import Sect1Card from "./components/section-1__card/Sect1-card";
import Sect2Card from "./components/section-2__card/Sect2-card";
import user1Image from "./assets/images/user-1.png";
import user2Image from "./assets/images/user-2.png";
import user3Image from "./assets/images/user-3.png";
import user4Image from "./assets/images/user-4.png";
import user5Image from "./assets/images/user-5.png";
import user6Image from "./assets/images/user-6.png";
import user7Image from "./assets/images/user-7.png";
import user8Image from "./assets/images/user-8.png";

import infoImg1 from "./assets/icons/icon-1.png";
import infoImg2 from "./assets/icons/icon-2.png";
import infoImg3 from "./assets/icons/icon-3.png";

function App() {
  return (
    <>
      <div className="section-1">
        <h2>User card</h2>

        <div className="section-1__cards-1">
          <Sect1Card
            userPhoto={user1Image}
            userName={"Emily Johnson"}
            userRole={"Product Manager"}
            userDirection={"Product Development"}
          ></Sect1Card>

          <Sect1Card
            userPhoto={user2Image}
            userName={"Arjun Patel"}
            userRole={"Software Engineer"}
            userDirection={"Technology"}
          ></Sect1Card>

          <Sect1Card
            userPhoto={user3Image}
            userName={"Carlos Hernández"}
            userRole={"UI Designer"}
            userDirection={"Design"}
          ></Sect1Card>

          <Sect1Card
            userPhoto={user4Image}
            userName={"Amina Idris"}
            userRole={"Marketing Specialist"}
            userDirection={"Marketing"}
          ></Sect1Card>
        </div>

        <div div className="section-1__cards-2">
          <Sect1Card
            userPhoto={user5Image}
            userName={"Takumi Sato"}
            userRole={"HR Specialist"}
            userDirection={"Human Resources"}
          ></Sect1Card>

          <Sect1Card
            userPhoto={user6Image}
            userName={"Chen Wei"}
            userRole={"Data Analyst"}
            userDirection={"Data Science"}
          ></Sect1Card>

          <Sect1Card
            userPhoto={user7Image}
            userName={"Emma Dubois"}
            userRole={"Sales Manager"}
            userDirection={"Sales"}
          ></Sect1Card>

          <Sect1Card
            userPhoto={user8Image}
            userName={"Igor Sokolov"}
            userRole={"Quality Assurance"}
            userDirection={"Quality Control"}
          ></Sect1Card>
        </div>
      </div>

      <div className="section-2">
        <h2>Info Card</h2>

        <div className="section-2__cards">
          <Sect2Card
            infoImg={infoImg1}
            infoName={"Unraveling the Mysteries of the Ocean"}
            infoDesc={
              "From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. "
            }
          >
            <button className="read-button">Read now</button>
          </Sect2Card>

          <Sect2Card
            infoImg={infoImg2}
            infoName={"Discovering the World of Mountains"}
            infoDesc={
              "In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. "
            }
          >
            <button className="read-button">Read now</button>
          </Sect2Card>

          <Sect2Card
            infoImg={infoImg2}
            infoName={"Discovering the World of Mountains"}
            infoDesc={
              "In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. "
            }
          >
            <button className="read-button">Read now</button>
          </Sect2Card>

          <Sect2Card
            infoImg={infoImg2}
            infoName={"Discovering the World of Mountains"}
            infoDesc={
              "In this awe-inspiring exploration, we set out to uncover the beauty and allure of mountains, those ancient giants that tower over the landscape and evoke a sense of wonder and admiration. "
            }
          >
            <button className="read-button">Read now</button>
          </Sect2Card>

          <Sect2Card
            infoImg={infoImg3}
            infoName={"Exploring the Secrets of the Forest"}
            infoDesc={
              "Step into the mesmerizing realm of the forest, a sanctuary of life teeming with a symphony of sounds, scents, and vibrant green hues. "
            }
          >
            <button className="read-button">Read now</button>
          </Sect2Card>
        </div>
      </div>
    </>
  );
}

export default App;
