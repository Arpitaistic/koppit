var PRODUCTS = [
    {
      s: "lava-lamp",
      n: "Lava Lamp",
      c: "room",
      r: 1299,
    },
    {
      s: "retro-speaker",
      n: "Retro Speaker",
      c: "tech",
      r: 1499,
    },
    {
      s: "smiley-planter",
      n: "Smiley Planter (plant included)",
      c: "room",
      r: 449,
    },
    {
      s: "disco-ball",
      n: "Disco Ball",
      c: "room",
      r: 599,
    },
    {
      s: "pixel-keycaps",
      n: "Pixel Keycaps",
      c: "desk",
      r: 699,
    },
    {
      s: "flower-mug",
      n: "Flower Mug",
      c: "desk",
      r: 399,
    },
    {
      s: "flower-headphones",
      n: "Flower Headphones",
      c: "tech",
      r: 1999,
    },
    {
      s: "checker-keyboard",
      n: "Checker Keyboard Set",
      c: "desk",
      r: 2499,
    },
    {
      s: "flower-tote",
      n: "Flower Tote",
      c: "carry",
      r: 499,
    },
    {
      s: "checker-bottle",
      n: "Checker Bottle",
      c: "carry",
      r: 699,
    },
    {
      s: "crescent-sling",
      n: "Crescent Sling",
      c: "carry",
      r: 899,
    },
    {
      s: "round-sunglasses",
      n: "Round Sunglasses",
      c: "carry",
      r: 599,
    },
    {
      s: "chunky-sneakers",
      n: "Chunky Sneakers",
      c: "wear",
      r: 1999,
    },
    {
      s: "fuzzy-socks",
      n: "Fuzzy Socks",
      c: "wear",
      r: 249,
    },
    {
      s: "lavender-hoodie",
      n: "Lavender Hoodie",
      c: "wear",
      r: 1499,
    },
    {
      s: "bucket-hat",
      n: "Bucket Hat",
      c: "wear",
      r: 499,
    },
    {
      s: "flower-power-bank",
      n: "Flower Power Bank",
      c: "tech",
      r: 1199,
    },
    {
      s: "bloom-earbuds",
      n: "Bloom Earbuds",
      c: "tech",
      r: 1799,
    },
    {
      s: "instant-camera",
      n: "Pink Instant Camera",
      c: "tech",
      r: 4999,
    },
    {
      s: "phone-stand",
      n: "Clear Fold Phone Stand",
      c: "tech",
      r: 349,
    },
  ],
  DETAILS = {
    "lava-lamp": [
      "A statement mood lamp that adds a little atmosphere to your space.",
      "Cream dome shade|Purple and amber lava globe|Front dial",
    ],
    "retro-speaker": [
      "Old-school shape, see-through lilac shell, main character sound corner.",
      "Translucent lilac body|Carry handle|Front dials and display",
    ],
    "smiley-planter": [
      "A happy little plant buddy for your favourite corner.",
      "Plant included|Cream pot with a smiley face|Little feet",
    ],
    "disco-ball": [
      "A reflective statement piece that brings playful energy to any room.",
      "Mirror tiles|Hanging chain",
    ],
    "pixel-keycaps": [
      "Colourful keycaps that make your everyday desk more expressive.",
      "Pixel icon designs|Pink, blue and white mix|Keyboard not included",
    ],
    "flower-mug": [
      "A playful mug made for slow mornings.",
      "Butter yellow finish|Raised flower|Wavy checker base",
    ],
    "flower-headphones": [
      "Cherry-red cans with a flower on the side. Volume up, vibe up.",
      "Over-ear shape|Cream cushions|Flower and checker details",
    ],
    "checker-keyboard": [
      "A statement keyboard with checker-era energy.",
      "Lilac, cream and yellow keys|Mouse and desk mat in the photo are separate items",
    ],
    "flower-tote": [
      "An expressive everyday tote for your essentials.",
      "Bright orange canvas look|Long straps|Big flower print",
    ],
    "checker-bottle": [
      "A colourful hydration buddy for everyday adventures.",
      "Mint green body|Black loop cap|Flower and checker print",
    ],
    "crescent-sling": [
      "A bold crescent sling for hands-free days.",
      "Cobalt blue|White zipper|Adjustable strap",
    ],
    "round-sunglasses": [
      "Round tortoiseshell shades that finish the fit.",
      "Deep olive lenses|Gold flower hinges",
    ],
    "chunky-sneakers": [
      "Everyday sneakers with a playful statement sole.",
      "White upper|Chunky yellow sole|Lilac flower detail",
    ],
    "fuzzy-socks": [
      "Cosy socks with a soft-launch kind of cute.",
      "Pink fuzzy look|White cuffs|Embroidered daisy",
    ],
    "lavender-hoodie": [
      "An easy layer with a relaxed feel.",
      "Lavender shade|Embroidered flower|Drawstring hood",
    ],
    "bucket-hat": ["An easy statement piece for sunny fits.", "Bright orange|Embroidered daisy"],
    "flower-power-bank": [
      "A charging buddy with its own cable and a lot of personality.",
      "Smoky see-through body|Attached USB-C cable|10,000 mAh (to be confirmed)",
    ],
    "bloom-earbuds": [
      "Cream earbuds in a flower-printed case.",
      "Clear flip lid|Lilac wave and flower design",
    ],
    "instant-camera": [
      "Snap it, shake it, stick it on the wall.",
      "Pastel pink body|Wrist strap with flower charm",
    ],
    "phone-stand": [
      "A clear foldable stand for hands-free scrolling.",
      "Foldable hinge|Lilac grips|Phone not included",
    ],
  };
var CATEGORIES = ["room", "desk", "carry", "tech", "wear"],
  COLOURS = ["#FFC9B0", "#A9C7FF", "#D5F77A", "#FFB36B", "#F4D77D"],
  findProduct = (t) => PRODUCTS.find((a) => a.s === t),
  productImage = (t) => window.__I["p/" + t + ".webp"],
  capitalize = (t) => t[0].toUpperCase() + t.slice(1);
export { PRODUCTS, DETAILS, CATEGORIES, COLOURS, findProduct, productImage, capitalize };
