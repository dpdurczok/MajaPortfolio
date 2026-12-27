const gallery = {
  "projects": {
    "pond": {
      "title": ["Dom nad stawem", "House by the pond"],
      "label": ["Katowice · Praktyki w Monochrom Architects", "Katowice · Internship at Monochrom Architects"],
      "description": ["Punktem wyjścia do przebudowy był dom z użytkowym poddaszem. Zaokrąglone narożniki ceglanej bryły nawiązują do miękkiej linii brzegu stawu. Od tarasu do lustra wody prowadzi łagodny spadek terenu.", "The original house had living space in the attic. The redesign gives the brick façade rounded corners that echo the curve of the shoreline. From the terrace, the garden slopes gently towards the pond."],
      "rows": [["pond-front", "pond-water"], ["pond-terrace", "pond-garden"]],
      "drawings": ["pond-elevation", "pond-west", "pond-section"]
    },
    "terrace": {
      "title": ["Dom z narożnym tarasem", "House with a corner terrace"],
      "label": ["Świerklany · Praktyki w Monochrom Architects", "Świerklany · Internship at Monochrom Architects"],
      "description": ["Przebudowa domu jednorodzinnego porządkuje układ wnętrz i nadaje bryle współczesny charakter. Dwa mieszkania, po jednym na każdej kondygnacji, mają osobne wejścia. W projekcie znalazły się też ogród zimowy i studio.", "The refurbishment reorganises the interior and gives the house a contemporary profile. Each of the two flats occupies its own floor and has a separate entrance. The design also includes a winter garden and a studio."],
      "rows": [["terrace-front", "terrace-door"]],
      "drawings": ["terrace-elevation", "terrace-section", "terrace-plan"]
    },
    "snake": {
      "title": ["Dom Wąż", "Dom Wąż (Snake House)"],
      "label": ["Praktyki w Monochrom Architects", "Internship at Monochrom Architects"],
      "description": ["Łuk elewacji prowadzi od wejścia do zadaszonego tarasu. Przez szerokie przeszklenia jadalni widać ogród i pola za domem.", "The curved façade leads from the entrance to a sheltered terrace. Wide dining room windows frame the garden and the fields beyond."],
      "rows": [["snake-garden", "snake-aerial"], ["snake-entry", "snake-dining"]],
      "role": ["Jako asystentka projektantów odpowiadałam za przygotowanie wizualizacji.", "As a design assistant, I produced the visualizations for the studio’s design."]
    },
    "plaza": {
      "title": ["Hotel", "Hotel"],
      "label": ["Ruda Śląska · Praktyki w Monochrom Architects", "Ruda Śląska · Internship at Monochrom Architects"],
      "description": ["Drugi etap budowy hotelu rozwija pierwotną koncepcję innej pracowni. Nowa część dopełnia istniejącą zabudowę, nawiązując do skali i kolorystyki pierwszego etapu.", "The second phase of the hotel builds on the original concept by another architecture studio. The extension complements the existing buildings by carrying through the scale and colour palette of the first phase."],
      "rows": [["plaza-front", "plaza-side"], ["plaza-entrance", "plaza-detail"]],
      "role": ["Jako asystentka projektantów odpowiadałam za przygotowanie wizualizacji.", "As a design assistant, I produced the visualizations for the studio’s design."]
    },
    "fence": {
      "title": ["Ogrodzenie i wjazd", "Boundary and entrance"],
      "label": ["Gierałtowice · Praktyki w Monochrom Architects", "Gierałtowice · Internship at Monochrom Architects"],
      "description": ["Front dużej działki wyznaczają ażurowe panele CreaZen firmy Betafence. Wzdłuż bocznej granicy gabiony przeplatają się z przęsłami o przekroju L, które łączą funkcję donicy i bariery. Wjazd zamyka brama ze stali kortenowskiej.", "Open CreaZen panels by Betafence run along the front of the large plot. Along the side boundary, gabions alternate with L-shaped sections that serve as both planters and barriers. A Corten steel gate marks the entrance."],
      "rows": [["fence-entry", "fence-slats"]],
      "drawings": ["fence-sections", "fence-gates"]
    },
    "house": {
      "title": ["Dom jednorodzinny", "Single-family house"],
      "label": ["Ożarowice", "Ożarowice"],
      "description": ["Zielone atria doświetlają wnętrza i ułatwiają przewietrzanie domu. Wspólna część dzienna łączy oddzielne strefy rodziców i dzieci.", "Planted courtyards bring daylight and fresh air into the house. A shared living area connects separate spaces for parents and children."],
      "rows": [["courtyard", "garden"]],
      "drawings": ["house-plan", "house-section", "wall"]
    },
    "pool": {
      "title": ["Pływalnia na Łące Igrowej", "Łąka Igrowa swimming pool"],
      "label": ["Gliwice", "Gliwice"],
      "description": ["Przeszklona ściana hali otwiera widok na drzewa Łąki Igrowej. Przy basenie olimpijskim zaplanowano strefę rekreacji, a na dachu i w atriach – zieleń.", "The pool hall looks out onto the trees of Łąka Igrowa. Planting continues across the roof and into the courtyards. A recreation area adjoins the Olympic-size pool."],
      "rows": [["lanes", "pool-park"]],
      "drawings": ["pool-plan", "pool-section"]
    },
    "housing": {
      "title": ["Zespół mieszkaniowy", "Housing complex"],
      "label": ["Czeladź", "Czeladź"],
      "description": ["Trasa pieszo-rowerowa biegnie śladem ścieżek wydeptanych przez mieszkańców. Wzdłuż trasy zwarta zabudowa stopniowo ustępuje miejsca wolnostojącym punktowcom.", "The walking and cycling route follows paths worn by local residents. Along it, closely spaced buildings gradually give way to freestanding towers."],
      "rows": [["roofs", "apartment"], ["site", "path"]],
      "drawings": ["facades", "floors", "typologies"],
      "mobileCover": "site"
    },
    "studio": {
      "title": ["Pracownia ceramiki", "Ceramics studio"],
      "label": ["Projekt wnętrza", "Interior design"],
      "description": ["Ze sklepu z ceramiką przy wejściu przechodzi się do pracowni z kołami garncarskimi. Piec do wypału stoi w centrum wnętrza, na osi wejścia.", "Visitors pass through the ceramics shop to reach the pottery wheels in the workshop. The kiln stands at the centre of the space, directly opposite the entrance."],
      "rows": [["shop", "workshop", "counter"]],
      "drawings": ["studio-section", "studio-plan", "ceiling"],
      "mobileCover": "workshop"
    },
    "tower": {
      "title": ["Radiostacja Gliwice", "Gliwice Radio Tower"],
      "label": ["Model 3D · Blender", "3D model · Blender"],
      "description": ["Model pokazuje, jak drewniana kratownica zwęża się ku szczytowi wieży. Dwa ujęcia z wnętrza konstrukcji pozwalają prześledzić układ belek.", "The model shows how the timber lattice tapers towards the top of the tower. Views looking up and down reveal how the beams intersect."],
      "rows": [["tower", "truss", "frame"]],
      "mobileCover": "truss"
    },
    "sketches": {
      "title": ["Szkice ołówkiem", "Pencil sketches"],
      "label": ["Rysunek odręczny", "Freehand drawing"],
      "description": ["Studia martwej natury, detalu architektonicznego i postaci w ruchu. Kreska i światłocień wydobywają kształt naczyń, profile gzymsów i proporcje sylwetki.", "Studies of still life, architectural details and a figure in motion. Line and shading describe the curves of vessels, the profiles of mouldings and the proportions of the figure."],
      "rows": [["still-life", "columns", "figure"]]
    }
  },
  "images": {
    "pond-front": [null, null, "Dom nad stawem od strony ogrodu", "Garden view of the house by the pond"],
    "pond-water": [null, null, "Widok na dom znad wody", "View of the house across the water"],
    "pond-terrace": [null, null, "Schody z ogrodu na zadaszony taras", "Garden steps leading to the covered terrace"],
    "pond-garden": [null, null, "Przeszklenia salonu i ceglana elewacja", "Living room glazing and brick façade"],
    "pond-elevation": [null, null, "Elewacja południowa", "South elevation"],
    "pond-west": [null, null, "Elewacja zachodnia", "West elevation"],
    "pond-section": [null, null, "Przekrój przez klatkę schodową", "Section through the staircase"],
    "terrace-front": [null, null, "Narożny taras i balkon od strony ogrodu", "Corner terrace and balcony facing the garden"],
    "terrace-door": [null, null, "Zadaszenie wejścia i zaokrąglona ściana", "Entrance canopy and curved wall"],
    "terrace-elevation": [null, null, "Elewacja zachodnia", "West elevation"],
    "terrace-section": [null, null, "Przekrój podłużny", "Longitudinal section"],
    "terrace-plan": [null, null, "Rzut piętra", "Upper floor plan"],
    "plaza-front": [null, null, "Dziedziniec między budynkami", "Courtyard between the buildings"],
    "plaza-side": [null, null, "Połączenie dwóch skrzydeł", "Junction of the two wings"],
    "plaza-entrance": [null, null, "Rozgałęziony słup przy wejściu", "Branching column at the entrance"],
    "plaza-detail": [null, null, "Narożnik z rdzawym pasem elewacji", "Rust-coloured cladding at the corner"],
    "fence-entry": [null, null, "Brama wjazdowa i podjazd", "Entrance gate and driveway"],
    "fence-slats": [null, null, "Ażurowe ogrodzenie wzdłuż drogi", "Open slatted fence along the street"],
    "still-life": [1, [40.3, 34, 82.8, 75.2], "Studia martwej natury", "Still life studies"],
    "columns": [1, [74.6, 76.4, 98.6, 99.9], "Detale architektoniczne", "Architectural details"],
    "figure": [1, [40.3, 76.6, 74.1, 99.8], "Studium ruchu", "Gesture study"],
    "floors": [5, null, "Rzuty kondygnacji", "Floor plans"],
    "facades": [6, null, "Elewacje i przekroje", "Elevations and sections"],
    "site": [7, [4.2, 14.2, 98.2, 88.6], "Układ zabudowy i przestrzeń wspólna", "Site layout and shared spaces"],
    "typologies": [8, null, "Typy mieszkań i układ funkcjonalny", "Apartment types and layouts"],
    "apartment": [9, [4.2, 5.9, 98.2, 94.1], "Salon z otwartą kuchnią", "Living room and open kitchen"],
    "roofs": [10, [4.4, 1.8, 98.1, 49.1], "Zielone dachy i tarasy", "Planted roofs and terraces"],
    "path": [10, [4.3, 50.9, 98.1, 98.6], "Ciąg pieszo-rowerowy między budynkami", "Pedestrian and cycle path between buildings"],
    "pool-plan": [12, null, "Rzuty i schemat funkcjonalny", "Floor plans and programme diagram"],
    "pool-section": [13, null, "Przekroje i elewacje", "Sections and elevations"],
    "lanes": [14, [4.4, 5.9, 98.2, 94.2], "Hala basenowa z widokiem na zieleń", "Pool hall overlooking the trees"],
    "pool-park": [15, [4.1, 5.9, 98, 94.1], "Pływalnia od strony parku", "Pool building seen from the park"],
    "house-plan": [17, null, "Rzuty parteru i piętra", "Ground and first floor plans"],
    "house-section": [18, null, "Przekrój i elewacje", "Section and elevations"],
    "wall": [19, null, "Przekrój techniczny i warstwy przegród", "Technical section and construction details"],
    "garden": [20, [4.9, 4.4, 98.6, 95.6], "Bryła domu od strony ogrodu", "House seen from the garden"],
    "courtyard": [21, [3.7, 3.7, 98.5, 96.3], "Wejście do domu przez zielone atrium", "Entrance through the planted courtyard"],
    "shop": [22, [35, 1.8, 98.4, 98.3], "Strefa sprzedaży ceramiki", "Ceramics shop"],
    "studio-plan": [23, null, "Rzut pracowni i sklepu", "Studio and shop floor plan"],
    "ceiling": [24, null, "Rzut sufitu", "Reflected ceiling plan"],
    "studio-section": [25, null, "Przekroje przez pracownię", "Studio sections"],
    "workshop": [26, [5.1, 18.1, 99, 81.7], "Stoły warsztatowe i ekspozycja ceramiki", "Workshop tables and ceramics display"],
    "counter": [27, [4.8, 16, 98.5, 79.8], "Lada i regały ekspozycyjne", "Counter and display shelves"],
    "tower": [28, [3.5, 1.4, 49.5, 98.2], "Model wieży radiowej", "Radio tower model"],
    "truss": [28, [50.7, 1.4, 99, 38.6], "Kratownica wieży od dołu", "Tower lattice from below"],
    "frame": [28, [50.7, 40.3, 99, 90], "Konstrukcja wieży z góry", "Tower structure from above"],
    "fence-sections": [null, null, "Przekroje i widoki ogrodzenia", "Fence sections and elevations"],
    "fence-gates": [null, null, "Trzy warianty bramy i furtki", "Three driveway and pedestrian gate options"],
    "snake-garden": [null, null, "Taras i zaokrąglona elewacja od strony ogrodu", "Terrace and curved façade from the garden"],
    "snake-aerial": [null, null, "Bryła domu z lotu ptaka", "Aerial view of the house"],
    "snake-entry": [null, null, "Wejście od strony podjazdu", "Entrance from the driveway"],
    "snake-dining": [null, null, "Widok z jadalni na taras", "View from the dining room towards the terrace"]
  }
};
