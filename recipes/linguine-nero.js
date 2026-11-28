(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "linguine-nero-shrimp", img: "assets/linguine-nero.jpg",
  title: t("Linguine Nero with Shrimp", "Linguine Nero con Camarones"),
  tagline: t("Garlic and cayenne shrimp tossed with squid ink pasta in a glossy black sauce.", "Camarones con ajo y cayena con pasta en salsa negra brillante de tinta de calamar."),
  category: t("Main / Pasta", "Plato fuerte / Pasta"),
  family: t("It's my Dad's favorite.", "Es el favorito de mi Papá."),
  prep: 15, cook: 20, rest: 0, complexity: 2, servings: 4,
  video: "https://youtu.be/TLJh4wmS3wI",
  videoBy: "Cozinha à la Carte",
  source: "https://youtu.be/TLJh4wmS3wI",
  groups: [
    {t: t("Pasta", "Pasta"), items: [
      {k:"pasta", q:1, u:"lb", n:t("linguine or spaghetti", "linguine o espagueti")},
      {k:"pastasalt", q:1, u:"tbsp", n:t("salt, for the pasta water", "sal, para el agua de la pasta")}
    ]},
    {t: t("Shrimp", "Camarones"), items: [
      {k:"shrimp", q:1, u:"lb", n:t("large shrimp, peeled and deveined", "camarones grandes, pelados y desvenados")},
      {k:"oil1", q:2, u:"tbsp", n:t("olive oil", "aceite de oliva")},
      {k:"salt", q:0.5, u:"tsp", n:t("salt", "sal"), h:t("Low on purpose. The ink paste is salty.", "Poca a propósito. La tinta es salada.")},
      {k:"pepper", q:0.5, u:"tsp", n:t("black pepper", "pimienta negra")},
      {k:"cayenne", q:0.25, u:"tsp", n:t("cayenne pepper", "pimienta de cayena"), h:t("Use up to {tsp:0.5} for spicy.", "Usa hasta {tsp:0.5} si lo quieres picante.")}
    ]},
    {t: t("Ink sauce", "Salsa de tinta"), items: [
      {k:"oil2", q:2, u:"tbsp", n:t("olive oil", "aceite de oliva")},
      {k:"garlic", one:t("garlic clove", "diente de ajo"), w:1, q:4, u:"", n:t("garlic cloves", "dientes de ajo")},
      {k:"ink", q:1, u:"tsp", n:t("squid ink paste", "pasta de tinta de calamar"), h:t("Add a second spoon only after tasting.", "Agrega una segunda solo después de probar.")}
    ]},
    {t: t("Serving", "Para servir"), items: [
      {k:"lemon", q:1, u:"", n:t("lemon", "limón amarillo")},
      {k:"parsley", q:2, u:"tbsp", n:t("chopped parsley, optional", "perejil picado, opcional")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Start the water", "Pon el agua"), x:t("Put a large pot of water on to boil.", "Pon a hervir una olla grande de agua.")},
      {t:t("Season the shrimp", "Sazona los camarones"), x:t("Pat the shrimp very dry and season them.", "Seca muy bien los camarones y sazónalos."), use:["shrimp","salt","pepper","cayenne"]},
      {t:t("Chop", "Pica"), x:t("Chop the garlic finely. Chop the parsley.", "Pica finamente el ajo. Pica el perejil."), use:["garlic","parsley"]}
    ]},
    {t: t("Pasta and shrimp", "Pasta y camarones"), steps: [
      {t:t("Drop the pasta", "Echa la pasta"), x:t("When the water boils, add the salt and pasta. Cook it 2 minutes less than the box says.", "Cuando hierva el agua, agrega la sal y la pasta. Cocínala 2 minutos menos de lo que dice la caja."), use:["pasta","pastasalt"]},
      {t:t("Sear the shrimp", "Sella los camarones"), x:t("While the pasta boils, heat the oil in a large wide pan over medium-high. Sear the shrimp 1 minute per side, then move them to a plate.", "Mientras hierve la pasta, calienta el aceite en un sartén grande y ancho a fuego medio alto. Sella los camarones 1 minuto por lado y pásalos a un plato."), use:["oil1","shrimp"], min:1, temp:t("Medium-high", "Fuego medio alto"), chef:t("They finish in the sauce, so pull them early.", "Terminan de cocinarse en la salsa. Sácalos pronto.")}
    ]},
    {t: t("Ink sauce", "Salsa de tinta"), steps: [
      {t:t("Warm the garlic", "Calienta el ajo"), x:t("Turn the heat to medium. Warm the oil and garlic in the same pan for 1 minute. Do not brown it.", "Baja a fuego medio. Calienta el aceite y el ajo en el mismo sartén 1 minuto. No lo dores."), use:["oil2","garlic"], min:1, temp:t("Medium", "Fuego medio")},
      {t:t("Make the ink water", "Prepara el agua de tinta"), x:t("Scoop out {cup:1} of pasta water. Stir the ink into {cup:0.5} of it until fully black. Keep the rest.", "Saca {cup:1} del agua de la pasta. Disuelve la tinta en {cup:0.5} hasta que quede negra. Guarda el resto."), use:["ink"]},
      {t:t("Bubble the sauce", "Hierve la salsa"), x:t("Pour the ink water into the pan, let it bubble 1 minute and taste.", "Vierte el agua de tinta en el sartén, deja burbujear 1 minuto y prueba."), min:1},
      {t:t("Toss it all", "Mezcla todo"), x:t("Drain the pasta and add it to the pan with the shrimp. Toss 1 to 2 minutes, adding pasta water a splash at a time, until the sauce coats the noodles and the shrimp are opaque all the way through.", "Escurre la pasta y agrégala al sartén con los camarones. Mezcla de 1 a 2 minutos, con chorritos de agua de la pasta, hasta que la salsa cubra la pasta y los camarones estén opacos por dentro."), min:1, chef:t("Adjust the salt now, at the end.", "Ajusta la sal ahora, al final.")}
    ]},
    {t: t("Serve", "Servir"), steps: [
      {t:t("Finish and serve", "Termina y sirve"), x:t("Squeeze the lemon over the pasta, top with parsley and serve right away.", "Exprime el limón sobre la pasta, cubre con perejil y sirve de inmediato."), use:["lemon","parsley"]}
    ]}
  ],
  notes: [t("Too salty? A squeeze of lemon and a splash of pasta water balance it.", "¿Quedó salada? Un poco de limón y agua de la pasta la equilibran.")]
});})(function(en,es){return {en:en,es:es};});
