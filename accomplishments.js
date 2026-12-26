// Everything shown on the site lives here.
// Add an accomplishment by copying one { ... } line into a kid's "entries" list.
//   cat:     awards | sports | school | art | music | milestones | projects
//   when:    "YYYY-MM" (optional, e.g. "2026-05")
//   details: optional sentence or two
// Example:
//   { cat: "awards", title: "Honor roll", when: "2026-06", details: "All A's in 3rd grade." },
window.FAMILY = {
  name: "Gorbejar",
  parents: ["Brad", "Clarisa"],
  about: "",
  photo: "/family.jpg",
  photoAlt: "Brad, Clarisa, Santi and Delfina smiling for a selfie on a coastal bluff above the ocean"
};

window.ACCOMPLISHMENTS = {
  santi: {
    name: "Santi",
    about: "",
    entries: [
    ],
    // Photos and videos, newest first. Photos use "src"; videos use "video" and "poster".
    // A "chapter" on an item starts a new group on the page from that item on.
    hero: { src: "/santi/hero.webp", w: 1160, h: 1500, alt: "Santi in a white Triangle United kit, about to strike the ball" },
    galleryTitle: "Soccer through the years",
    gallery: [
      { chapter: "Now", src: "/santi/soccer/2026-12-green-kit.jpg", w: 1200, h: 1600, caption: "Triangle United, December 2026", alt: "Santi standing on the field in the green Triangle United kit" },
      { video: "/santi/soccer/2026-11-varsity.mp4", poster: "/santi/soccer/2026-11-varsity-poster.jpg", w: 720, h: 1280, caption: "East Chapel Hill varsity, November 2026", alt: "Santi walking across the field in a white East jersey, number 13" },
      { src: "/santi/soccer/2026-05-pass.jpg", w: 1600, h: 1565, caption: "May 2026", alt: "Santi striking a pass in a white long-sleeve top" },
      { src: "/santi/soccer/goal-kick.jpg", w: 1456, h: 1600, caption: "Triangle United", alt: "Santi swinging into a kick beside the goal" },
      { src: "/santi/soccer/2026-04-touch.jpg", w: 1200, h: 1600, caption: "April 2026", alt: "Santi controlling the ball in a green Triangle United jersey" },
      { src: "/santi/soccer/2026-05-run.jpg", w: 1172, h: 1600, caption: "May 2026", alt: "Santi sprinting after the ball" },
      { src: "/santi/soccer/2026-05-dribble.jpg", w: 1120, h: 1600, caption: "May 2026", alt: "Santi stepping toward the ball" },
      { src: "/santi/soccer/2026-04-strike.jpg", w: 1264, h: 1600, caption: "April 2026", alt: "Santi running up to strike the ball" },
      { src: "/santi/soccer/plant-and-pass.jpg", w: 1600, h: 1067, caption: "Triangle United", alt: "Santi planting his foot to play the ball" },
      { src: "/santi/soccer/clearance.jpg", w: 552, h: 802, caption: "Triangle United", alt: "Santi kicking the ball in front of the goal" },
      { chapter: "2018 to 2020", src: "/santi/soccer/2020-10-triangle.jpg", w: 899, h: 1600, caption: "Triangle United, October 2020", alt: "Younger Santi smiling with a foot on the ball" },
      { video: "/santi/soccer/2019-09-corner.mp4", poster: "/santi/soccer/2019-09-corner-poster.jpg", w: 1280, h: 720, caption: "Corner kick, September 2019", alt: "Santi taking a corner kick" },
      { src: "/santi/soccer/2018-09-running.jpg", w: 1200, h: 1600, caption: "September 2018", alt: "Santi running across the field in a light blue jersey" },
      { chapter: "2015 to 2017", src: "/santi/soccer/2017-12-backyard.jpg", w: 1600, h: 1200, caption: "Backyard practice, December 2017", alt: "Santi kicking a ball in a sunny backyard" },
      { video: "/santi/soccer/2017-12-with-delfina.mp4", poster: "/santi/soccer/2017-12-with-delfina-poster.jpg", w: 1280, h: 720, caption: "With Delfina, December 2017", alt: "Santi and Delfina playing soccer in the backyard" },
      { src: "/santi/soccer/2017-10-medal.jpg", w: 1200, h: 1600, caption: "Chapel Hill United medal, October 2017", alt: "Santi smiling and holding up a medal" },
      { src: "/santi/soccer/2016-09-goal.jpg", w: 1600, h: 1060, caption: "September 2016", alt: "Santi kicking the ball, seen through the goal net" },
      { src: "/santi/soccer/2015-02-first-kicks.jpg", w: 1600, h: 1071, caption: "First kicks, February 2015", alt: "Little Santi kicking a ball in the garden" }
    ]
  },
  delfina: {
    name: "Delfina",
    about: "",
    entries: [
    ]
  }
};
