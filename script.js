// MP3 files go inside the "songs" folder, named "FATIHUL AGLAQI <name>.mp3"
const songs = [
  "ZAMANKA 2026",
  "SALAMUN ALAIKA 2024",
  "YA RASULALLAHI 2016",
  "YA IMAMIY 2 2024",
  "FADIMAH 2023",
  "YA FADIMAH 2022",
  "HASBUKALLAH 9 2026",
  "SON ANNABI 5 2025",
  "SON ANNABI 4 2024",
  "SON ANNABI 3 2023",
  "SON ANNABI 2 2022",
  "SON ANNABI 1 2021",
  "SAIYIDAL ANAM 2017",
  "MAULAYA 2024",
  "LA LABBAIKA 2022",
  "INA AMSAWA 2023",
  "HELLO 2024",
  "HASBUKALLAH 8 2025",
  "HASBUKALLAH 7 2024",
  "HASBUKALLAH 6 2023",
  "HASBUKALLAH 5 2022",
  "HASBUKALLAH 4 2021",
  "HASBUKALLAH 3 2020",
  "HASBUKALLAH 2 2019",
  "HASBUKALLAH 1 2018",
  "GWANI NA 2023",
  "FIDAKA REMIX 2023",
  "FIDAKA 2022",
  "BAN SAN KOMAI BA 2020",
  "YA IMAMIY 1 2024",
  "YA ABIN BEGE 2021",
  "AYA MUSDAFA 2022",
  "ATTIJANIY 2022",
  "ALUL BAITI 2022",
  "ALKARIM 2023",
  "ALAQAH 2024",
  "AHLUL BAITI DAI 2023"
].map(name => ({
  title: name,
  file: "songs/" + encodeURIComponent("FATIHUL AGLAQI " + name + ".mp3")
}));

document.querySelectorAll(".year").forEach(el => {
  el.textContent = new Date().getFullYear();
});

const list = document.getElementById("songList");

if (list) {
  songs.forEach(song => {
    const item = document.createElement("li");

    const title = document.createElement("h2");
    title.textContent = song.title;

    const player = document.createElement("audio");
    player.controls = true;
    player.preload = "none";
    player.src = song.file;

    // Only one song plays at a time
    player.addEventListener("play", () => {
      document.querySelectorAll("audio").forEach(other => {
        if (other !== player) other.pause();
      });
    });

    const link = document.createElement("a");
    link.className = "button";
    link.href = song.file;
    link.download = "Fatihu Ibrahim - " + song.title + ".mp3";
    link.textContent = "Download";

    item.append(title, player, link);
    list.append(item);
  });

  document.getElementById("search").addEventListener("input", e => {
    const word = e.target.value.trim().toLowerCase();
    let shown = 0;
    [...list.children].forEach((item, i) => {
      item.hidden = !songs[i].title.toLowerCase().includes(word);
      if (!item.hidden) shown++;
    });
    document.getElementById("empty").hidden = shown > 0;
  });
}
