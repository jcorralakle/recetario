(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "barbacoa-slow-cooker", img: "assets/barbacoa.jpg",
  title: t("Slow Cooker Beef Barbacoa", "Barbacoa de Res en Olla de Cocción Lenta"),
  tagline: t("Chuck roast braised in banana leaf, beer and spices until it shreds.", "Chuck roast cocinado en hoja de plátano, cerveza y especias hasta que se deshebra."),
  category: t("Main / Mexican", "Plato fuerte / Mexicano"),
  family: t("Santi's favorite, especially the caldito. It's great for a hangover.", "La favorita de Santi, en especial el caldito, que queda buenísimo para las crudas."),
  prep: 25, cook: 360, rest: 10, complexity: 2, servings: 6,
  video: null,
  videoBy: t("Tasting Table and other slow cooker barbacoa recipes", "Tasting Table y otras recetas de barbacoa en olla lenta"),
  source: "https://www.tastingtable.com/1235485/slow-cooker-barbacoa-recipe/",
  groups: [
    {t: t("Meat and searing", "Carne y sellado"), items: [
      {k:"beef", q:3, u:"lb", n:t("beef chuck roast", "chuck roast de res"), h:t("You can use picanha, but it is leaner. It comes out firmer and drier, shreds poorly and gives a thinner caldito. Save the picanha for steaks and use chuck.", "Puedes usar picaña, pero es más magra. Queda más firme y seca, se deshebra mal y da un caldito más ligero. Guarda la picaña para los asados y usa chuck.")},
      {k:"salt", q:1, u:"tbsp", n:t("kosher salt, plus more to taste", "sal kosher, más al gusto")},
      {k:"pepper", q:1, u:"tsp", n:t("black pepper", "pimienta negra")},
      {k:"oil", q:2, u:"tbsp", n:t("neutral oil", "aceite neutro")}
    ]},
    {t: t("Cooking pot", "Para la olla"), items: [
      {k:"leaves", one:t("large banana leaf", "hoja de plátano grande"), q:2, u:"", w:1, n:t("large banana leaves", "hojas de plátano grandes"), h:t("Frozen at Latin markets. Thaw first.", "Congeladas en mercados latinos. Descongélalas primero.")},
      {k:"onion", q:0.5, u:"", n:t("large onion", "cebolla grande")},
      {k:"garlic", one:t("garlic clove", "diente de ajo"), w:1, q:3, u:"", n:t("garlic cloves", "dientes de ajo")},
      {k:"beer", q:1, u:"cup", n:t("beer", "cerveza")},
      {k:"broth", q:1, u:"cup", n:t("beef broth", "caldo de res")},
      {k:"vinegar", q:2, u:"tbsp", n:t("apple cider vinegar", "vinagre de manzana")},
      {k:"lime1", q:2, u:"tbsp", n:t("fresh lime juice", "jugo de limón fresco")},
      {k:"oregano", q:1, u:"tbsp", n:t("dried Mexican oregano", "orégano mexicano seco")},
      {k:"cumin", q:1, u:"tsp", n:t("ground cumin", "comino molido")},
      {k:"bay", one:t("bay leaf", "hoja de laurel"), w:1, q:2, u:"", n:t("bay leaves", "hojas de laurel")}
    ]},
    {t: t("Serving and caldito", "Para servir y caldito"), items: [
      {k:"lime2", q:1, u:"tbsp", n:t("fresh lime juice, to finish the meat", "jugo de limón fresco, para terminar la carne")},
      {k:"tortillas", one:t("corn tortilla", "tortilla de maíz"), q:18, u:"", w:1, n:t("corn tortillas", "tortillas de maíz"), h:t("Estimate: about 3 per person.", "Estimado: unas 3 por persona.")},
      {k:"onion2", q:0.5, u:"cup", n:t("chopped white onion", "cebolla blanca picada")},
      {k:"cilantro", q:0.5, u:"cup", n:t("chopped cilantro", "cilantro picado")},
      {k:"limes", one:t("lime, in wedges", "limón, en gajos"), q:3, u:"", w:1, n:t("limes, in wedges", "limones, en gajos")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Season the meat", "Sazona la carne"), x:t("Pat the meat dry, cut it into 3 large chunks and season all sides.", "Seca la carne, córtala en 3 trozos grandes y sazona todos los lados."), use:["beef","salt","pepper"]},
      {t:t("Slice and smash", "Rebana y machaca"), x:t("Slice the onion and smash the garlic.", "Rebana la cebolla y machaca el ajo."), use:["onion","garlic"]},
      {t:t("Soften the banana leaves", "Suaviza las hojas"), x:t("Pass each leaf over a flame or dip it in hot water until glossy. Lay them crosswise in the slow cooker with the ends hanging over.", "Pasa cada hoja por la llama o sumérgela en agua caliente hasta que brille. Colócalas en cruz en la olla con las puntas colgando."), use:["leaves"]}
    ]},
    {t: t("Sear", "Sellar"), steps: [
      {t:t("Brown the meat", "Dora la carne"), x:t("Heat the oil in a large skillet over medium-high. Sear in batches, 3 to 4 minutes per side, until deeply browned.", "Calienta el aceite en un sartén grande a fuego medio alto. Sella por tandas, de 3 a 4 minutos por lado, hasta dorar bien."), use:["oil"], min:3, temp:t("Medium-high", "Fuego medio alto"), chef:t("Do not crowd the pan.", "No amontones el sartén.")},
      {t:t("Scrape the pan with beer", "Raspa el sartén con cerveza"), x:t("Take the meat out. Pour the beer into the hot pan and scrape up every browned bit. Save this liquid for the pot.", "Saca la carne. Vierte la cerveza en el sartén caliente y raspa todo lo dorado. Guarda este líquido para la olla."), use:["beer"]}
    ]},
    {t: t("Slow cook", "Cocción lenta"), steps: [
      {t:t("Build the pot", "Arma la olla"), x:t("Put the onion and garlic on the leaves and the meat on top. Add everything below and the beer from the pan. Fold the leaves over and cover.", "Pon la cebolla y el ajo sobre las hojas y la carne encima. Agrega lo de abajo y la cerveza del sartén. Dobla las hojas y tapa."), use:["onion","garlic","oregano","cumin","bay","broth","vinegar","lime1"]},
      {t:t("Cook", "Cocina"), x:t("Cook on HIGH 6 hours, or LOW 8 to 10 hours. Keep the lid closed. It is done when a fork twists through with no resistance.", "Cocina en ALTA 6 horas, o en BAJA de 8 a 10 horas. No destapes. Está lista cuando un tenedor gira sin resistencia."), timers:[{min:360,l:t("HIGH","ALTA")},{min:480,l:t("LOW","BAJA")}], chef:t("Still firm? Give it one more hour.", "¿Sigue firme? Dale una hora más.")}
    ]},
    {t: t("Shred", "Deshebrar"), steps: [
      {t:t("Shred the meat", "Deshebra la carne"), x:t("Discard the bay and banana leaves. Move the meat to a bowl and shred it with two forks.", "Desecha el laurel y las hojas de plátano. Pasa la carne a un tazón y deshébrala con dos tenedores.")},
      {t:t("Make the caldito", "Prepara el caldito"), x:t("Strain the juices and skim off the fat. Mix some juice and the lime juice into the meat and add salt to taste. Keep the rest hot.", "Cuela los jugos y quita la grasa. Mezcla un poco de jugo y el limón con la carne y ajusta la sal. Mantén el resto caliente."), use:["lime2"]},
      {t:t("Rest", "Reposa"), x:t("Let the meat rest 10 minutes in its juices.", "Deja reposar la carne 10 minutos en sus jugos."), min:10}
    ]},
    {t: t("Serve", "Servir"), steps: [
      {t:t("Serve with caldito", "Sirve con el caldito"), x:t("Warm the tortillas. Serve the meat for tacos and the hot caldito in cups, with onion, cilantro and lime.", "Calienta las tortillas. Sirve la carne para tacos y el caldito caliente en tazas, con cebolla, cilantro y limón."), use:["tortillas","onion2","cilantro","limes"]}
    ]}
  ],
  notes: [
    t("LOW is more forgiving. HIGH gets dinner on the table sooner.", "En BAJA es más fácil que salga bien. En ALTA llega antes a la mesa."),
    t("Do not add extra liquid. The meat releases its own juices.", "No agregues más líquido. La carne suelta sus propios jugos."),
    t("For a smoky, spicy version, add 2 chipotles in adobo to the pot.", "Para una versión ahumada y picante, agrega 2 chipotles en adobo a la olla.")
  ]
});})(function(en,es){return {en:en,es:es};});
