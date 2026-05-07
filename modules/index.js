import { getEpisodeList, getShowData } from "../services/tvmaze.js";

const ID = "555";
const $header = document.querySelector("header");
const $episodes = document.querySelector(".episodes");

const setUnsafeHTML = (element, html) => {
  if (typeof element.setHTMLUnsafe === "function") {
    element.setHTMLUnsafe(html);
    return;
  }

  element.innerHTML = html;
};

const ratingClass = (value) => {
  if (value == null) {
    return "rating-na";
  }

  return `rating-${Math.round(value)}`;
};

const renderShow = (show) => {
  const headerHTML = `
    <img class="poster" src="${show.image}" alt="${show.name}" />
    <div>
      <h1>${show.name}</h1>
    </div>
  `;

  setUnsafeHTML($header, headerHTML);
};

const createEpisodeHTML = (episode) => {
  const number = String(episode.number).padStart(2, "0");

  return `<div class="episode episode-${number} ${ratingClass(episode.rating)}">${number}</div>`;
};

const createSeasonHTML = (data, number) => {
  const episodes = data.map((episode) => createEpisodeHTML(episode)).join("");

  return `
    <article class="season">
      <header class="season-header">T${String(number).padStart(2, "0")}</header>
      ${episodes}
    </article>
  `;
};

const renderEpisodes = (seasons) => {
  const orderedSeasons = Object.entries(seasons).sort((left, right) => Number(left[0]) - Number(right[0]));
  const list = orderedSeasons.map(([seasonNumber, season]) => createSeasonHTML(season, Number(seasonNumber)));

  setUnsafeHTML($episodes, list.join(""));
};

const main = async () => {
  const [show, seasons] = await Promise.all([getShowData(ID), getEpisodeList(ID)]);

  renderShow(show);
  renderEpisodes(seasons);
};

main();

