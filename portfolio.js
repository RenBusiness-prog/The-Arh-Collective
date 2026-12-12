/* PORTFOLIO: every category here becomes a moving tile in "What we do"; clicking a tile opens its description and media.
   cover  = the picture shown on the moving tile (choose one that matches the category name)
   To ADD A PHOTO: put the file in the matching assets/ folder and add one line to that category's items:
     { src: "assets/floral/04-new-photo.jpg", alt: "Short description of the photo" },
   To ADD A VIDEO (an .mp4 plus a poster image):
     { video: "assets/brand/02-video.mp4", poster: "assets/brand/02-video.jpg", alt: "Short description" },
   To ADD A CATEGORY: copy one block below and change the text. */
window.ARCH_PORTFOLIO = [
  { id: "tables", title: "Tablescaping & table styling", cover: "assets/tables/03-candlelit.jpg",
    description: "Thoughtfully composed tables that bring together florals, linens, candlelight, tableware and considered details to shape the character of a gathering.",
    caption: "Tablescape",
    items: [
      { src: "assets/tables/03-candlelit.jpg", alt: "Candlelit table with a sculptural calla lily centrepiece, ribbed glassware and linen napkins" },
      { src: "assets/tables/01-calla-setting.jpg", alt: "Calla lilies and green stems on an oval walnut table with gold cutlery and linen napkins" },
      { src: "assets/tables/02-calla-menu.jpg", alt: "Place setting with a handwritten menu on linen, calla lilies and gold cutlery" } ] },
  { id: "floral", title: "Floral design", cover: "assets/floral/01-hydrangea.jpg",
    description: "Floral compositions shaped by form, movement, colour and season, from sculptural centrepieces to considered installations.",
    caption: "Floral",
    items: [
      { src: "assets/floral/01-hydrangea.jpg", alt: "Sculptural hydrangea and anthurium arrangement in a textured vase" },
      { src: "assets/floral/02-flowers-basin.jpg", alt: "Hands arranging yellow, green and burgundy flowers on a marble basin" },
      { src: "assets/floral/03-flowers-host-stand.jpg", alt: "Hands placing a bouquet of purple and yellow flowers on a host stand" } ] },
  { id: "planning", title: "Event planning & coordination", cover: "assets/events/02-lounge-guests.jpg",
    description: "From the first idea to the final guest departure, we can shape the plan, manage the moving parts and coordinate the details that bring an event together. This can include creative concept development, planning timelines, supplier coordination, logistics and on-the-day management.",
    caption: "Planning",
    items: [
      { src: "assets/events/02-lounge-guests.jpg", alt: "Four guests in a lounge with draped fabric and woven lamps" },
      { src: "assets/events/01-night-crowd.jpg", alt: "Guests gathered at an evening event under red light" },
      { src: "assets/events/03-dancing-guests.jpg", alt: "Guests dancing with red cups at a night event" },
      { src: "assets/events/04-nye-screen.jpg", alt: "Four guests seated in front of a lit New Year's Eve screen" } ] },
  { id: "styling", title: "Event styling", cover: "assets/styling/01-balloon-arch.jpg",
    description: "A cohesive visual language for gatherings and celebrations, bringing together setting, materials, lighting and detail.",
    caption: "Styling",
    items: [
      { src: "assets/styling/01-balloon-arch.jpg", alt: "Burgundy arched backdrop with a balloon garland, a floral table setting and hanging lanterns" },
      { src: "assets/styling/02-candlelit-dinner.jpg", alt: "Candlelit dinner table with a pink rose, a lamp and a plated scallop" } ] },
  { id: "spatial", title: "Spatial design", cover: "assets/spatial/01-polo-layout.jpg",
    description: "The considered arrangement and transformation of spaces through layout, furniture, materials, décor and the overall feel of a space.",
    caption: "Spatial",
    items: [
      { src: "assets/spatial/01-polo-layout.jpg", alt: "White lounge seating, glassware and striped umbrellas laid out on a polo field" },
      { video: "assets/spatial/02-signage-IMG_2069.mp4", poster: "assets/spatial/02-signage-IMG_2069.jpg", alt: "Signage being measured and placed on the Butcher Boyz building" },
      { video: "assets/spatial/03-signage-IMG_2070.mp4", poster: "assets/spatial/03-signage-IMG_2070.jpg", alt: "Signage being measured and placed on the Butcher Boyz wall" },
      { video: "assets/spatial/04-signage-IMG_2073.mp4", poster: "assets/spatial/04-signage-IMG_2073.jpg", alt: "Walking the courtyard to plan the signage" },
      { video: "assets/spatial/05-signage-IMG_2075.mp4", poster: "assets/spatial/05-signage-IMG_2075.jpg", alt: "Reviewing the courtyard space" } ] },
  { id: "brand", title: "Brand experiences", cover: "assets/brand/01-champagne-glasses.jpg",
    description: "Physical and experiential expressions of a brand: activations, pop-ups and environments designed to connect with people.",
    caption: "Brand",
    items: [
      { src: "assets/brand/01-champagne-glasses.jpg", alt: "Champagne glasses and an orange ice bucket on white lounge seating at a polo event" } ] },
  { id: "hospitality", title: "Hospitality experiences", cover: "assets/hospitality/02-steakhouse-night.jpg",
    description: "Guest-facing environments and moments shaped through thoughtful details, service touchpoints and a strong sense of place.",
    caption: "Hospitality",
    items: [
      { src: "assets/hospitality/01-server-neon-bull.jpg", alt: "Server greeting a guest in front of the glowing bull sign" },
      { src: "assets/hospitality/02-steakhouse-night.jpg", alt: "Butcher Boyz Steak House entrance at night with a glowing sign" },
      { src: "assets/hospitality/03-host-stand.jpg", alt: "Host stand with the bull logo and a bouquet of white hydrangeas" },
      { src: "assets/hospitality/04-server-apron.jpg", alt: "Server in a Butcher Boyz apron carrying plates and a wooden board" },
      { src: "assets/hospitality/05-lily-table.jpg", alt: "A white lily, a brass lamp and a wine glass on a window table" },
      { src: "assets/hospitality/06-booth-diner.jpg", alt: "Two guests dining in a leather booth beneath a mounted skull and a lantern" },
      { src: "assets/hospitality/07-lantern-table.jpg", alt: "Table set for two beneath a candlelit lantern on a black brick wall" } ] }
];
