import morningWork from "../assets/illustrations/morning_work.svg";
import teamChatting from "../assets/illustrations/team-chatting.svg";
import coffeeNightWoman from "../assets/illustrations/coffee-night-woman.svg";

export const authSlides = [
  {
    id: "morning",
    image: morningWork,
    alt: "Morning work at desk",

    caption: [
      { text: "Start with your morning with a clear list of ", bold: false },
      { text: "what needs to get done", bold: true },
      { text: ".", bold: false },
    ],
  },
  {
    id: "team",
    image: teamChatting,
    alt: "Two coworkers talking next to a computer",
    caption: [
      { text: "Clock in, ", bold: false },
      { text: "sign up", bold: true },
      { text: ", and let's make work a little less work.", bold: false },
    ],
  },
  {
    id: "night",
    image: coffeeNightWoman,
    alt: "Person with a coffee",
    caption: [
      { text: "Make tasks easier and organized with ", bold: false },
      { text: "direct", bold: true },
    ],
  },
];