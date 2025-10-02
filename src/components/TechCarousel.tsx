import Slider from "react-slick";
import TechBox from "./TechBox"

import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import JsIcon from "../assets/svg/js.svg?react";

import ReactIcon from "../assets/svg/react.svg?react";
import HtmlIcon from "../assets/svg/html.svg?react";
import CssIcon from "../assets/svg/css.svg?react";
import TailwindIcon from "../assets/svg/tailwind.svg?react";
import TypeScriptIcon from "../assets/svg/typescript.svg?react";
import ViteIcon from "../assets/svg/vite.svg?react";
import ReduxIcon from "../assets/svg/redux.svg?react";
import MongoIcon from "../assets/svg/mongo.svg?react";
import AngularIcon from "../assets/svg/angular.svg?react";
import VueIcon from "../assets/svg/vue.svg?react";
import NextIcon from "../assets/svg/next.svg?react";
import ZustandIcon from "../assets/svg/zustand.svg?react";

import NodeIcon from "../assets/svg/node.svg?react";
import PostgreIcon from "../assets/svg/postgre.svg?react";
import ExpressIcon from "../assets/svg/express.svg?react";
import GitIcon from "../assets/svg/git.svg?react";
import GitHubIcon from "../assets/svg/github.svg?react";
import PostmanIcon from "../assets/svg/postman.svg?react";
import NpmIcon from "../assets/svg/npm.svg?react";


const techs = [
  { name: "JavaScript", icon: <JsIcon  />, url: "https://developer.mozilla.org/es/docs/Web/JavaScript"},
  { name: "HTML", icon: <HtmlIcon />, url: "https://developer.mozilla.org/es/docs/Web/HTML"},
  { name: "CSS", icon: <CssIcon />, url: "https://developer.mozilla.org/es/docs/Web/CSS"},
  { name: "React", icon: <ReactIcon />, url: "https://es.react.dev/" },
  { name: "Tailwind", icon: <TailwindIcon />, url: "https://tailwindcss.com/" },
  { name: "TypeScript", icon: <TypeScriptIcon />, url: "https://www.typescriptlang.org/"},
  { name: "Vite", icon: <ViteIcon />, url: "https://vite.dev/" },
  { name: "Redux", icon: <ReduxIcon />, url: "https://redux.js.org/" },
  { name: "Zustand", icon: <ZustandIcon />, url: "https://zustand-demo.pmnd.rs/" },
  { name: "Angular", icon: <AngularIcon />, url: "https://angular.dev/" },
  { name: "Vue", icon: <VueIcon />, url: "https://vuejs.org/" },
  { name: "Next", icon: <NextIcon />, url: "https://nextjs.org/" },
];
const techsTwo = [
  { name: "Node", icon: <NodeIcon />, url: "https://nodejs.org/es/" },
  { name: "PostgreSQL", icon: <PostgreIcon />, url: "https://www.postgresql.org/" },
  { name: "MongoDB", icon: <MongoIcon />, url: "https://www.mongodb.com/" },
  { name: "Express", icon: <ExpressIcon />, url: "https://expressjs.com/" },
  { name: "Git", icon: <GitIcon />, url: "https://git-scm.com/" },
  { name: "GitHub", icon: <GitHubIcon />, url: "https://github.com/" },
  { name: "Postman", icon: <PostmanIcon />, url: "https://www.postman.com/" },
  { name: "Npm", icon: <NpmIcon />, url: "https://www.npmjs.com/"},
];

const sliderSettings = {
  dots: false,
  infinite: true,
  slidesToShow: 6,
  slidesToScroll: 1,
  autoplay: true,
  speed: 20000,
  autoplaySpeed: 0,
  cssEase: "linear",
  arrows: false,
  pauseOnHover: false,
  swipe: false,
};


export default function TechCarousel() {

  return (
    <div className="w-full mx-auto my-8 flex flex-col gap-10">
      <Slider {...sliderSettings}
      >
        {techs.map((tech) => (
          <TechBox key={tech.name} icon={tech.icon} url={tech.url} name={tech.name} />
        ))}
      </Slider>

      <Slider
        {...sliderSettings}
        rtl={true}
      >
        {techsTwo.map((tech) => (
          <TechBox key={tech.name} icon={tech.icon} url={tech.url} name={tech.name} />
        ))}
      </Slider>
    </div>
  );
}
