/* =========================================================
   GeschichteLab – Video-Drehbücher
   Jede Szene: Bild (Wikimedia Commons, gemeinfrei / frei),
   Titel, Untertitel und Sprechertext.
   ========================================================= */

export const videos = [
  {
    id: "revolution",
    topic: "franzoesische-revolution",
    title: "Die Französische Revolution",
    subtitle: "1789–1799",
    description: "Von der Bastille bis zur Republik: Wie eine Krise der alten Ordnung in Revolution, Terror und neue Freiheiten mündet.",
    merksatz: "1789 begann ein neues politisches Denken: Herrschaft sollte auf Verfassung, Menschenrechten und der Zustimmung der Bürger beruhen.",
    scenes: [
      {
        img: "bastille", file: "Prise de la Bastille clean.jpg",
        year: "1789", title: "Die Bastille fällt",
        caption: "Am 14. Juli 1789 stürmt die Pariser Bevölkerung die Bastille – das Symbol königlicher Willkür.",
        narr: "Paris, 14. Juli 1789. Die Bevölkerung stürmt die Bastille, ein Gefängnis und Symbol der königlichen Willkür. Der Funke der Revolution springt auf ganz Frankreich über."
      },
      {
        img: "declaration", file: "Declaration of the Rights of Man and of the Citizen in 1789.jpg",
        year: "1789", title: "Menschenrechte",
        caption: "Freiheit, Gleichheit, Volkssouveränität: Die Erklärung von 1789 formuliert eine neue Ordnung.",
        narr: "Wenige Wochen später formuliert die Nationalversammlung die Erklärung der Menschen- und Bürgerrechte. Freiheit, Gleichheit vor dem Gesetz und Volkssouveränität werden zu Leitideen der Moderne."
      },
      {
        img: "execution", file: "Execution of Louis XVI.jpg",
        year: "1793", title: "Republik und Terror",
        caption: "1793 wird Ludwig XVI. hingerichtet. Die Jakobiner errichten die Schreckensherrschaft.",
        narr: "1792 wird die Republik ausgerufen, 1793 der König hingerichtet. Die Jakobiner reagieren auf Krieg und Aufstände mit Terror. Tausende sterben unter der Guillotine."
      },
      {
        img: "olympe", file: "Olympe de Gouges.jpg",
        year: "1791", title: "Die Grenzen der Freiheit",
        caption: "Olympe de Gouges fordert gleiche Rechte für Frauen – doch die Revolution bleibt zunächst eine Sache der Männer.",
        narr: "Olympe de Gouges veröffentlicht 1791 die Erklärung der Rechte der Frau und Bürgerin. Sie fordert Gleichheit auch für Frauen. Doch die Revolution bleibt zunächst eine Sache der männlichen Bürger."
      }
    ]
  },
  {
    id: "napoleon",
    topic: "napoleon",
    title: "Napoleon und Europa",
    subtitle: "1799–1815",
    description: "Vom General der Revolution zum Kaiser: Napoleon verändert Recht und Verwaltung – und stürzt Europa in Krieg.",
    merksatz: "Napoleon zerstörte die Revolution und verbreitete zugleich ihre Rechtsideen. Diese Doppelheit macht seine Herrschaft so folgenreich.",
    scenes: [
      {
        img: "alps", file: "Jacques-Louis David - Napoleon Crossing the Alps - Schloss Charlottenburg.jpg",
        year: "1800", title: "Der General",
        caption: "Napoleon Bonaparte steigt in den Revolutionskriegen zum General auf.",
        narr: "Napoleon Bonaparte steigt in den Wirren der Revolution zum General auf. Erfolge in Italien und Ägypten machen ihn zum Volkshelden. 1799 ergreift er die Macht."
      },
      {
        img: "coronation", file: "Jacques-Louis David - The Coronation of Napoleon (1805-1807).jpg",
        year: "1804", title: "Kaiser und Code Civil",
        caption: "1804 krönt sich Napoleon selbst. Der Code Civil sichert Rechtsgleichheit und Eigentum – ohne politische Freiheit.",
        narr: "1804 krönt sich Napoleon selbst zum Kaiser. Sein Code Civil sichert Rechtsgleichheit, Eigentum und moderne Verwaltung. Politische Freiheit und Demokratie schafft er ab."
      },
      {
        img: "russia", file: "Napoleons retreat from Moscow by Adolph Northen.jpg",
        year: "1812", title: "Der Russlandfeldzug",
        caption: "1812 scheitert Napoleons Feldzug gegen Russland. Von 600.000 Soldaten kehrt nur ein Bruchteil zurück.",
        narr: "1812 zieht Napoleon mit etwa 600.000 Soldaten nach Russland. Der Feldzug wird zur Katastrophe. Nur ein Bruchteil kehrt zurück, und Napoleons Herrschaft beginnt zu zerbrechen."
      },
      {
        img: "vienna", file: "Wiener Kongress.jpg",
        year: "1815", title: "Wiener Kongress",
        caption: "Die Großmächte ordnen Europa neu: Restauration, Gleichgewicht und der Deutsche Bund.",
        narr: "1815 ordnen die europäischen Großmächte Europa neu. Nicht Demokratie steht im Zentrum, sondern das Gleichgewicht der Mächte und die Wiederherstellung der alten Dynastien."
      }
    ]
  },
  {
    id: "restauration",
    topic: "restauration-vormaerz",
    title: "Restauration und Vormärz",
    subtitle: "1815–1848",
    description: "Fürsten, Zensur und eine wachsende Opposition: Wie Deutschland auf die Revolution von 1848 zulief.",
    merksatz: "Zensur und Polizei stabilisierten die Fürstenherrschaft – doch Liberalismus, Nationalismus und soziale Spannungen machten sie auf Dauer unhaltbar.",
    scenes: [
      {
        img: "metternich", file: "Prince Metternich by Lawrence.jpeg",
        year: "1815", title: "Restauration",
        caption: "Metternich macht Österreich zur Ordnungsmacht. Fürsten und Adel sichern ihre alten Positionen.",
        narr: "Nach 1815 prägt Fürst Metternich die Politik. Österreich wird zur Ordnungsmacht im Deutschen Bund. Fürsten, Adel und Kirche sollen ihre alten Positionen zurückerhalten."
      },
      {
        img: "wartburg", file: "Einladung Wartburgfest.jpg",
        year: "1817", title: "Wartburgfest",
        caption: "Studenten fordern Einheit und Freiheit. Die Fürsten antworten mit Zensur und Verfolgung.",
        narr: "1817 versammeln sich Studenten auf der Wartburg. Sie fordern Einheit und Freiheit. Die Fürsten reagieren mit den Karlsbader Beschlüssen: Zensur, Überwachung und Verbote."
      },
      {
        img: "hambach", file: "Hambacher Fest 1832.jpg",
        year: "1832", title: "Hambacher Fest",
        caption: "Zehntausende feiern Freiheit und Nation – ein öffentliches Signal gegen die Restauration.",
        narr: "1832 feiern Zehntausende das Hambacher Fest. Sie fordern Freiheit, Einheit und Volkssouveränität. Die Fürsten verbieten die Bewegung, doch die Ideen bleiben."
      },
      {
        img: "railway", file: "Litho - Ludwigseisenbahn - Erste Fahrt - 1835.jpg",
        year: "1835", title: "Wirtschaft verändert das Land",
        caption: "Zollverein und Eisenbahn verbinden Märkte – und schaffen neue soziale Fragen.",
        narr: "Zugleich verändert die Wirtschaft das Land. Der Zollverein beseitigt Binnenzölle, Eisenbahnen verbinden Märkte. Neue soziale Fragen entstehen."
      }
    ]
  },
  {
    id: "revolution1848",
    topic: "revolution-1848",
    title: "Die Revolution 1848/49",
    subtitle: "Barrikaden, Paulskirche, Scheitern",
    description: "Der erste Versuch eines deutschen Nationalstaats: Warum die Revolution an der Macht der Fürsten scheiterte.",
    merksatz: "1848 scheiterte nicht an einem Mangel an Ideen, sondern an fehlender Macht: Das Parlament hatte Recht, aber keine Armee, keine Verwaltung und keine Einheit.",
    scenes: [
      {
        img: "barricades", file: "Barrikadenkampf Alexanderplatz 1848.jpg",
        year: "1848", title: "März 1848",
        caption: "Barrikaden in Berlin: Die Revolution erreicht Deutschland.",
        narr: "März 1848. Nach der Februarrevolution in Paris erreicht die Revolution Deutschland. In Berlin und Wien erheben sich Bürger, Handwerker und Arbeiter."
      },
      {
        img: "paulskirche", file: "Frankfurt Nationalversammlung 1848.jpg",
        year: "1848", title: "Die Paulskirche",
        caption: "In Frankfurt tritt das erste gesamtdeutsche Parlament zusammen.",
        narr: "Im Mai 1848 tritt in der Frankfurter Paulskirche die Nationalversammlung zusammen. Zum ersten Mal debattiert ein gesamtdeutsches Parlament über die Zukunft des Landes."
      },
      {
        img: "deputies", file: "1848 Delius Abgeordnete Paulskirche anagoria.JPG",
        year: "1849", title: "Grundrechte und Verfassung",
        caption: "Die Nationalversammlung beschließt Grundrechte und eine Verfassung mit Erbkaisertum.",
        narr: "Das Parlament beschließt Grundrechte und 1849 eine Verfassung. Doch die Abgeordneten verfügen weder über Armee noch Verwaltung. Ihre Macht bleibt auf Papier beschränkt."
      },
      {
        img: "king", file: "Friedrich Wilhelm IV 1848.jpg",
        year: "1849", title: "Das Scheitern",
        caption: "Der preußische König lehnt die Kaiserkrone ab. Die Revolution scheitert an der Macht der Fürsten.",
        narr: "Der preußische König Friedrich Wilhelm IV. lehnt die Kaiserkrone ab. Die Revolution wird niedergeschlagen. Ihre Grundrechte wirken jedoch in späteren Verfassungen weiter."
      }
    ]
  },
  {
    id: "industrialisierung",
    topic: "industrialisierung",
    title: "Industrialisierung und soziale Frage",
    subtitle: "1800–1914",
    description: "Dampfmaschine, Eisenbahn und Fabrik: Wie die Industrialisierung Arbeit, Städte und Gesellschaft veränderte.",
    merksatz: "Die Industrialisierung schuf enormen Reichtum und enormes Elend zugleich. Die soziale Frage war die politische Rechnung für diesen Widerspruch.",
    scenes: [
      {
        img: "railway", file: "Litho - Ludwigseisenbahn - Erste Fahrt - 1835.jpg",
        year: "1835", title: "Dampf und Eisen",
        caption: "1835 fährt die erste deutsche Eisenbahn – der Beginn einer neuen Zeit.",
        narr: "1835 fährt die erste deutsche Eisenbahn zwischen Nürnberg und Fürth. Dampfmaschinen, Kohle und Eisen verändern Produktion und Verkehr."
      },
      {
        img: "krupp", file: "Before Krupp Works, Altendorfst, Essen LCCN2014716077.jpg",
        year: "1900", title: "Die Fabrik",
        caption: "Kohle, Stahl und Dampfmaschinen schaffen Industriezentren wie das Ruhrgebiet.",
        narr: "Kohle, Stahl und Dampfmaschinen schaffen Industriezentren wie das Ruhrgebiet. Unternehmen wie Krupp wachsen zu Weltfirmen."
      },
      {
        img: "steel", file: "Eduard Krause-Wichmann - Eisenwalzwerk (ca. 1900).jpg",
        year: "1900", title: "Arbeit im Werk",
        caption: "Millionen arbeiten in Fabriken – oft zwölf Stunden am Tag, bei niedrigen Löhnen.",
        narr: "Millionen Menschen arbeiten in Fabriken. Die Arbeitstage sind lang, die Löhne niedrig, Unfälle häufig. Kinderarbeit ist weit verbreitet."
      },
      {
        img: "friedrichstrasse", file: "Friedrichstraße, Berlin 1900.jpg",
        year: "1900", title: "Die Stadt wächst",
        caption: "Berlin wächst rasant. Wohnungsnot und soziale Not werden zur sozialen Frage.",
        narr: "Die Städte wachsen rasant. Berlin überschreitet 1900 die Millionengrenze. Wohnungsnot, Krankheit und Armut prägen den Alltag vieler Arbeiterfamilien."
      },
      {
        img: "tenement", file: "Köllnische Straße, Berlin 1900 (1).jpg",
        year: "1890", title: "Die soziale Frage",
        caption: "Arbeiter organisieren sich. Der Staat baut erste Sozialversicherungen auf.",
        narr: "Die soziale Frage wird zur größten Herausforderung. Arbeiter organisieren sich in Gewerkschaften und Parteien. Bismarck führt 1883 die Krankenversicherung ein."
      }
    ]
  },
  {
    id: "imperialismus",
    topic: "imperialismus",
    title: "Imperialismus und Weltpolitik",
    subtitle: "1880–1914",
    description: "Kolonialreiche, Rassismus und Wettrüsten: Wie Europa die Welt aufteilte und den Weg in den Krieg bahnte.",
    merksatz: "Der Imperialismus war die Weltpolitik der Großmächte – mit Kolonialherrschaft, Rassismus und einem Rüstungswettlauf, der 1914 in den Krieg führte.",
    scenes: [
      {
        img: "berlinconf", file: "Berlin Conference, 1884–85.jpg",
        year: "1884", title: "Die Welt wird aufgeteilt",
        caption: "1884/85 teilen europäische Mächte Afrika auf – ohne Afrikaner zu beteiligen.",
        narr: "1884 und 1885 regeln europäische Mächte auf der Berliner Konferenz die Aufteilung Afrikas. Afrikanische Vertreter fehlen. Fast der ganze Kontinent wird kolonialisiert."
      },
      {
        img: "cartoon", file: "Cartoon depicting Leopold 2 and other emperial powers at Berlin conference 1884.jpg",
        year: "1884", title: "Wirtschaft und Prestige",
        caption: "Rohstoffe, Absatzmärkte und nationaler Prestigedrang treiben den Imperialismus.",
        narr: "Rohstoffe, Absatzmärkte und nationaler Prestigedrang treiben die Expansion. Rassistische Ideen rechtfertigen die Herrschaft über andere Völker."
      },
      {
        img: "herero", file: "Herero and Nama prisoners.jpg",
        year: "1904", title: "Kolonialherrschaft und Gewalt",
        caption: "Die deutsche Herrschaft in Südwestafrika endet 1904–1908 im Völkermord an Herero und Nama.",
        narr: "Die Kolonialherrschaft ist gewaltsam. In Deutsch-Südwestafrika führt das Deutsche Reich 1904 bis 1908 einen Vernichtungskrieg gegen Herero und Nama. Es ist ein Völkermord."
      },
      {
        img: "habicht", file: "SMS HABICHT der Kaiserlichen Marine Kanonenboot Baujahr 1879 Typschiff der gleichnamigen Klasse Bis zur Außerdienststellung 1906 ununterbrochen im Auslandsdienst 1904 eingesetzt im Aufstand der Herero und Nama Verschrottet.jpg",
        year: "1900", title: "Wettrüsten",
        caption: "Flottenbau und Bündnisse treiben Europa in einen Rüstungswettlauf.",
        narr: "Deutschland baut eine Hochseeflotte und fordert Großbritannien heraus. Bündnisse und Wettrüsten machen aus einer regionalen Krise schnell einen Weltkrieg."
      }
    ]
  },
  {
    id: "weltkrieg",
    topic: "erster-weltkrieg",
    title: "Der Erste Weltkrieg",
    subtitle: "1914–1918",
    description: "Von Sarajevo nach Versailles: Der industrialisierte Massenkrieg und das Ende der alten europäischen Ordnung.",
    merksatz: "Der Erste Weltkrieg war kein Unfall allein: Imperialismus, Nationalismus, Bündniszwänge und Wettrüsten hatten Europa in eine explosive Lage gebracht.",
    scenes: [
      {
        img: "sarajevo", file: "L'assassinat de l'Archiduc héritier d'Autriche et de la Duchesse sa femme à Sarajevo supplément illustré du Petit Journal du 12 juillet 1914.jpg",
        year: "1914", title: "Sarajevo",
        caption: "Ein Attentat in Sarajevo löst die Julikrise aus.",
        narr: "28. Juni 1914. In Sarajevo wird der österreichische Thronfolger Franz Ferdinand erschossen. Die Julikrise eskaliert innerhalb weniger Wochen zum Weltkrieg."
      },
      {
        img: "verdun", file: "Bataille de Verdun 1916.jpg",
        year: "1916", title: "Krieg der Materialien",
        caption: "Verdun und die Somme werden zu Materialschlachten mit Hunderttausenden Toten.",
        narr: "An der Westfront erstarrt der Krieg im Stellungskrieg. Verdun und die Somme werden zu Materialschlachten. Millionen Granaten, Hunderttausende Tote, kaum Geländegewinn."
      },
      {
        img: "armistice", file: "Armistice Day Celebrations, Paris, 11 November 1918 Q65857.jpg",
        year: "1918", title: "Das Ende",
        caption: "Am 11. November 1918 endet der Krieg. Europa ist verwüstet.",
        narr: "1918 bricht die deutsche Front zusammen. In Kiel meutern Matrosen, die Novemberrevolution beginnt. Am 11. November endet der Krieg mit einem Waffenstillstand."
      }
    ]
  },
  {
    id: "weimar",
    topic: "weimarer-republik",
    title: "Die Weimarer Republik",
    subtitle: "1918–1933",
    description: "Deutschlands erste Demokratie zwischen Aufbruch, Hyperinflation und Weltwirtschaftskrise.",
    merksatz: "Weimar hatte eine moderne Verfassung, aber zu wenige überzeugte Demokraten – und zu viele Gegner, die die Krise für die Zerstörung der Demokratie nutzten.",
    scenes: [
      {
        img: "assembly", file: "Offizielle Postkarte Weimarer Nationalversammlung.jpg",
        year: "1919", title: "Weimar 1919",
        caption: "Die Nationalversammlung gibt Deutschland eine demokratische Verfassung – und Frauen das Wahlrecht.",
        narr: "1919 tritt die Nationalversammlung in Weimar zusammen. Die Verfassung schafft eine Demokratie mit Reichstag, Grundrechten und Frauenwahlrecht."
      },
      {
        img: "inflation", file: "German Railways Banknote 5 Billionen Mark 1923 Hyperinflation Notgeld Stuttgart, obverse.jpg",
        year: "1923", title: "Krise 1923",
        caption: "Ruhrbesetzung und Hyperinflation vernichten Ersparnisse.",
        narr: "1923 besetzen Frankreich und Belgien das Ruhrgebiet. Die Regierung lässt Geld drucken. Die Hyperinflation vernichtet Ersparnisse und Vertrauen."
      },
      {
        img: "culture", file: "Lesser Ury - Nächtliche Strassenszene, Berlin (1920).jpg",
        year: "1924", title: "Goldene Zwanziger?",
        caption: "Kultur und Wirtschaft blühen – doch die Stabilität hängt an ausländischen Krediten.",
        narr: "Nach 1924 kehrt Stabilität zurück. Bauhaus, Film und Jazz prägen die Kultur. Doch die Wirtschaft hängt an amerikanischen Krediten."
      },
      {
        img: "reichstag1932", file: "3 1 0 17 11954 4 1 32784 Opening of the Reichstag Session Eröffnung der Reichstagssitzung Berlin 1932-08-30 Assembly hall. In the Presidium, senior member of parliament Klara Zetkin is visible opening the session. NAC, Poland PD.jpg",
        year: "1932", title: "Das Ende",
        caption: "Die Weltwirtschaftskrise radikalisiert die Politik. 1933 wird Hitler Reichskanzler.",
        narr: "1929 löst der Börsenkrach eine Weltwirtschaftskrise aus. Die Arbeitslosigkeit steigt auf sechs Millionen. 1932 wird die NSDAP stärkste Partei. 1933 ernennt Hindenburg Hitler zum Reichskanzler."
      }
    ]
  },
  {
    id: "nationalsozialismus",
    topic: "nationalsozialismus",
    title: "Nationalsozialismus 1933–1939",
    subtitle: "Machtübergabe, Verfolgung, Krieg",
    description: "Wie aus einer Demokratie eine Diktatur wurde – und wie die NS-Ideologie in Verfolgung und Krieg mündete.",
    merksatz: "Die NS-Diktatur entstand nicht durch einen einzigen Putsch, sondern durch Terror, Propaganda, Gesetze und die Bereitschaft konservativer Eliten zur Zusammenarbeit.",
    scenes: [
      {
        img: "reichstagfire", file: "Reichstagsbrand.jpg",
        year: "1933", title: "Die Demokratie endet",
        caption: "Der Reichstagsbrand wird zum Vorwand, Grundrechte außer Kraft zu setzen.",
        narr: "Februar 1933. Der Reichstag brennt. Die NS-Regierung nutzt den Brand, um Grundrechte außer Kraft zu setzen. Mit dem Ermächtigungsgesetz regiert sie ohne Parlament."
      },
      {
        img: "laws", file: "Nuremberg laws Racial Chart.jpg",
        year: "1935", title: "Rassismus wird Gesetz",
        caption: "Die Nürnberger Gesetze von 1935 entrechten Juden.",
        narr: "Die Nürnberger Gesetze von 1935 teilen die Bevölkerung nach rassistischen Kategorien. Juden werden entrechtet und aus dem öffentlichen Leben verdrängt."
      },
      {
        img: "kristallnacht", file: "The day after Kristallnacht.jpg",
        year: "1938", title: "Reichspogromnacht",
        caption: "Synagogen brennen, Juden werden verhaftet. Die Verfolgung eskaliert.",
        narr: "In der Reichspogromnacht vom 9. November 1938 brennen Synagogen. Tausende Juden werden verhaftet. Die Verfolgung eskaliert und mündet später in den Holocaust."
      },
      {
        img: "poland", file: "Bydgoszcz 1939 arrested Poles and their German escort.jpg",
        year: "1939", title: "Der Weg in den Krieg",
        caption: "Mit dem Überfall auf Polen beginnt 1939 der Zweite Weltkrieg.",
        narr: "1939 überfällt Deutschland Polen. Großbritannien und Frankreich erklären den Krieg. Der Zweite Weltkrieg beginnt."
      }
    ]
  }
];
