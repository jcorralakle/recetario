(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "coctel-camaron-chapala", img: "assets/coctel-camaron.jpg",
  title: t("Chapala-Style Shrimp Cocktail", "Coctel de Camarón Estilo Chapala"),
  tagline: t("Cold poached shrimp in a tangy tomato, orange soda and chipotle sauce, topped with avocado.", "Camarón cocido y frío en salsa de tomate con refresco de naranja y chipotle, coronado con aguacate."),
  category: t("Appetizer / Seafood", "Entrada / Mariscos"),
  family: t("My Comadre Nancy's favorite 😊", "El favorito de mi Comadre Nancy 😊"),
  prep: 25, cook: 25, rest: 30, complexity: 2, servings: 6,
  video: "https://www.youtube.com/watch?v=Wc-fGygcHp0",
  videoBy: t("the YouTube video", "el video de YouTube"),
  source: "https://www.youtube.com/watch?v=Wc-fGygcHp0",
  groups: [
    {t: t("Cooking the shrimp", "Para cocer el camarón"), items: [
      {k:"ice", q:0, u:"", n:t("ice, for the ice water", "hielo, para el agua helada")},
      {k:"shrimp", q:1.5, u:"lb", n:t("raw shrimp, peeled and deveined", "camarón crudo, pelado y desvenado")},
      {k:"onion1", q:0.25, u:"", n:t("white onion, in one piece", "de cebolla blanca, en un trozo")},
      {k:"garlic", one:t("garlic clove", "diente de ajo"), w:1, q:2, u:"", n:t("garlic cloves", "dientes de ajo")},
      {k:"bay", one:t("bay leaf", "hoja de laurel"), w:1, q:2, u:"", n:t("bay leaves", "hojas de laurel")},
      {k:"peppercorn", one:t("black peppercorn", "pimienta negra entera"), q:8, u:"", w:1, n:t("black peppercorns", "pimientas negras enteras")},
      {k:"salt", q:1.25, u:"tsp", n:t("salt", "sal")}
    ]},
    {t: t("Sauce", "Salsa"), items: [
      {k:"ketchup", q:1.5, u:"cup", n:t("ketchup", "salsa cátsup (ketchup)")},
      {k:"lime", q:0.25, u:"cup", n:t("fresh lime juice", "jugo de limón recién exprimido"), h:t("Add up to {cup:0.333} after tasting.", "Sube hasta {cup:0.333} después de probar.")},
      {k:"oil", q:4, u:"tbsp", n:t("olive oil", "aceite de oliva")},
      {k:"soda", q:0.5, u:"cup", n:t("orange soda", "refresco de naranja")},
      {k:"chipotle", one:t("canned chipotle chile", "chile chipotle de lata"), w:1, q:3, u:"", n:t("canned chipotle chiles", "chiles chipotles de lata")},
      {k:"onion2", q:0.5, u:"cup", n:t("chopped white onion", "cebolla blanca picada")},
      {k:"cilantro", q:0.5, u:"cup", n:t("chopped cilantro", "cilantro picado")},
      {k:"maggi", q:0.25, u:"tsp", n:t("Maggi seasoning sauce", "jugo Maggi")},
      {k:"worc", q:1, u:"tsp", n:t("Worcestershire sauce", "salsa inglesa")}
    ]},
    {t: t("Serving", "Para servir"), items: [
      {k:"avocado", one:t("ripe avocado, or to taste", "aguacate maduro, o al gusto"), q:2, u:"", n:t("ripe avocados, or to taste", "aguacates maduros, o al gusto")},
      {k:"serrano", one:t("serrano chile, to taste", "chile serrano, al gusto"), q:2, u:"", n:t("serrano chiles, to taste", "chiles serranos, al gusto")},
      {k:"crackers", q:0, u:"", n:t("saltine crackers", "galletas saladas")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Chop and measure", "Pica y mide"), x:t("Chop the onion and cilantro finely. Remove the seeds from the chipotles. Stir the soda until the bubbles are gone.", "Pica finamente la cebolla y el cilantro. Quita las semillas a los chipotles. Revuelve el refresco hasta quitarle el gas."), use:["onion2","cilantro","chipotle","soda"]}
    ]},
    {t: t("Shrimp", "Camarón"), steps: [
      {t:t("Flavor the water", "Aromatiza el agua"), x:t("Bring {cup:6} of water to a boil. Add everything below and simmer 10 minutes.", "Pon a hervir {cup:6} de agua. Agrega lo de abajo y deja hervir suave 10 minutos."), use:["onion1","garlic","bay","peppercorn","salt"], min:10, temp:t("Boil {F:212}", "Hervor {F:212}")},
      {t:t("Cook the shrimp", "Cuece el camarón"), x:t("Turn the heat to medium-high and add the shrimp. Cook 2 to 3 minutes, only until pink and opaque. Taste one at 2 1/2 minutes.", "Ajusta a fuego medio alto y agrega el camarón. Cuece de 2 a 3 minutos, solo hasta que esté rosado y opaco. Prueba uno a los 2 minutos y medio."), use:["shrimp"], min:2.5, temp:t("{F:145} inside", "{F:145} al centro"), chef:t("Do not walk away. Thirty extra seconds makes them rubbery.", "No te alejes. Treinta segundos de más los dejan chiclosos.")},
      {t:t("Save the broth", "Guarda el caldo"), x:t("As soon as the shrimp are ready, ladle {cup:1.5} of broth into a heatproof jar and set it aside. Go straight to the next step.", "En cuanto esté el camarón, pasa {cup:1.5} de caldo a un frasco resistente al calor y apártalo. Sigue de inmediato con el siguiente paso.")},
      {t:t("Chill the shrimp", "Enfría el camarón"), x:t("Drain the shrimp right away and discard the onion, garlic, bay leaves and peppercorns. Put the shrimp in ice water for 5 minutes, drain well and refrigerate.", "Escurre el camarón de inmediato y desecha la cebolla, el ajo, el laurel y las pimientas. Pásalo a agua con hielo 5 minutos, escurre muy bien y refrigera."), use:["ice"], min:5, temp:t("Fridge {F:40} or colder", "Refrigerador {F:40} o menos")},
      {t:t("Cool the broth", "Enfría el caldo"), x:t("Set the jar in a bowl of cold water until the broth is cold. Change the water if it gets warm.", "Pon el frasco en un recipiente con agua fría hasta que el caldo esté frío. Cambia el agua si se calienta."), chef:t("Do not add the broth hot. Cool it in the jar in cold water.", "No agregues el caldo caliente. Enfríalo en el frasco en agua fría.")}
    ]},
    {t: t("Sauce", "Salsa"), steps: [
      {t:t("Blend the chipotle", "Licúa el chipotle"), x:t("Blend the soda and chipotles until completely smooth.", "Licúa el refresco con los chipotles hasta que quede bien molido."), use:["soda","chipotle"]},
      {t:t("Mix the sauce", "Mezcla la salsa"), x:t("In a large glass bowl, stir the chipotle blend with everything below.", "En un recipiente de vidrio grande, mezcla el chipotle licuado con lo de abajo."), use:["ketchup",{q:1,u:"cup",n:t("cold shrimp broth","caldo de camarón frío")},"lime","worc","maggi"], chef:t("Taste. Add more lime, or up to {cup:1.5} of broth in total, a splash at a time.", "Prueba. Agrega más limón, o hasta {cup:1.5} de caldo en total, poco a poco.")},
      {t:t("Add the shrimp", "Agrega el camarón"), x:t("Stir in the onion, cilantro, olive oil and cold shrimp.", "Incorpora la cebolla, el cilantro, el aceite de oliva y el camarón frío."), use:["onion2","cilantro","oil"]},
      {t:t("Chill", "Refrigera"), x:t("Cover and refrigerate 30 minutes.", "Tapa y refrigera 30 minutos."), min:30, temp:t("Fridge {F:40} or colder", "Refrigerador {F:40} o menos")}
    ]},
    {t: t("Serve", "Servir"), steps: [
      {t:t("Add avocado and serve", "Agrega el aguacate y sirve"), x:t("Dice the avocado and chop the serrano. Fold in the avocado at the very end. Spoon into cold glasses, top with more avocado and serrano, and serve with saltines.", "Corta el aguacate en cubos y pica el serrano. Agrega el aguacate hasta el final. Sirve en copas frías, corona con más aguacate y serrano, y acompaña con galletas."), use:["avocado","serrano","crackers"], chef:t("Avocado goes in last so it does not fall apart.", "El aguacate va al último para que no se deshaga.")}
    ]}
  ],
  notes: [t("Keep it cold. Eat within 2 days and add avocado only to what you serve.", "Mantenlo frío. Consúmelo en 2 días y agrega aguacate solo a lo que vayas a servir.")]
});})(function(en,es){return {en:en,es:es};});
