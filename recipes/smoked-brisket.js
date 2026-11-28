(function(t){(window.RECIPES = window.RECIPES || []).push({
  id: "smoked-brisket-hot-fast", img: "assets/smoked-brisket.jpg",
  title: t("Hot and Fast Smoked Brisket with Coffee Rub", "Brisket Ahumado Hot and Fast con Rub de Café"),
  tagline: t("A whole brisket with a dark coffee and pepper bark. Plan 6 to 8 hours in the smoker.", "Un brisket entero con corteza oscura de café y pimienta. Calcula de 6 a 8 horas en el ahumador."),
  category: t("Main / Smoker", "Plato fuerte / Ahumador"),
  family: t("It's spectacular, but it takes a lot of time to do it right.", "Es espectacular, pero requiere mucho tiempo para hacerlo bien."),
  prep: 45, cook: 420, rest: 120, complexity: 4, servings: 12,
  video: null,
  videoBy: t("AmazingRibs, Barbecue Bible and pitmaster methods", "AmazingRibs, Barbecue Bible y métodos de pitmasters"),
  source: "https://amazingribs.com/hot-and-fast-brisket/",
  groups: [
    {t: t("Meat", "Carne"), items: [
      {k:"brisket", q:10, u:"lb", n:t("whole packer brisket (point and flat)", "brisket entero (punta y plano)"), h:t("Choice or Prime, with a thick, even flat.", "Choice o Prime, con el plano grueso y parejo.")}
    ]},
    {t: t("Coffee rub", "Rub de café"), items: [
      {k:"salt", q:0.25, u:"cup", n:t("kosher salt", "sal kosher"), h:t("With Morton kosher salt, use only {tbsp:3}.", "Con sal kosher Morton, usa solo {tbsp:3}.")},
      {k:"pepper", q:0.25, u:"cup", n:t("coarse black pepper", "pimienta negra gruesa")},
      {k:"coffee", q:0.25, u:"cup", n:t("finely ground dark roast coffee", "café de tueste oscuro molido fino"), h:t("Espresso grind. Not instant.", "Molienda espresso. No instantáneo.")},
      {k:"paprika", q:2, u:"tbsp", n:t("smoked paprika", "pimentón ahumado")},
      {k:"sugar", q:2, u:"tbsp", n:t("dark brown sugar", "azúcar morena oscura")},
      {k:"garlic", q:1, u:"tbsp", n:t("garlic powder", "ajo en polvo")},
      {k:"onion", q:1, u:"tbsp", n:t("onion powder", "cebolla en polvo")},
      {k:"ancho", q:1, u:"tsp", n:t("ancho chile powder", "chile ancho en polvo")}
    ]},
    {t: t("Smoking and wrapping", "Para ahumar y envolver"), items: [
      {k:"wood", q:0, u:"", n:t("oak or cherry wood chunks, or pellets", "trozos de madera de roble o cerezo, o pellets")},
      {k:"paper", q:0, u:"", n:t("pink or unwaxed butcher paper", "papel de carnicero (butcher paper) rosado o sin cera"), h:t("Foil works but softens the bark.", "El aluminio sirve pero ablanda la corteza.")},
      {k:"thermo", q:0, u:"", n:t("probe or instant-read thermometer", "termómetro de sonda o de lectura instantánea")},
      {k:"cooler", q:0, u:"", n:t("dry cooler and clean towels, for the rest", "hielera seca y toallas limpias, para el reposo")}
    ]}
  ],
  sections: [
    {t: t("Prep", "Preparación"), steps: [
      {t:t("Trim", "Recorta"), x:t("Trim the hard fat and silver skin from the meat side. Leave {in:0.25} of fat on the fat cap. Round off sharp corners.", "Recorta la grasa dura y la piel plateada del lado de la carne. Deja {in:0.25} de grasa en la tapa. Redondea las esquinas."), use:["brisket"]},
      {t:t("Rub", "Pon el rub"), x:t("Mix the rub and coat every side evenly.", "Mezcla el rub y cubre todos los lados de forma pareja."), use:["salt","pepper","coffee","paprika","sugar","garlic","onion","ancho"], chef:t("With Morton kosher salt, use only {tbsp:3}. You can rub it the night before and refrigerate it uncovered.", "Con sal kosher Morton, usa solo {tbsp:3}. Puedes ponerlo la noche anterior y refrigerarlo sin tapar.")}
    ]},
    {t: t("Smoke", "Ahumar"), steps: [
      {t:t("Heat the smoker", "Calienta el ahumador"), x:t("Bring the smoker to {F:300} with oak or cherry wood.", "Lleva el ahumador a {F:300} con madera de roble o cerezo."), use:["wood"], temp:t("Smoker {F:300}", "Ahumador {F:300}")},
      {t:t("Smoke to {F:165}", "Ahúma hasta {F:165}"), x:t("Place the brisket fat side down with the probe in the thickest part of the flat. Close the lid and smoke 4 to 5 hours, until the bark is dark and set and the inside reads {F:165}.", "Coloca el brisket con la grasa abajo y la sonda en la parte más gruesa del plano. Cierra y ahúma de 4 a 5 horas, hasta que la corteza esté oscura y firme y marque {F:165}."), use:["thermo"], min:240, temp:t("{F:165} inside", "{F:165} por dentro")}
    ]},
    {t: t("Wrap", "Envolver"), steps: [
      {t:t("Wrap tight", "Envuelve apretado"), x:t("Wrap it tight in a double sheet of butcher paper and return it to the smoker.", "Envuélvelo apretado en doble hoja de papel de carnicero y regrésalo al ahumador."), use:["paper"]},
      {t:t("Cook until tender", "Cocina hasta que esté suave"), x:t("Cook at {F:300} another 2 to 3 hours, until it reads {F:200} to {F:205} and the probe slides in like soft butter.", "Cocina a {F:300} otras 2 a 3 horas, hasta que marque de {F:200} a {F:205} y la sonda entre como en mantequilla suave."), min:120, temp:t("{F:200} to {F:205} inside", "{F:200} a {F:205} por dentro"), chef:t("Go by feel, not the clock. The flat finishes before the point.", "Guíate por el tacto, no por el reloj. El plano termina antes que la punta.")}
    ]},
    {t: t("Rest and serve", "Reposar y servir"), steps: [
      {t:t("Rest 2 hours", "Reposa 2 horas"), x:t("Keep it wrapped and rest it 2 hours in the dry cooler, packed with towels.", "Déjalo envuelto y reposa 2 horas en la hielera seca, rodeado de toallas."), use:["cooler"], min:120, chef:t("Keep it above {F:140} while it rests. Do not skip this step.", "Mantenlo arriba de {F:140} mientras reposa. No te saltes este paso.")},
      {t:t("Slice", "Rebana"), x:t("Separate the point from the flat. Slice the flat across the grain, {in:0.25} thick. Cube the point. Serve with the juices from the paper.", "Separa la punta del plano. Rebana el plano contra la fibra, a {in:0.25}. Corta la punta en cubos. Sirve con los jugos del papel.")}
    ]}
  ],
  notes: [
    t("Plan 6 to 8 hours in the smoker, plus the 2 hour rest.", "Calcula de 6 a 8 horas en el ahumador, más las 2 horas de reposo."),
    t("Leftovers keep 3 to 4 days in the fridge. Reheat wrapped in foil at {F:250} until {F:165} inside.", "Las sobras duran de 3 a 4 días en el refrigerador. Recalienta en aluminio a {F:250} hasta {F:165} por dentro.")
  ]
});})(function(en,es){return {en:en,es:es};});
