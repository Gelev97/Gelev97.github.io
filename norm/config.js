// ============================================================
//  NORM — PRELIMINARY PROJECT PAGE CONFIG
//
//  Every picture, video, author, and link used by index.html lives here.
//  Edit values below to update links or swap assets later.
//
//  LINK SLOTS:
//    "#"  -> keeps button visible as a placeholder ("coming soon")
//    ""   -> hides that button entirely
// ============================================================

window.SITE_CONFIG = {

  text: {
    title: "NORM",
    subtitle: "Non-prehensile Multi-Robot Mobile Manipulation of Large Objects",
    venue: "",
    affiliations: "University of Southern California",
    tagline: "Planning mid-task contact changes at rest poses and learning a decentralized policy for two mobile manipulators.",
  },

  authors: [
    { name: "Ruohai Ge",          sup: "", url: "https://gelev97.github.io/" },
    { name: "Michael Gu",         sup: "", url: "" },
    { name: "Meige Yang",         sup: "", url: "" },
    { name: "Charlene Yuen",      sup: "", url: "" },
    { name: "Shashank Hegde",     sup: "", url: "https://hegde95.github.io/" },
    { name: "Guangyao Shi",       sup: "", url: "https://guangyaoshi.github.io/" },
    { name: "Daniel Seita",       sup: "", url: "https://danielseita.github.io/" },
    { name: "Gaurav S. Sukhatme", sup: "", url: "https://uscresl.org/principal-investigator/" },
  ],

  videos: {
    // Fullscreen hero background
    teaserDesktop: "./static/videos/teaser.mp4",
    teaserMobile:  "./static/videos/teaser_mobile.mp4",

    // Wheeled Team rollouts (Ridgeback + Franka)
    wheeledBox:   "./static/videos/wheeled_box.mp4",
    wheeledPeg:   "./static/videos/wheeled_peg.mp4",
    wheeledStick: "./static/videos/wheeled_stick.mp4",
    wheeledSlab:  "./static/videos/wheeled_slab.mp4",

    // Legged Team rollouts (Unitree Go2 + SO-100)
    leggedBox:    "./static/videos/legged_box.mp4",
    leggedPeg:    "./static/videos/legged_peg.mp4",
    leggedStick:  "./static/videos/legged_stick.mp4",
    leggedSlab:   "./static/videos/legged_slab.mp4",
  },

  images: {
    architecture:   "./static/images/fig_arch.png",
    hardwarePhoto:  "./static/images/fig_hw_photo.png",
    realDeployment: "./static/images/fig_real.jpg",
  },

  links: {
    paperPdf: "#",
    video:    "#",
    code:     "#",
  },

};
