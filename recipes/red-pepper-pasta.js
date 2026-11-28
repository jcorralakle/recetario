(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "red-pepper-burrata-pasta", img: "assets/red-pepper-pasta.jpg",
  title: t("Creamy Red Pepper Pasta with Burrata", "Pasta Cremosa de Pimientos Rojos con Burrata"),
  tagline: t("Slow caramelized peppers blended into a silky sauce, topped with burrata.", "Pimientos caramelizados lentamente, licuados en una salsa sedosa y coronados con burrata."),
  category: t("Main / Pasta", "Plato fuerte / Pasta"),
  family: t("A different and delicious flavor. The burrata makes it amazing.", "Un sabor diferente y muy rico. La burrata le da un súper sabor."),
  prep: 20, cook: 65, rest: 0, complexity: 2, servings: 4,
  video: "https://www.youtube.com/watch?v=D3EKUM7gNt8",
  videoBy: t("the YouTube video", "el video de YouTube"),
  source: "https://www.youtube.com/watch?v=D3EKUM7gNt8",
  groups: [
    {t: t("Pepper sauce", "Salsa de pimientos"), items: [
      {k:"peppers", q:2.5, u:"lb", n:t("red bell peppers", "pimientos rojos")},
      {k:"shallot", one:t("shallot", "chalota"), w:1, q:2, u:"", n:t("shallots", "chalotas")},
      {k:"garlic", one:t("garlic clove", "diente de ajo"), w:1, q:4, u:"", n:t("garlic cloves", "dientes de ajo")},
      {k:"oil", q:2, u:"tbsp", n:t("olive oil", "aceite de oliva")},
      {k:"oregano", q:1, u:"tsp", n:t("dried oregano", "orégano seco")},
      {k:"thyme", q:1, u:"tsp", n:t("dried thyme", "tomillo seco")},
      {k:"salt", q:1.5, u:"tsp", n:t("kosher salt", "sal kosher")},
      {k:"pepper", q:0.75, u:"tsp", n:t("black pepper", "pimienta negra")},
      {k:"balsamic", q:0.25, u:"cup", n:t("balsamic vinegar", "vinagre balsámico")},
      {k:"stock", q:2, u:"cup", n:t("chicken stock", "caldo de pollo")},
      {k:"cream", q:0.25, u:"cup", n:t("heavy cream", "crema para batir")},
      {k:"parm", q:0.25, u:"cup", n:t("freshly grated Parmesan", "queso Parmesano recién rallado")}
    ]},
    {t: t("Pasta", "Pasta"), items: [
      {k:"pasta", q:1, u:"lb", n:t("pasta of your choice", "pasta de tu elección")},
      {k:"pastasalt", q:2, u:"tbsp", n:t("kosher salt, for the pasta water", "sal kosher, para el agua de la pasta")}
    ]},
    {t: t("Serving", "Para servir"), items: [
      {k:"burrata", q:8, u:"oz", n:t("burrata", "burrata")},
      {k:"parsley", q:0.25, u:"cup", n:t("chopped parsley", "perejil picado")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Cut and chop", "Corta y pica"), x:t("Cut the peppers into long, wide strips. Dice the shallots, mince the garlic and chop the parsley.", "Corta los pimientos en tiras largas y anchas. Pica las chalotas en cubos, el ajo y el perejil."), use:["peppers","shallot","garlic","parsley"]}
    ]},
    {t: t("Peppers", "Pimientos"), steps: [
      {t:t("Sauté the shallots", "Sofríe las chalotas"), x:t("In a large pot over medium heat, cook the shallots in the oil 2 to 3 minutes. Add the herbs and cook 1 minute more.", "En una olla grande a fuego medio, cocina las chalotas en el aceite de 2 a 3 minutos. Agrega las hierbas y cocina 1 minuto más."), use:["oil","shallot","oregano","thyme"], min:3, temp:t("Medium heat", "Fuego medio")},
      {t:t("Add the peppers", "Agrega los pimientos"), x:t("Add the peppers, salt and black pepper. Cook 30 minutes, stirring every few minutes.", "Agrega los pimientos, la sal y la pimienta. Cocina 30 minutos, revolviendo cada pocos minutos."), use:["peppers",{q:1,u:"tsp",n:t("kosher salt","sal kosher")},{q:0.5,u:"tsp",n:t("black pepper","pimienta negra")}], min:30, temp:t("Medium heat", "Fuego medio"), chef:t("If they stick or darken too fast, lower the heat and add a splash of water.", "Si se pegan o se doran muy rápido, baja el fuego y agrega un poco de agua.")},
      {t:t("Caramelize", "Carameliza"), x:t("Season again and cook 15 to 20 minutes more, until the peppers collapse. Now put the pasta water on to boil and take the burrata out of the fridge.", "Sazona otra vez y cocina de 15 a 20 minutos más, hasta que los pimientos se deshagan. Ahora pon a hervir el agua de la pasta y saca la burrata del refrigerador."), use:[{q:0.5,u:"tsp",n:t("kosher salt","sal kosher")},{q:0.25,u:"tsp",n:t("black pepper","pimienta negra")}], min:15, temp:t("Medium heat", "Fuego medio")}
    ]},
    {t: t("Sauce", "Salsa"), steps: [
      {t:t("Garlic and balsamic", "Ajo y balsámico"), x:t("Cook the garlic 1 to 2 minutes. Pour in the balsamic and scrape the bottom of the pot for 2 minutes.", "Cocina el ajo de 1 a 2 minutos. Vierte el balsámico y raspa el fondo de la olla 2 minutos."), use:["garlic","balsamic"], min:2},
      {t:t("Add the stock", "Agrega el caldo"), x:t("Pour in the stock and simmer 5 minutes.", "Vierte el caldo y hierve suave 5 minutos."), use:["stock"], min:5, temp:t("Simmer", "Hervor suave")},
      {t:t("Blend", "Licúa"), x:t("Turn off the heat and stir in the cream. Blend in batches until smooth. Add the Parmesan, blend 1 more minute, then taste and adjust.", "Apaga el fuego e incorpora la crema. Licúa por tandas hasta que quede suave. Agrega el Parmesano, licúa 1 minuto más, prueba y ajusta."), use:["cream","parm"], chef:t("Hot liquid: fill the blender halfway, open the lid vent and cover it with a towel.", "Líquido caliente: llena la licuadora a la mitad, abre la ventila de la tapa y cúbrela con un paño.")}
    ]},
    {t: t("Pasta and serve", "Pasta y servir"), steps: [
      {t:t("Boil the pasta", "Hierve la pasta"), x:t("Add the salt and pasta to the boiling water and cook until al dente. Save {cup:1} of the water, then drain.", "Agrega la sal y la pasta al agua hirviendo y cocina al dente. Guarda {cup:1} del agua y escurre."), use:["pasta","pastasalt"]},
      {t:t("Toss with sauce", "Mezcla con la salsa"), x:t("In a large bowl, toss the pasta with {cup:2} of sauce. Add more sauce or pasta water until every piece is coated.", "En un tazón grande, mezcla la pasta con {cup:2} de salsa. Agrega más salsa o agua de la pasta hasta cubrir cada pieza."), chef:t("Extra sauce keeps 3 to 4 days in the fridge.", "La salsa que sobre dura de 3 a 4 días en el refrigerador.")},
      {t:t("Plate", "Sirve"), x:t("Twirl the pasta into one nest per person. Split the burrata into one piece per plate, top with parsley and serve.", "Haz un nido de pasta por persona. Reparte la burrata, una porción por plato, agrega perejil y sirve."), use:["burrata","parsley"]}
    ]}
  ],
  notes: [t("Taste before adding more salt. The Parmesan and burrata add their own.", "Prueba antes de agregar más sal. El Parmesano y la burrata ya aportan.")]
});})(function(en,es){return {en:en,es:es};});
