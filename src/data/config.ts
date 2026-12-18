const config = {
  title: "Faraz Patwegar | Mobile & Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Faraz Patwegar, a mobile and full-stack developer building React Native (Expo) apps and Laravel web platforms, with production delivery experience in enterprise teams that coordinate across onsite and offshore groups. I also build Linux distributions (KernelX OS, Developer OS) and enjoy shipping practical software end to end.",
    short:
      "Portfolio of Faraz Patwegar, a React Native and Laravel developer who also builds Linux distros.",
  },
  keywords: [
    "Faraz ",
    "Faraz Patwegar",
    "farazpatwegar",
    "farazpatwegar.com",
    "Faraz Patwegar portfolio",
    "portfolio",
    "React Native",
    "Expo",
    "Laravel",
    "mobile developer",
    "full-stack developer",
    "KernelX OS",
    "Linux distro",
    "web development",
  ],
  author: "Faraz Patwegar",
  email: "farazpatwegar@gmail.com",
  site: "https://farazpatwegar.com",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    linkedin: "https://www.linkedin.com/in/faraz-patwegar/",
    github: "https://github.com/farazpatwegar/",
  },
};
export { config };
