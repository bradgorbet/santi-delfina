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
  photoAlt: "Brad, Clarisa, Santi and Delfina smiling for a selfie on a coastal bluff above the ocean",
  // Family album, newest first. A "chapter" starts a new group on the page from that photo on.
  galleryTitle: "The four of us, through the years",
  gallery: [
    { chapter: "2025 to now", src: "/family/photos/2026-11-pier.jpg", w: 1024, h: 768, caption: "Manhattan Beach, November 2026", alt: "The four of us on the pier above the beach" },
    { src: "/family/photos/2026-07-overlook.jpg", w: 1600, h: 1200, caption: "Rocky Mountain National Park, July 2026", alt: "The four of us on a mountain overlook under big clouds" },
    { src: "/family/photos/2026-07-lake.jpg", w: 1200, h: 1600, caption: "Rocky Mountain National Park, July 2026", alt: "The four of us on a boulder beside an alpine lake" },
    { src: "/family/photos/2026-06-graduation.jpg", w: 1600, h: 1084, caption: "Delfina's promotion, June 2026", alt: "Delfina holding flowers and a certificate, with the family around her in front of green balloons" },
    { src: "/family/photos/2026-03-zipline.jpg", w: 1600, h: 899, caption: "Puerto Vallarta, March 2026", alt: "The four of us in helmets and harnesses beside a yellow truck" },
    { src: "/family/photos/2025-12-boat.jpg", w: 1600, h: 1400, caption: "Iguazú Falls, December 2025", alt: "The four of us in life jackets on a boat below the falls" },
    { src: "/family/photos/2025-12-rainbow.jpg", w: 1600, h: 1200, caption: "Iguazú Falls, December 2025", alt: "The four of us with a rainbow over the river behind" },
    { src: "/family/photos/2025-11-thanksgiving.jpg", w: 1600, h: 1200, caption: "Thanksgiving in Santa Barbara, November 2025", alt: "The four of us in a garden with mountains behind" },
    { src: "/family/photos/2025-09-blue-ridge.jpg", w: 1600, h: 1200, caption: "Pisgah, September 2025", alt: "The four of us above rolling blue mountains" },
    { src: "/family/photos/2025-05-state-cup.jpg", w: 1600, h: 1143, caption: "State Cup, May 2025", alt: "Santi wearing a medal, with Delfina, Brad and Clarisa" },
    { chapter: "2022 to 2024", src: "/family/photos/2024-11-harbor.jpg", w: 1600, h: 1200, caption: "Santa Barbara, November 2024", alt: "The four of us by the harbor with sailboats and mountains behind" },
    { src: "/family/photos/2024-11-sunset.jpg", w: 1600, h: 1200, caption: "Santa Barbara, November 2024", alt: "The four of us at sunset under an orange sky" },
    { src: "/family/photos/2024-11-thanksgiving.jpg", w: 1200, h: 1600, caption: "Thanksgiving, November 2024", alt: "The four of us behind a hedge in front of a green house" },
    { src: "/family/photos/2024-09-rafting.jpg", w: 1600, h: 1067, caption: "Whitewater rafting, September 2024", alt: "A yellow raft coming through white water" },
    { src: "/family/photos/2023-08-breakfast.jpg", w: 1600, h: 1200, caption: "Costa Rica, August 2023", alt: "The four of us at breakfast beside a pool" },
    { src: "/family/photos/2022-11-tree.jpg", w: 1200, h: 1600, caption: "Union Square, San Francisco, November 2022", alt: "The four of us in front of a giant Christmas tree" },
    { src: "/family/photos/2022-09-argentina.jpg", w: 1600, h: 1200, caption: "Argentina match in Miami, September 2022", alt: "The four of us in the stands behind an Argentina flag" },
    { chapter: "2019 to 2021", src: "/family/photos/2021-06-big-sur.jpg", w: 1600, h: 1200, caption: "Big Sur, June 2021", alt: "The four of us above a cove with turquoise water" },
    { src: "/family/photos/2021-06-painted-ladies.jpg", w: 1600, h: 1200, caption: "Alamo Square, San Francisco, June 2021", alt: "The four of us in front of the Painted Ladies houses" },
    { src: "/family/photos/2021-01-beach.jpg", w: 1600, h: 1200, caption: "Carolina Beach, January 2021", alt: "The four of us with the beach behind" },
    { src: "/family/photos/2020-11-thanksgiving.jpg", w: 1600, h: 1200, caption: "Thanksgiving, November 2020", alt: "The four of us side by side on a couch" },
    { src: "/family/photos/2019-12-raleigh.jpg", w: 1200, h: 1600, caption: "Raleigh, December 2019", alt: "The four of us in front of a decorated Christmas tree" },
    { src: "/family/photos/2019-12-tree.jpg", w: 1600, h: 1202, caption: "Bringing home the tree, December 2019", alt: "The four of us beside a van with a Christmas tree on the roof" },
    { src: "/family/photos/2019-08-boat.jpg", w: 1600, h: 1200, caption: "On the water, August 2019", alt: "The four of us sitting on a boat on bright blue water" },
    { chapter: "2016 to 2018", src: "/family/photos/2018-12-golden-gate.jpg", w: 1202, h: 1600, caption: "San Francisco, December 2018", alt: "The four of us on the beach near the Golden Gate Bridge" },
    { src: "/family/photos/2018-09-beach.jpg", w: 1600, h: 1199, caption: "Carolina Beach, September 2018", alt: "The four of us hugging at the edge of the waves" },
    { src: "/family/photos/2018-06-birthday.jpg", w: 1200, h: 1600, caption: "Santi's birthday, June 2018", alt: "The four of us behind a big smiling chocolate cake" },
    { src: "/family/photos/2017-10-pumpkins.jpg", w: 1600, h: 1200, caption: "Cary, October 2017", alt: "The four of us sitting among pumpkins" },
    { src: "/family/photos/2017-06-canoe.jpg", w: 1200, h: 1600, caption: "Chapel Hill, June 2017", alt: "The four of us on a dock in life jackets, holding paddles" },
    { src: "/family/photos/2017-06-summer.jpg", w: 1600, h: 1200, caption: "June 2017", alt: "The four of us smiling close together on the front step" },
    { src: "/family/photos/2016-12-castle.jpg", w: 1200, h: 1600, caption: "Magic Kingdom, December 2016", alt: "The four of us in front of the castle" },
    { src: "/family/photos/2016-11-beach.jpg", w: 1600, h: 1200, caption: "Santa Barbara, November 2016", alt: "The four of us leaning into a selfie on the beach" },
    { src: "/family/photos/2016-08-mendoza.jpg", w: 1600, h: 1200, caption: "Puente del Inca, Argentina, August 2016", alt: "The four of us bundled up in the snowy Andes" },
    { chapter: "2011 to 2015", src: "/family/photos/2015-11-beach.jpg", w: 1280, h: 960, caption: "Wrightsville Beach, November 2015", alt: "Delfina on Brad's shoulders with a hand over his eye, beside Santi and Clarisa" },
    { src: "/family/photos/2015-05-golden-gate.jpg", w: 1600, h: 1200, caption: "Golden Gate, May 2015", alt: "The four of us above the bay with the bridge in fog" },
    { src: "/family/photos/2015-04-zoo.jpg", w: 1280, h: 960, caption: "Santa Barbara Zoo, April 2015", alt: "The kids laughing on their parents' shoulders" },
    { src: "/family/photos/2014-08-bulls.jpg", w: 1200, h: 1600, caption: "Durham Bulls, August 2014", alt: "The four of us sitting with a Durham Bulls mascot statue" },
    { src: "/family/photos/2013-12-portrait.jpg", w: 1600, h: 1195, caption: "Family portrait, December 2013", alt: "The four of us in a studio portrait" },
    { src: "/family/photos/2013-10-pumpkin-patch.jpg", w: 1600, h: 1071, caption: "Durham, October 2013", alt: "The four of us in a pumpkin patch" },
    { src: "/family/photos/2013-09-punta-cana.jpg", w: 1600, h: 1200, caption: "Punta Cana, September 2013", alt: "The four of us on a wooden dock over green water" },
    { src: "/family/photos/2013-02-golden-gate.jpg", w: 1600, h: 1067, caption: "San Francisco, February 2013", alt: "The four of us waving with the Golden Gate Bridge behind" },
    { src: "/family/photos/2012-06-fire-truck.jpg", w: 1600, h: 1074, caption: "San Francisco, June 2012", alt: "The four of us in front of a fire truck" },
    { src: "/family/photos/2012-06-pool.jpg", w: 1600, h: 1066, caption: "June 2012", alt: "The four of us in a pool with an orange ball" },
    { src: "/family/photos/2012-05-overlook.jpg", w: 1600, h: 1074, caption: "San Francisco, May 2012", alt: "The four of us in winter hats with the bay behind" },
    { src: "/family/photos/2011-12-four.jpg", w: 640, h: 480, caption: "The first weeks as four, December 2011", alt: "Newborn Delfina with Santi, Clarisa and Brad" }
  ]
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
      { src: "/santi/soccer/2023-04-incoming.jpg", w: 1050, h: 1600, caption: "Triangle United, April 2023", alt: "Santi watching as the ball flies past the camera" },
      { src: "/santi/soccer/2023-04-argentina.jpg", w: 1600, h: 1159, caption: "Playing in Argentina, April 2023", alt: "Santi running on a turf field in Argentina" },
      { src: "/santi/soccer/2023-01-profile.jpg", w: 1159, h: 1600, caption: "January 2023", alt: "Santi walking across the turf in a yellow kit" },
      { chapter: "2021 to 2022", src: "/santi/soccer/2022-12-yellow.jpg", w: 1200, h: 1600, caption: "December 2022", alt: "Santi watching the play in a yellow kit" },
      { src: "/santi/soccer/2022-04-turf.jpg", w: 933, h: 1600, caption: "Triangle United, April 2022", alt: "Santi walking onto the turf in a gray jersey" },
      { src: "/santi/soccer/2022-04-number.jpg", w: 1036, h: 1600, caption: "April 2022", alt: "Santi in a gray jersey with his hand raised" },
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
    ],
    // Photos grouped by craft. "letters: true" lets each letter of her name be styled on its own.
    hero: { src: "/delfina/hero.webp", w: 891, h: 1500, letters: true, alt: "Delfina smiling and holding her painting of a red cardinal" },
    galleryTitle: "Made by Delfina",
    gallery: [
      { chapter: "Paint", src: "/delfina/art/2021-02-dog.jpg", w: 1200, h: 1600, caption: "Dog portrait, February 2021", alt: "Delfina holding up a painting of a tan dog on a gray background" },
      { src: "/delfina/art/2018-06-mural-palette.jpg", w: 1200, h: 1600, caption: "Emoji mural, June 2018", alt: "Delfina with a paint palette beside a wall of emoji faces" },
      { src: "/delfina/art/2018-06-mural-glasses.jpg", w: 1200, h: 1600, caption: "Mural painter, June 2018", alt: "Delfina in purple shutter glasses holding a paint palette" },
      { src: "/delfina/art/2017-10-wood.jpg", w: 1600, h: 1200, caption: "Painting on wood, October 2017", alt: "Delfina painting hearts on a wooden board" },
      { src: "/delfina/art/2017-01-pastels.jpg", w: 1200, h: 1600, caption: "Pastels at the easel, January 2017", alt: "Delfina at a small wooden easel with a box of pastels" },
      { src: "/delfina/art/2016-06-pottery-brush.jpg", w: 1600, h: 1200, caption: "Painting pottery, June 2016", alt: "Delfina painting a small ceramic piece beside a palette" },
      { src: "/delfina/art/2016-06-pottery.jpg", w: 1600, h: 1200, caption: "Star box, June 2016", alt: "Delfina behind a table with the ceramic star box she is painting" },
      { chapter: "Draw", src: "/delfina/art/2021-03-portrait.jpg", w: 1200, h: 1600, caption: "Portrait, March 2021", alt: "Delfina peeking over a pencil drawing of a girl with braids" },
      { src: "/delfina/art/2017-10-friends.jpg", w: 1200, h: 1600, caption: "Three friends, October 2017", alt: "Delfina holding a drawing of three people arm in arm" },
      { src: "/delfina/art/2016-11-dresses.jpg", w: 1600, h: 1200, caption: "Fancy dresses, November 2016", alt: "Delfina holding a large drawing of two people in dresses" },
      { src: "/delfina/art/2015-12-mermaid.jpg", w: 1200, h: 1600, caption: "Mermaid on the whiteboard, December 2015", alt: "Delfina smiling beside a whiteboard drawing of a mermaid" },
      { src: "/delfina/art/2015-07-whiteboard.jpg", w: 1600, h: 1200, caption: "Whiteboard, July 2015", alt: "Delfina drawing on a whiteboard with a red marker" },
      { src: "/delfina/art/2015-06-porch.jpg", w: 1600, h: 1200, caption: "Porch drawings, June 2015", alt: "Delfina behind a whiteboard covered in blue drawings" },
      { src: "/delfina/art/2013-10-crayons.jpg", w: 1195, h: 1600, caption: "Crayons, October 2013", alt: "Toddler Delfina drawing with a purple crayon" },
      { chapter: "Shape and stitch", src: "/delfina/art/2025-11-pottery.jpg", w: 1600, h: 1151, caption: "Mug and spiral bowl, November 2025", alt: "A handmade white mug and a bowl with a purple spiral, seen from above" },
      { src: "/delfina/art/2023-02-jellyfish.jpg", w: 1200, h: 1600, caption: "Crocheted jellyfish, February 2023", alt: "Two hands holding a gray crocheted jellyfish" },
      { src: "/delfina/art/2021-10-bubble-tea.jpg", w: 1017, h: 1600, caption: "Bubble tea, October 2021", alt: "Delfina dressed as a cup of bubble tea with black balloon pearls" },
      { src: "/delfina/art/2020-11-dreamcatcher.jpg", w: 1200, h: 1600, caption: "Dreamcatcher, November 2020", alt: "Delfina looking through a dreamcatcher with a yarn leaf" },
      { src: "/delfina/art/2020-11-yarn-leaf.jpg", w: 1200, h: 1600, caption: "Yarn leaf, November 2020", alt: "A leaf woven from orange, pink and yellow yarn" },
      { src: "/delfina/art/2020-09-clay.jpg", w: 1200, h: 1600, caption: "Clay pots, September 2020", alt: "Delfina kneeling beside a row of small clay pots" },
      { chapter: "Bake and carve", src: "/delfina/art/2020-02-cookies.jpg", w: 1600, h: 1200, caption: "Cookie decorating, February 2020", alt: "Delfina icing cookies while a cat watches from a stool" },
      { src: "/delfina/art/2017-10-pumpkin.jpg", w: 924, h: 1600, caption: "Pumpkin, October 2017", alt: "Delfina grinning behind a large carved pumpkin" },
      { src: "/delfina/art/2016-12-gingerbread.jpg", w: 930, h: 1600, caption: "Gingerbread house, December 2016", alt: "Delfina beaming behind a small gingerbread house" },
      { src: "/delfina/art/2015-05-flower-cookies.jpg", w: 1200, h: 1600, caption: "Flower cookies, May 2015", alt: "Delfina looking over flower-shaped cookies on sticks" }
    ]
  }
};
