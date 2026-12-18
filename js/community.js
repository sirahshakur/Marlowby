const cityDrops = {
  seattle: {
    tag: "PACIFIC NORTHWEST DROP",
    name: "Seattle, Washington",
    image: "images/seattle.png",
    imageAlt: "Seattle box with a green plaid blanket, a skateboard, cables and a Seattle stamp",
    summary: "Our Seattle box mixes cozy rainy day gear with Capitol Hill's local music and skate scene.",
    items: [
      "Heavyweight hand loomed wool lap blanket from a local textile mill",
      "Glow in the dark skate deck art print by Capitol Hill Printmakers",
      "Mini synth patch kit made by an independent music collective"
    ]
  },
  chicago: {
    tag: "WEST LOOP DROP",
    name: "Chicago, Illinois",
    image: "images/chicago.png",
    imageAlt: "Chicago box with a pink neon train light, a bag of coffee and a Chicago stamp",
    summary: "For Chicago, we teamed up with Lumina Glass & Neon in the West Loop to highlight classic theater signs and local light art.",
    items: [
      "Mini tabletop LED and glass light inspired by Chicago's L train",
      "Dark roast espresso beans from a neighborhood roaster",
      "Part of every box helped fund youth internships in glass bending"
    ]
  },
  twincities: {
    tag: "COMMUNITY DROP",
    name: "Twin Cities, Minnesota",
    image: "images/twin-cities.png",
    imageAlt: "Twin Cities box with a waist bag, an envelope and a Welcome to Minnesota sign",
    summary: "We partnered with Second Stitch Collective, a local nonprofit that offers paid sewing and design training for immigrant and refugee women.",
    items: [
      "Heavyweight reclaimed canvas travel pouch",
      "Embroidered Twin Cities Explorer Patch",
      "100% of partnership funds went toward paid studio hours and sewing certifications"
    ]
  },
  austin: {
    tag: "DAY TO NIGHT DROP",
    name: "Austin, Texas",
    image: "images/austin.png",
    imageAlt: "Austin box with a blue notebook, a playlist card, a gold ticket and an envelope",
    summary: "Built to take you from a slow morning on the porch to a fun night out in East Austin.",
    items: [
      "Morning journal and an acoustic local playlist",
      "East Austin mystery game kit with UV ink neighborhood maps",
      "VIP guest pass for two free tickets to a live downtown music show"
    ]
  }
};

const communityReviews = [
  {
    name: "Maya L.",
    stars: 5,
    text: "The Seattle blanket hasn't left my couch since it showed up."
  },
  {
    name: "Jordan T.",
    stars: 5,
    text: "Got the Chicago box for my dad's birthday. He put the little train light on his desk the same day and the coffee was gone in a week."
  },
  {
    name: "Samira P.",
    stars: 4,
    text: "Mine came a few days late. The Twin Cities pouch is really sturdy though, I use it for my pencils now."
  },
  { name: "Tasha O.", stars: 5, text: "Love the playlists!!" },
  {
    name: "Noah K.",
    stars: 4,
    text: "I couldn't figure out the synth kit at all but my little brother did. The blanket is nice."
  },
  {
    name: "Hannah B.",
    stars: 5,
    text: "We played the Austin mystery game with my cousins on a Friday night and it took us like two hours. Already want another one."
  }
];

function showCity(cityKey) {
  const city = cityDrops[cityKey];

  const tabs = document.querySelectorAll(".city-tab");
  tabs.forEach(function(tab) {
    tab.classList.remove("active");
  });
  document.getElementById("tab-" + cityKey).classList.add("active");

  const image = document.getElementById("city-image");
  image.src = city.image;
  image.alt = city.imageAlt;

  document.getElementById("city-tag").textContent = city.tag;
  document.getElementById("city-name").textContent = city.name;
  document.getElementById("city-summary").textContent = city.summary;

  let html = "";
  city.items.forEach(function (item) {
    html += '<li><span class="check">✓</span> ' + item + "</li>";
  });
  document.getElementById("city-items").innerHTML = html;
}

function makeStars(count) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= count) {
      stars += "★";
    } else {
      stars += "☆";
    }
  }
  return stars;
}

function showReviews() {
  let html = "";

  communityReviews.forEach(function (review) {
    html += '<article class="review-card">';
    html += '<div class="review-top">';
    html += '<h3 class="review-name">' + review.name + "</h3>";
    html += '<span class="review-stars">' + makeStars(review.stars) + "</span>";
    html += "</div>";
    html += '<p class="text-small">"' + review.text + '"</p>';
    html += "</article>";
  });

  document.getElementById("reviews").innerHTML = html;
}

showCity("seattle");
showReviews();
