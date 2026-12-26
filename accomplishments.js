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
      { chapter: "2024 to 2025", src: "/santi/soccer/2025-06-chase.jpg", w: 1600, h: 1200, caption: "Triangle United, June 2025", alt: "Santi sprinting after the ball" },
      { src: "/santi/soccer/2025-06-midfield.jpg", w: 1200, h: 1600, caption: "Triangle United, June 2025", alt: "Santi on the field in a green Triangle United jersey" },
      { src: "/santi/soccer/2025-02-night.jpg", w: 1200, h: 1600, caption: "Night game, February 2025", alt: "Santi calling to teammates under the lights" },
      { video: "/santi/soccer/2025-01-game.mp4", poster: "/santi/soccer/2025-01-game-poster.jpg", w: 720, h: 1280, caption: "Triangle United, January 2025", alt: "Santi running through a game in a white jersey" },
      { src: "/santi/soccer/2024-10-strike.jpg", w: 1600, h: 1200, caption: "Triangle United, October 2024", alt: "Santi striking the ball with an opponent chasing" },
      { src: "/santi/soccer/2024-03-free-kick.jpg", w: 1600, h: 732, caption: "March 2024", alt: "Santi running up to the ball in a yellow jersey" },
      { chapter: "2023", src: "/santi/soccer/2023-10-middle-school.jpg", w: 631, h: 1600, caption: "Middle school season, October 2023", alt: "Santi smiling as he walks off the field in his middle school kit" },
      { src: "/santi/soccer/2023-09-midfield.jpg", w: 1108, h: 1600, caption: "Triangle United, September 2023", alt: "Santi playing in a black and gray Triangle United kit" },
      { src: "/santi/soccer/2023-08-field.jpg", w: 1220, h: 1600, caption: "August 2023", alt: "Santi walking up the field in a black and gray kit" },
      { src: "/santi/soccer/2023-04-incoming.jpg", w: 1050, h: 1600, caption: "Triangle United, April 2023", alt: "Santi watching as the ball flies past the camera" },
      { src: "/santi/soccer/2023-04-argentina.jpg", w: 1600, h: 1159, caption: "Playing in Argentina, April 2023", alt: "Santi running on a turf field in Argentina" },
      { src: "/santi/soccer/2023-03-stride.jpg", w: 1235, h: 1600, caption: "Triangle United, March 2023", alt: "Santi jogging across the field in yellow socks" },
      { src: "/santi/soccer/2023-01-profile.jpg", w: 1159, h: 1600, caption: "January 2023", alt: "Santi walking across the turf in a yellow kit" },
      { src: "/santi/soccer/2023-01-number-23.jpg", w: 1324, h: 1600, caption: "Number 23, January 2023", alt: "Santi from behind, wearing number 23" },
      { chapter: "2021 to 2022", src: "/santi/soccer/2022-12-yellow.jpg", w: 1200, h: 1600, caption: "December 2022", alt: "Santi watching the play in a yellow kit" },
      { src: "/santi/soccer/2022-10-run.jpg", w: 1142, h: 1600, caption: "October 2022", alt: "Santi running with his arms out in a yellow kit" },
      { src: "/santi/soccer/2022-04-turf.jpg", w: 933, h: 1600, caption: "Triangle United, April 2022", alt: "Santi walking onto the turf in a gray jersey" },
      { src: "/santi/soccer/2022-04-number.jpg", w: 1036, h: 1600, caption: "April 2022", alt: "Santi in a gray jersey with his hand raised" },
      { src: "/santi/soccer/2022-04-header.jpg", w: 1200, h: 1600, caption: "Winning a header, April 2022", alt: "Santi winning a header" },
      { src: "/santi/soccer/2021-11-evening.jpg", w: 1200, h: 1600, caption: "Triangle United, November 2021", alt: "Santi ready to defend at an evening game" },
      { src: "/santi/soccer/2021-10-point.jpg", w: 949, h: 1600, caption: "October 2021", alt: "Santi walking across a sunny field in a gray jersey" },
      { src: "/santi/soccer/2021-09-ready.jpg", w: 1200, h: 1600, caption: "Triangle United, September 2021", alt: "Santi smiling with a ball under his arm" },
      { src: "/santi/soccer/2021-05-slushy.jpg", w: 1200, h: 1600, caption: "Slushy break, May 2021", alt: "Santi in uniform holding up a slushy" },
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
