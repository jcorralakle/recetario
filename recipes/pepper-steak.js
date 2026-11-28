(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "filete-a-la-pimienta", img: "assets/pepper-steak.jpg",
  title: t("Filete a la Pimienta (Pepper Steak)", "Filete a la Pimienta"),
  tagline: t("Seared beef tenderloin in a brandy, cream and cracked pepper sauce.", "Lomo fino sellado en salsa de brandy, crema y pimienta triturada."),
  category: t("Main / Special occasion classic", "Plato fuerte / Clásico para ocasiones especiales"),
  family: t("A favorite of La Darling, George and Santi. They always ask me for it on their birthdays.", "El favorito de La Darling, George y Santi. Siempre me lo piden en sus cumpleaños."),
  prep: 15, cook: 30, rest: 10, complexity: 3, servings: 4,
  video: "https://www.youtube.com/watch?v=CNCMMD6Ws28",
  videoBy: t("the YouTube video", "el video de YouTube"),
  source: "https://www.youtube.com/watch?v=CNCMMD6Ws28",
  groups: [
    {t: t("Steak", "Carne"), items: [
      {k:"beef", q:1.5, u:"lb", n:t("beef tenderloin, one thick piece", "lomo fino de res, una pieza gruesa")},
      {k:"crust", q:5, u:"tbsp", n:t("whole black peppercorns, for the crust", "pimienta negra en grano, para la costra")},
      {k:"salt", q:0, u:"", n:t("coarse kosher or sea salt, to taste", "sal gruesa, al gusto")},
      {k:"oil", q:3, u:"tbsp", n:t("sunflower or other neutral oil", "aceite de girasol o aceite neutro")}
    ]},
    {t: t("Pan sauce", "Salsa"), items: [
      {k:"saucepep", q:1, u:"tbsp", n:t("whole black peppercorns, for the sauce", "pimienta negra en grano, para la salsa")},
      {k:"olive", q:1, u:"tbsp", n:t("olive oil", "aceite de oliva")},
      {k:"butter", q:2, u:"tbsp", n:t("unsalted butter, straight from the freezer", "mantequilla sin sal, directo del congelador")},
      {k:"brandy", q:0.5, u:"cup", n:t("brandy or cognac", "brandy o coñac")},
      {k:"gravy", q:3, u:"tbsp", n:t("beef gravy or reduced beef stock", "gravy o reducción de caldo de res"), h:t("Store bought works.", "De tienda funciona bien.")},
      {k:"dijon", q:1, u:"tbsp", n:t("Dijon mustard", "mostaza Dijon")},
      {k:"worc", q:1, u:"tbsp", n:t("Worcestershire sauce", "salsa inglesa")},
      {k:"hot", q:0, u:"", n:t("hot sauce (Tabasco), to taste", "salsa Tabasco, al gusto"), h:t("Start with a few drops.", "Empieza con unas gotas.")},
      {k:"cream", q:0.5, u:"cup", n:t("heavy cream", "crema para batir")}
    ]},
    {t: t("Serving", "Para servir"), items: [
      {k:"bread", q:1, u:"", n:t("loaf French bread", "pan francés"), h:t("Mashed potatoes or rice also work.", "El puré de papas o el arroz también sirven.")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Heat the oven", "Calienta el horno"), x:t("Heat the oven to {F:350}.", "Calienta el horno a {F:350}."), temp:t("Oven {F:350}", "Horno {F:350}")},
      {t:t("Crack the pepper", "Tritura la pimienta"), x:t("Crush the crust pepper and the sauce pepper separately in a heavy bag with the bottom of a skillet. Keep it coarse. Put the sauce pepper in its own small bowl before any raw meat comes near.", "Tritura por separado la pimienta de la costra y la de la salsa en una bolsa gruesa, con el fondo de un sartén. Déjala gruesa. Guarda la de la salsa en un tazón aparte antes de acercar la carne cruda."), use:["crust","saucepep"]},
      {t:t("Coat the steak", "Cubre el lomo"), x:t("Pat the meat dry and salt it. Spread the crust pepper on a plate and press every side into it until completely coated. Throw out any pepper left on the plate.", "Seca la carne y sálala. Extiende la pimienta de la costra en un plato y presiona todos los lados hasta cubrirla por completo. Tira la pimienta que quede en el plato."), use:["beef","salt","crust"]}
    ]},
    {t: t("Sear and roast", "Sellar y hornear"), steps: [
      {t:t("Sear every side", "Sella todos los lados"), x:t("Heat the oil in your heaviest skillet over medium-high. Sear until deeply browned, 2 to 3 minutes per side.", "Calienta el aceite en tu sartén más grueso a fuego medio alto. Sella hasta dorar bien, de 2 a 3 minutos por lado."), use:["oil"], min:2, temp:t("Medium-high", "Fuego medio alto"), chef:t("If the meat soaks up the oil, add a splash more.", "Si la carne absorbe el aceite, agrega un chorrito más.")},
      {t:t("Check the temperature", "Revisa la temperatura"), x:t("Check the center with a thermometer. Pull at {F:130} for medium rare or {F:140} for medium. If it is not there yet, roast at {F:350} about 10 minutes and check again.", "Revisa el centro con termómetro. Retira a {F:130} para término medio rojo o a {F:140} para término medio. Si falta, hornea a {F:350} unos 10 minutos y revisa otra vez."), min:10, temp:t("Oven {F:350}", "Horno {F:350}")},
      {t:t("Rest the meat", "Reposa la carne"), x:t("Rest the meat on a plate for 10 minutes. Throw out the burnt pepper in the pan and wipe it clean.", "Deja la carne reposar en un plato 10 minutos. Desecha la pimienta quemada y limpia el sartén."), min:10}
    ]},
    {t: t("Sauce", "Salsa"), steps: [
      {t:t("Warm the butter and pepper", "Calienta mantequilla y pimienta"), x:t("Put the olive oil, cold butter and sauce pepper in the clean pan on the lowest heat. Turn the rested meat in it on all sides, then take the meat out.", "Pon el aceite de oliva, la mantequilla fría y la pimienta de la salsa en el sartén limpio, a fuego mínimo. Pasa la carne reposada por todos lados y sácala."), use:["olive","butter","saucepep"], temp:t("Lowest heat", "Fuego mínimo")},
      {t:t("Add the brandy", "Agrega el brandy"), x:t("Take the pan off the burner and pour in the brandy. Return it to the heat and scrape up the browned bits until the brandy reduces by half.", "Retira el sartén de la hornilla y vierte el brandy. Regrésalo al fuego y raspa lo dorado hasta que el brandy se reduzca a la mitad."), use:["brandy"], chef:t("Brandy can catch fire. Pour it away from the flame.", "El brandy puede prenderse. Viértelo lejos de la llama.")},
      {t:t("Finish the sauce", "Termina la salsa"), x:t("Stir in the gravy, mustard, Worcestershire and hot sauce. Add the cream and whisk on low until dark and thick enough to coat a spoon.", "Incorpora el gravy, la mostaza, la salsa inglesa y el Tabasco. Agrega la crema y bate a fuego bajo hasta que oscurezca y cubra una cuchara."), use:["gravy","dijon","worc","hot","cream"], min:5, temp:t("Low heat", "Fuego bajo"), chef:t("If it bubbles hard, lift the pan off the heat.", "Si burbujea fuerte, levanta el sartén del fuego.")}
    ]},
    {t: t("Serve", "Servir"), steps: [
      {t:t("Slice and serve", "Rebana y sirve"), x:t("Put the meat and its juices back in the sauce, off the heat, to coat it. Slice the meat, strain the sauce if you want it smooth, spoon it over and serve with the bread.", "Regresa la carne y sus jugos a la salsa, fuera del fuego, para bañarla. Rebana, cuela la salsa si la quieres lisa, báñala y sirve con el pan."), use:["bread"]}
    ]}
  ],
  notes: [t("For a milder sauce, use less pepper in the sauce.", "Para una salsa más suave, usa menos pimienta en la salsa.")]
});})(function(en,es){return {en:en,es:es};});
