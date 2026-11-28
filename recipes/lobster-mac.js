(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "capital-grille-lobster-mac", img: "assets/lobster-mac.jpg",
  title: t("Capital Grille Lobster Mac & Cheese", "Macarrones con Queso y Langosta estilo Capital Grille"),
  tagline: t("Five cheeses, campanelle and poached cold water lobster.", "Cinco quesos, pasta campanelle y langosta de agua fría."),
  category: t("Main course / Steakhouse", "Plato fuerte / Steakhouse"),
  family: t("A favorite of many. Spectacular for special occasions.", "Favorito de muchos. Espectacular para momentos especiales."),
  prep: 25, cook: 55, rest: 5, complexity: 3, servings: 4, modes: {main: 4, side: 6},
  video: "https://www.youtube.com/watch?v=OpWUBUYO85A&list=PLA7C_BM60ABJmXoxNXjnqJBXZrmn0RT22&index=12",
  videoBy: "Restaurant Recipe Recreations",
  source: "https://www.restaurantreciperecreations.com/the-capital-grille-lobster-mac-cheese/",
  groups: [
    {t: t("Lobster and stock", "Langosta y caldo"), items: [
      {k:"tails", one:t("cold water (Maine) lobster tail, {oz!:5}", "cola de langosta de agua fría (Maine), de {oz!:5}"), q:4, u:"", w:1, n:t("cold water (Maine) lobster tails, {oz!:5} each", "colas de langosta de agua fría (Maine), de {oz!:5} cada una"), h:t("Thaw fully if frozen. Florida tails turn tough.", "Descongélalas por completo. Las colas de Florida quedan duras.")}
    ]},
    {t: t("Pasta", "Pasta"), items: [
      {k:"pasta", q:0.5, u:"lb", n:t("campanelle pasta", "pasta campanelle"), h:t("Cavatappi also works.", "El cavatappi también sirve.")},
      {k:"pastasalt", q:1, u:"tbsp", n:t("kosher salt, for the pasta water", "sal kosher, para el agua de la pasta")}
    ]},
    {t: t("Cheese sauce", "Salsa de queso"), items: [
      {k:"cream", q:2, u:"cup", n:t("heavy cream", "crema para batir")},
      {k:"havarti", q:4, u:"oz", n:t("creamy Havarti", "queso Havarti cremoso")},
      {k:"grana", q:4, u:"oz", n:t("Grana Padano", "queso Grana Padano")},
      {k:"masc", q:4, u:"oz", n:t("mascarpone", "mascarpone")},
      {k:"cheddar", q:1, u:"oz", n:t("sharp white cheddar", "queso cheddar blanco fuerte")},
      {k:"salt", q:0, u:"", n:t("a pinch of kosher salt", "una pizca de sal kosher")}
    ]},
    {t: t("Topping", "Cubierta"), items: [
      {k:"panko", q:0.25, u:"cup", n:t("unseasoned panko breadcrumbs", "pan panko sin sazonar")},
      {k:"parm", q:0.25, u:"cup", n:t("freshly grated Parmesan", "queso Parmesano recién rallado")},
      {k:"butter", q:1, u:"tbsp", n:t("unsalted butter, melted, for the crumbs", "mantequilla sin sal derretida, para el panko")},
      {k:"brush", q:0.5, u:"tbsp", n:t("unsalted butter, melted, to brush the lobster", "mantequilla sin sal derretida, para barnizar la langosta")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Grate the cheese", "Ralla el queso"), x:t("Grate the cheeses from the block. Leave the mascarpone out to soften.", "Ralla los quesos de bloque. Deja el mascarpone afuera para que se suavice."), use:["havarti","grana","cheddar","masc"], chef:t("Bagged shredded cheese does not melt smooth.", "El queso rallado de bolsa no se derrite suave.")},
      {t:t("Shell the lobster", "Pela la langosta"), x:t("Cut along the top of each shell with kitchen shears and pull out the raw meat. Keep the shells.", "Corta cada caparazón por arriba con tijeras de cocina y saca la carne cruda. Guarda los caparazones."), use:["tails"]}
    ]},
    {t: t("Lobster", "Langosta"), steps: [
      {t:t("Poach 2 minutes", "Escalfa 2 minutos"), x:t("Bring {in:1.5} of water to a gentle simmer. Poach the meat 2 minutes and lift it out. Keep the water in the pot.", "Lleva {in:1.5} de agua a hervor suave. Escalfa la carne 2 minutos y sácala. Deja el agua en la olla."), min:2, temp:t("Gentle simmer", "Hervor suave"), chef:t("It finishes in the oven. Do not boil it hard.", "Termina de cocinarse en el horno. No la hiervas fuerte.")},
      {t:t("Cut and chill", "Corta y refrigera"), x:t("Pat the lobster dry and cut it into {in:1} chunks. Split into two equal halves and refrigerate until you assemble.", "Seca la langosta y córtala en trozos de {in:1}. Divide en dos mitades iguales y refrigera hasta armar.")},
      {t:t("Make the stock", "Haz el caldo"), x:t("Put the shells back in the poaching water, adding water to just cover them. Simmer 20 to 30 minutes, then strain.", "Regresa los caparazones al agua de cocción y agrega agua apenas para cubrirlos. Hierve suave de 20 a 30 minutos y cuela."), min:20, temp:t("Simmer", "Hervor suave")}
    ]},
    {t: t("Pasta", "Pasta"), steps: [
      {t:t("Boil the pasta short", "Hierve la pasta menos tiempo"), x:t("Boil the pasta in salted water 3 minutes less than the al dente time on the box. Drain, rinse with cold water and set aside.", "Cocina la pasta en agua con sal 3 minutos menos que el tiempo al dente de la caja. Escurre, enjuaga con agua fría y reserva."), use:["pasta","pastasalt"], chef:t("Do this while the stock simmers.", "Hazlo mientras hierve el caldo.")}
    ]},
    {t: t("Sauce", "Salsa"), steps: [
      {t:t("Heat the oven and cream", "Calienta el horno y la crema"), x:t("Heat the oven to {F:375} with the rack in the center. Bring the cream to a gentle simmer in a large sauté pan, then turn the heat to low.", "Calienta el horno a {F:375} con la rejilla al centro. Lleva la crema a hervor suave en un sartén grande y baja el fuego."), use:["cream"], temp:t("Oven {F:375}", "Horno {F:375}")},
      {t:t("Melt the cheeses", "Derrite los quesos"), x:t("On low heat, add the cheeses a handful at a time and whisk until each one melts. Add the salt and {tbsp:1} to {tbsp:2} of lobster stock. Hold on low 5 minutes, until the sauce coats the back of a spoon.", "A fuego bajo, agrega los quesos por puños y bate hasta que cada uno se derrita. Agrega la sal y de {tbsp:1} a {tbsp:2} de caldo de langosta. Mantén 5 minutos a fuego bajo, hasta que la salsa cubra el dorso de una cuchara."), use:["havarti","grana","cheddar","masc","salt"], min:5, temp:t("Low heat", "Fuego bajo"), chef:t("Taste before adding more salt. The cheese has plenty.", "Prueba antes de agregar más sal. El queso ya tiene bastante.")}
    ]},
    {t: t("Bake", "Horno"), steps: [
      {t:t("Fill the dish", "Llena el refractario"), x:t("Mix the pasta and one half of the lobster into the sauce. Pour into an oven-safe dish.", "Mezcla la pasta y una mitad de la langosta con la salsa. Pasa a un refractario para horno."), chef:t("Use a 2 quart dish for 4 main plates and a 4 quart dish for 8.", "Usa un refractario de 2 litros para 4 platos fuertes y de 4 litros para 8.")},
      {t:t("Add the topping", "Pon la cubierta"), x:t("Stir the panko, Parmesan and butter until every crumb is moist and spread it over the pasta. Set the other half of the lobster on top and brush it with butter.", "Mezcla el panko, el Parmesano y la mantequilla hasta humedecer todo y repártelo sobre la pasta. Pon encima la otra mitad de la langosta y barnízala con mantequilla."), use:["panko","parm","butter","brush"]},
      {t:t("Bake", "Hornea"), x:t("Bake 10 to 15 minutes, until the edges bubble, the crumbs are golden and the center reads {F:165}.", "Hornea de 10 a 15 minutos, hasta que las orillas burbujeen, el panko esté dorado y el centro marque {F:165}."), min:10, temp:t("{F:375}", "{F:375}")},
      {t:t("Rest and serve", "Reposa y sirve"), x:t("Rest 5 minutes so the sauce sets, then serve.", "Deja reposar 5 minutos para que la salsa espese y sirve."), min:5}
    ]}
  ],
  notes: [t("Extra lobster stock freezes well for soups or risotto.", "El caldo de langosta que sobre se congela bien para sopas o risotto.")]
});})(function(en,es){return {en:en,es:es};});
