/* =========================================================
   GeschichteLab – Inhalte für Klasse 9 (G9)
   Epochen: Revolution & Napoleon · Nation & Industrie ·
            Weltmacht & Krieg · Republik & Diktatur
   Alle Texte sind für den Unterricht aufbereitet.
   ========================================================= */

window.GESCHICHTE = {

  meta: {
    title: "GeschichteLab",
    grade: "Klasse 9 · G9",
    tagline: "Geschichte verstehen, nicht nur Jahreszahlen.",
    version: "1.0"
  },

  eras: {
    revolution: {
      name: "Revolution & Napoleon",
      span: "1789–1815",
      color: "#8c2f39",
      soft: "#f7e7e4",
      desc: "Die alte Ordnung zerbricht. Menschenrechte, Republik und ein Kaiser aus Frankreich verändern Europa."
    },
    nation: {
      name: "Nation & Industrie",
      span: "1815–1871",
      color: "#1d5c63",
      soft: "#e2efee",
      desc: "Restauration, Revolution und Dampfmaschine: Deutschland sucht seinen Weg zum Nationalstaat."
    },
    weltmacht: {
      name: "Weltmacht & Krieg",
      span: "1871–1918",
      color: "#7a4b1e",
      soft: "#f4e9d8",
      desc: "Ein Kaiserreich drängt auf die Weltbühne. Imperialismus, Wettrüsten und der Erste Weltkrieg."
    },
    republik: {
      name: "Republik & Diktatur",
      span: "1918–1939",
      color: "#3f3d56",
      soft: "#e9e7f0",
      desc: "Zwischen Hoffnung und Krise: Weimarer Demokratie, Weltwirtschaftskrise und der Aufstieg des Nationalsozialismus."
    }
  },

  topics: [

    /* =====================================================
       1. FRANZÖSISCHE REVOLUTION
       ===================================================== */
    {
      id: "franzoesische-revolution",
      title: "Die Französische Revolution",
      short: "Wie stürzten die Franzosen 1789 die alte Ordnung – und warum wurden aus Hoffnungen bald Terror und Krieg?",
      era: "revolution",
      years: "1789–1799",
      icon: "revolution",
      level: 1,
      minutes: 38,
      intro: "Die Französische Revolution ist der politische Wendepunkt der Neuzeit. Zum ersten Mal wurde die Herrschaft eines Königs nicht nur kritisiert, sondern durch das Volk ersetzt. Aus den Ideen von Freiheit und Gleichheit entstand eine neue Gesellschaft – aber auch Gewalt, Krieg und die Frage, wer diese Freiheit eigentlich für wen meinte.",
      goals: [
        "Die Krise des Ancien Régime und die Rolle der Aufklärung erklären",
        "den Verlauf von 1789 bis 1799 in Grundzügen darstellen",
        "Menschenrechte und Verfassung als neue Ordnungsprinzipien deuten",
        "Widersprüche und Grenzen der Revolution beurteilen"
      ],
      sections: [
        {
          h: "Eine Gesellschaft in der Krise",
          p: [
            "Frankreich war im 18. Jahrhundert eine Ständegesellschaft. Klerus und Adel genossen Steuerprivilegien und hohe Ämter, während der Dritte Stand – Bauern, Handwerker, Bürger – die Lasten trug. Über 95 Prozent der Bevölkerung gehörten diesem Dritten Stand an, besaßen aber kaum politische Mitsprache.",
            "Dazu kam eine tiefe Finanzkrise. Der Staat gab mehr Geld aus, als er einnahm; teure Kriege und ein verschwenderischer Hof belasteten den Haushalt. Missernten, steigende Brotpreise und Hungersnöte verschärften die Lage. Die Aufklärung lieferte zugleich neue Maßstäbe: Vernunft, Naturrecht und die Idee, dass Herrschaft von der Zustimmung der Beherrschten abhängt."
          ],
          term: { t: "Ancien Régime", d: "Die politische und gesellschaftliche Ordnung Frankreichs vor 1789: absolute Monarchie, Ständegesellschaft und Adelsprivilegien." }
        },
        {
          h: "1789: Der Funke springt über",
          p: [
            "Um die Finanzkrise zu lösen, berief König Ludwig XVI. 1789 die Generalstände ein – die Versammlung der drei Stände. Als der Dritte Stand bei der Abstimmung übergangen werden sollte, erklärte er sich zur Nationalversammlung. Der König musste nachgeben; die Revolution begann als ein Kampf um politische Repräsentation.",
            "Am 14. Juli 1789 stürmte die Pariser Bevölkerung die Bastille, ein Symbol königlicher Willkür. Im August beschloss die Nationalversammlung die Abschaffung der Adelsprivilegien. Die Erklärung der Menschen- und Bürgerrechte vom 26. August 1789 formulierte die neuen Grundsätze: Freiheit, Gleichheit vor dem Gesetz, Eigentum und Volkssouveränität."
          ],
          quote: {
            t: "Die Menschen werden frei und gleich an Rechten geboren und bleiben es. Die gesellschaftlichen Unterschiede können nur auf dem Gemeinwohl beruhen.",
            s: "Erklärung der Menschen- und Bürgerrechte, Artikel 1, 1789 (gekürzt)"
          }
        },
        {
          h: "Von der konstitutionellen Monarchie zur Republik",
          p: [
            "1791 erhielt Frankreich eine Verfassung mit Gewaltenteilung; der König blieb Staatsoberhaupt, war aber an Gesetze gebunden. Die Hoffnung auf eine stabile Ordnung zerstob jedoch. Der König versuchte zu fliehen, der Krieg gegen Österreich und Preußen begann, und die Radikalen gewannen an Einfluss.",
            "1792 wurde die Republik ausgerufen, 1793 Ludwig XVI. hingerichtet. In der Folge übernahmen die Jakobiner unter Robespierre die Macht. Mit dem Wohlfahrtsausschuss, dem Revolutionstribunal und der Guillotine reagierten sie auf Krieg, Aufstände und innere Feinde. Die Phase der Schreckensherrschaft (1793/94) zeigte, wie eine Revolution ihre eigenen Kinder verschlingen konnte."
          ],
          list: [
            "1791: konstitutionelle Monarchie mit Verfassung",
            "1792: Ausrufung der Republik",
            "1793/94: Schreckensherrschaft der Jakobiner",
            "1795: Direktorium – eine schwache bürgerliche Republik",
            "1799: Staatsstreich Napoleons beendet die Revolution"
          ]
        },
        {
          h: "Was bleibt?",
          p: [
            "Die Revolution schuf die Grundlagen des modernen Staates: gleiche Rechte vor dem Gesetz, Eigentum, Verfassung, Volkssouveränität und die Vorstellung einer Nation aus Bürgern. Zugleich blieb sie widersprüchlich: Frauen und Sklaven in den Kolonien wurden zunächst ausgeschlossen, und die revolutionären Ideale rechtfertigten später Eroberung und Herrschaft.",
            "Für das 19. Jahrhundert wurde die Revolution zum Maßstab und zum Schreckbild zugleich. Liberale und Nationalisten beriefen sich auf sie; Fürsten und Konservative fürchteten ihre Wiederholung. Genau dieser Gegensatz prägte die deutsche Geschichte nach 1815."
          ],
          term: { t: "Volkssouveränität", d: "Die staatliche Macht geht vom Volk aus, nicht von Gott oder einem Herrscher. Sie ist ein Kernprinzip der modernen Demokratie." }
        }
      ],
      merksatz: "1789 begann nicht nur ein Aufstand, sondern ein neues politisches Denken: Herrschaft sollte auf Verfassung, Menschenrechten und der Zustimmung der Bürger beruhen.",
      source: {
        t: "Die Erklärung der Menschen- und Bürgerrechte",
        text: "Artikel 1: Die Menschen werden frei und gleich an Rechten geboren und bleiben es. Die gesellschaftlichen Unterschiede können nur auf dem Gemeinwohl beruhen. Artikel 3: Der Ursprung aller Souveränität liegt wesentlich in der Nation. Artikel 6: Das Gesetz ist der Ausdruck des allgemeinen Willens. Alle Bürger haben das Recht, persönlich oder durch ihre Vertreter an seiner Bildung teilzunehmen.",
        cite: "Nationalversammlung, 26. August 1789 (übersetzt und gekürzt)",
        q: "Welche neuen Prinzipien nennt der Text – und welche Gruppen waren 1789 von diesen Rechten noch ausgeschlossen?",
        a: "Der Text nennt Gleichheit vor dem Gesetz, Volkssouveränität und die Beteiligung der Bürger an der Gesetzgebung. Ausgeschlossen blieben zunächst Frauen, Arme ohne Eigentum in einigen Bereichen sowie Sklaven in den Kolonien. Die Rechte waren also universal formuliert, aber nicht sofort für alle verwirklicht."
      },
      quiz: [
        {
          q: "Welcher Stand trug vor 1789 die meisten Steuern, hatte aber die geringste politische Mitsprache?",
          options: ["Der Klerus", "Der Adel", "Der Dritte Stand", "Die königliche Familie"],
          a: 2,
          e: "Der Dritte Stand umfasste die große Mehrheit der Bevölkerung – Bauern, Handwerker und Bürger – und trug die Hauptlast der Steuern."
        },
        {
          q: "Was geschah am 14. Juli 1789?",
          options: ["Ludwig XVI. wurde hingerichtet", "Die Generalstände wurden einberufen", "Die Pariser Bevölkerung stürmte die Bastille", "Napoleon wurde Kaiser"],
          a: 2,
          e: "Der Sturm auf die Bastille gilt als symbolischer Beginn der Revolution. Der 14. Juli ist bis heute französischer Nationalfeiertag."
        },
        {
          q: "Welche Aussage beschreibt die Verfassung von 1791?",
          options: ["Sie schaffte den König ab.", "Sie machte Frankreich zu einer konstitutionellen Monarchie.", "Sie führte das allgemeine Frauenwahlrecht ein.", "Sie stellte die Adelsprivilegien wieder her."],
          a: 1,
          e: "1791 blieb der König im Amt, wurde aber durch eine Verfassung und die Nationalversammlung gebunden."
        },
        {
          q: "Wofür standen die Jakobiner unter Robespierre?",
          options: ["Für die Wiederherstellung des Absolutismus", "Für eine radikale Republik und die Schreckensherrschaft", "Für die Rückkehr des Adels", "Für die Unabhängigkeit der Kolonien"],
          a: 1,
          e: "Die Jakobiner verteidigten die Republik mit äußerster Härte. 1793/94 wurden Tausende Gegner hingerichtet."
        },
        {
          q: "Welche Idee stammt nicht aus der Französischen Revolution?",
          options: ["Gleichheit vor dem Gesetz", "Volkssouveränität", "Gottesgnadentum", "Verfassung als Grundlage staatlicher Macht"],
          a: 2,
          e: "Das Gottesgnadentum war das Legitimationsprinzip des Absolutismus – also genau das, was die Revolution infrage stellte."
        },
        {
          q: "Warum war die Revolution trotz der Rede von Freiheit nicht für alle gleich?",
          options: ["Weil nur Adlige abstimmen durften", "Weil Frauen und Sklaven zunächst ausgeschlossen blieben", "Weil es keine Verfassung gab", "Weil der König alle Gesetze allein beschloss"],
          a: 1,
          e: "Die Erklärung von 1789 war universal formuliert, wurde aber zunächst nur für männliche, besitzende Bürger verwirklicht. Frauen und Sklaven blieben ausgeschlossen."
        }
      ]
    },

    /* =====================================================
       2. NAPOLEON
       ===================================================== */
    {
      id: "napoleon",
      title: "Napoleon und Europa",
      short: "Vom General der Revolution zum Kaiser: Wie veränderte Napoleon Deutschland und Europa – und was blieb von seiner Herrschaft?",
      era: "revolution",
      years: "1799–1815",
      icon: "napoleon",
      level: 1,
      minutes: 32,
      intro: "Napoleon Bonaparte beendete die Revolution, indem er ihre Macht übernahm. Er sicherte zentrale Errungenschaften wie Rechtsgleichheit und moderne Verwaltung, führte aber auch Krieg in ganz Europa. Für Deutschland bedeutete seine Herrschaft Fremdherrschaft, Reformen und einen nationalistischen Gegendruck.",
      goals: [
        "Napoleons Aufstieg und Herrschaftsform beschreiben",
        "die Bedeutung des Code Civil erklären",
        "die Folgen der Napoleonischen Kriege für Deutschland beurteilen",
        "den Wiener Kongress als Antwort auf Napoleon einordnen"
      ],
      sections: [
        {
          h: "Vom General zum Kaiser",
          p: [
            "Napoleon wurde 1769 auf Korsika geboren und stieg während der Revolutionskriege zum General auf. Erfolge in Italien und Ägypten machten ihn zum Volkshelden. 1799 nutzte er die Schwäche des Direktoriums zum Staatsstreich am 18. Brumaire und wurde Erster Konsul – faktisch Alleinherrscher.",
            "1804 krönte er sich selbst zum Kaiser. Die Volksabstimmungen, mit denen er seine Herrschaft bestätigen ließ, waren manipuliert; Presse und Opposition wurden kontrolliert. Napoleon verband plebiszitäre Zustimmung mit militärischer Macht – eine frühe Form charismatischer Diktatur."
          ],
          term: { t: "Staatsstreich", d: "Die gewaltsame oder verfassungswidrige Übernahme der staatlichen Macht, meist durch Militär oder eine kleine Gruppe." }
        },
        {
          h: "Der Code Civil",
          p: [
            "1804 trat der Code Civil in Kraft. Er fasste zentrale Errungenschaften der Revolution in einem Gesetzbuch zusammen: Gleichheit vor dem Gesetz, Schutz von Eigentum, Zivilehe, Religionsfreiheit und die Trennung von Kirche und Staat im Rechtsleben.",
            "Der Code Civil war kein demokratisches Gesetzbuch – Napoleon herrschte nicht durch ein Parlament. Aber er modernisierte Verwaltung, Recht und Bildung und wirkte weit über Frankreich hinaus. In den besetzten deutschen Gebieten wurde er eingeführt und blieb teilweise bis ins 20. Jahrhundert in Geltung."
          ],
          list: [
            "Gleichheit der Bürger vor dem Gesetz",
            "Schutz von Eigentum und Vertragsfreiheit",
            "Zivilehe und staatliches Personenstandsregister",
            "einheitliche Verwaltung und Gerichtsbarkeit"
          ]
        },
        {
          h: "Herrschaft durch Krieg",
          p: [
            "Napoleon wollte Europa militärisch und politisch beherrschen. 1806 zerschlug er das Heilige Römische Reich, schuf den Rheinbund und stellte deutsche Mittelstaaten unter französischen Einfluss. Preußen verlor 1807 große Gebiete und musste Reformen einleiten.",
            "Der Feldzug gegen Russland 1812 wurde zur Katastrophe: Von rund 600.000 Soldaten kehrte nur ein Bruchteil zurück. Nach der Völkerschlacht bei Leipzig 1813 brach Napoleon Herrschaft zusammen. 1814 wurde er abgesetzt, 1815 nach der Rückkehr und der Niederlage bei Waterloo endgültig verbannt."
          ],
          quote: {
            t: "Die Revolution ist zu Ende. Ich bin die Revolution.",
            s: "Napoleon Bonaparte zugeschriebene Äußerung, 1799"
          }
        },
        {
          h: "Der Wiener Kongress",
          p: [
            "1814/15 ordneten die europäischen Mächte – vor allem Österreich, Preußen, Russland und Großbritannien – Europa neu. Ziel war nicht Demokratie, sondern ein Gleichgewicht der Mächte und die Wiederherstellung der alten Dynastien: Restauration.",
            "Frankreich blieb als Großmacht erhalten, wurde aber auf seine Grenzen von 1790 zurückgeführt. Die deutschen Staaten schlossen sich zum Deutschen Bund zusammen, einem lockeren Staatenbund unter österreichischem Vorsitz. Die Hoffnungen auf nationale Einheit und Verfassungen blieben unerfüllt."
          ],
          term: { t: "Restauration", d: "Die Wiederherstellung der politischen und gesellschaftlichen Ordnung vor der Französischen Revolution nach 1815." }
        }
      ],
      merksatz: "Napoleon zerstörte die Revolution und verbreitete zugleich ihre Rechtsideen. Genau diese Doppelheit macht seine Herrschaft für die deutsche Geschichte so folgenreich.",
      source: {
        t: "Napoleons Selbstverständnis",
        text: "„Die Revolution ist zu Ende. Ich bin die Revolution.“ – So soll Napoleon 1799 seinen Staatsstreich gerechtfertigt haben. Er verstand sich als Vollender der Revolution, nicht als ihr Gegner. Tatsächlich sicherte er Rechtsgleichheit und Eigentum, schaffte aber die politische Freiheit ab.",
        cite: "Überlieferte Äußerung, 1799 (Kontext: Staatsstreich des 18. Brumaire)",
        q: "Wie passt Napoleons Satz zu seiner Herrschaftspraxis? Nenne zwei Belege.",
        a: "Er passt, weil Napoleon zentrale Errungenschaften der Revolution wie Rechtsgleichheit, Eigentum und moderne Verwaltung sicherte. Er passt nicht, weil er die Republik in eine Monarchie verwandelte, Wahlen manipulierte, die Presse kontrollierte und Europa militärisch unterwarf."
      },
      quiz: [
        {
          q: "Wann übernahm Napoleon durch den Staatsstreich die Macht?",
          options: ["1789", "1793", "1799", "1804"],
          a: 2,
          e: "Am 18. Brumaire 1799 stürzte Napoleon das Direktorium und wurde Erster Konsul."
        },
        {
          q: "Was regelte der Code Civil von 1804?",
          options: ["Nur das Strafrecht", "Zentrale bürgerliche Rechtsgrundsätze wie Gleichheit und Eigentum", "Die Vorrechte des Adels", "Die Kolonialverwaltung"],
          a: 1,
          e: "Der Code Civil vereinheitlichte das Zivilrecht und sicherte Rechtsgleichheit, Eigentum und Zivilehe."
        },
        {
          q: "Welche Folge hatte der Russlandfeldzug 1812?",
          options: ["Napoleon eroberte Moskau dauerhaft", "Die Grande Armée erlitt eine katastrophale Niederlage", "Russland trat dem Rheinbund bei", "Napoleon wurde Kaiser von Russland"],
          a: 1,
          e: "Nur ein kleiner Teil der etwa 600.000 Soldaten kehrte zurück. Die Niederlage leitete Napoleons Sturz ein."
        },
        {
          q: "Was war das wichtigste Ziel des Wiener Kongresses?",
          options: ["Die Einführung der Demokratie", "Die Wiederherstellung eines Machtgleichgewichts und der alten Ordnung", "Die Gründung eines deutschen Nationalstaats", "Die Abschaffung aller Monarchien"],
          a: 1,
          e: "Die Siegermächte wollten Ruhe und Stabilität. Sie stellten Dynastien wieder her und schufen ein Gleichgewicht der Großmächte."
        },
        {
          q: "Welche Bedeutung hatte Napoleon für Deutschland?",
          options: ["Er einigte Deutschland zu einem demokratischen Staat", "Er brachte Rechtsreformen, aber auch Fremdherrschaft und Krieg", "Er schaffte alle Reformen Preußens ab", "Er verhinderte jede nationale Bewegung"],
          a: 1,
          e: "In den Rheinbundstaaten galten moderne Rechtsordnungen; zugleich wurden nationale und liberale Gegenbewegungen durch die Fremdherrschaft gestärkt."
        },
        {
          q: "Was versteht man unter Restauration?",
          options: ["Die Wiederherstellung der vorrevolutionären Ordnung nach 1815", "Die Rückkehr Napoleons aus Ägypten", "Die Einführung des Code Civil", "Die Auflösung des Deutschen Bundes"],
          a: 0,
          e: "Restauration meint die politische Rückbesinnung auf Monarchie, Adel und alte Eliten nach dem Wiener Kongress."
        }
      ]
    },

    /* =====================================================
       3. RESTAURATION & VORMÄRZ
       ===================================================== */
    {
      id: "restauration-vormaerz",
      title: "Restauration und Vormärz",
      short: "Nach 1815 kehren die Fürsten zurück. Doch Liberalismus, Nationalismus und die Folgen der Industrialisierung lassen sich nicht mehr aufhalten.",
      era: "nation",
      years: "1815–1848",
      icon: "restauration",
      level: 2,
      minutes: 34,
      intro: "Der Wiener Kongress sollte Europa befrieden. Doch unter der Oberfläche wuchsen Spannungen: Bürgerliche forderten Verfassungen und Pressefreiheit, nationale Bewegungen träumten von einem deutschen Nationalstaat, und die beginnende Industrialisierung veränderte das Leben der Menschen. Die Zeit zwischen 1815 und 1848 heißt Vormärz – weil sie auf die Märzrevolution zulief.",
      goals: [
        "die Ordnung des Deutschen Bundes und die Politik Metternichs erklären",
        "Liberalismus und Nationalismus als neue politische Strömungen unterscheiden",
        "wichtige Ereignisse des Vormärz einordnen",
        "Zensur und Überwachung als Mittel der Restauration beurteilen"
      ],
      sections: [
        {
          h: "Neuordnung in Wien",
          p: [
            "Der Deutsche Bund von 1815 war ein Staatenbund von zunächst 39 Mitgliedern. Er hatte eine Bundesversammlung in Frankfurt, aber keine gemeinsame Regierung, kein gemeinsames Parlament und keine einheitliche Verfassung. Österreich führte den Vorsitz und nutzte diese Position, um Veränderungen zu blockieren.",
            "Der österreichische Staatskanzler Metternich wurde zum Architekten der Restauration. Seine Politik beruhte auf drei Säulen: Erhalt der Monarchie, Gleichgewicht der Großmächte und Unterdrückung revolutionärer Ideen. Fürsten, Adel und Kirche sollten ihre alten Positionen zurückerhalten."
          ],
          term: { t: "Deutscher Bund", d: "Staatenbund der deutschen Einzelstaaten 1815–1866 mit Bundesversammlung in Frankfurt, aber ohne gemeinsame Verfassung oder Regierung." }
        },
        {
          h: "Restauration und Überwachung",
          p: [
            "Nach dem Wartburgfest 1817 und der Ermordung des Schriftstellers Kotzebue 1819 verschärfte Metternich die Repression. Die Karlsbader Beschlüsse von 1819 führten eine strenge Presse- und Universitätskontrolle ein. Professoren wurden entlassen, Burschenschaften verboten, Schriften zensiert.",
            "Die staatliche Überwachung richtete sich gegen Liberale, Nationalisten und später auch gegen die junge Arbeiterbewegung. Gleichzeitig blieben die Fürsten auf die Mitarbeit bürgerlicher Beamter und Fachleute angewiesen. Reformen in Verwaltung, Bildung und Wirtschaft gingen weiter – nur politische Mitsprache sollte es nicht geben."
          ],
          list: [
            "1817 Wartburgfest: studentische Nationalbewegung",
            "1819 Karlsbader Beschlüsse: Zensur und Universitätskontrolle",
            "1830 Julirevolution in Paris: neue Unruhen in Deutschland",
            "1832 Hambacher Fest: Forderung nach Freiheit und Einheit",
            "1834 Deutscher Zollverein: wirtschaftliche Einigung ohne Österreich"
          ]
        },
        {
          h: "Liberalismus und Nationalismus",
          p: [
            "Liberale forderten persönliche Freiheit, Meinungsfreiheit, Verfassungen, Rechtsstaatlichkeit und eine begrenzte Volksvertretung. Viele von ihnen waren gebildete Bürger, Beamte, Professoren und Unternehmer. Nicht alle wollten Demokratie für alle – das Wahlrecht sollte oft an Bildung und Besitz gebunden bleiben.",
            "Nationalisten wollten die deutschen Staaten zu einem Nationalstaat vereinen. Die Französische Revolution und die Napoleonischen Kriege hatten die Idee der Nation popularisiert. Nach 1815 verband sich der Nationalismus häufig mit liberalen Forderungen: Ein geeintes Deutschland sollte auch frei sein."
          ],
          term: { t: "Vormärz", d: "Die Zeit von 1815 bis zur Märzrevolution 1848, in der liberale und nationale Opposition gegen die Restauration wuchs." }
        },
        {
          h: "Der Vormärz wird politisch",
          p: [
            "Die Julirevolution von 1830 in Frankreich gab der Opposition neuen Auftrieb. 1832 versammelten sich beim Hambacher Fest Zehntausende; sie forderten Freiheit, Einheit und Volkssouveränität. Die Fürsten reagierten mit Verboten und Verhaftungen.",
            "Zugleich veränderte die Wirtschaft das Land. Der Zollverein von 1834 beseitigte Binnenzölle, Eisenbahnen verbanden Märkte, und erste Fabriken entstanden. Neue soziale Fragen traten auf: Pauperismus, Landflucht und die Not der städtischen Unterschichten. Die Revolution von 1848 hatte deshalb nicht nur politische, sondern auch soziale Ursachen."
          ],
          quote: {
            t: "Deutschlands Wiedergeburt – Freiheit, Einheit, Vaterland!",
            s: "Losung des Hambacher Festes, 1832"
          }
        }
      ],
      merksatz: "Zwischen 1815 und 1848 stabilisierten Zensur und Polizei die Fürstenherrschaft – aber Liberalismus, Nationalismus und soziale Spannungen machten die alte Ordnung auf Dauer unhaltbar.",
      source: {
        t: "Die Karlsbader Beschlüsse",
        text: "An den Universitäten soll ein besonderer Beauftragter des Landesherrn bestellt werden, der die Aufsicht über die Lehre und die Disziplin führt. Schriften, die in Zeitungen oder als Flugschriften erscheinen, sind einer Zensur zu unterwerfen. Burschenschaften und ähnliche Vereinigungen werden verboten.",
        cite: "Karlsbader Beschlüsse, 1819 (zusammengefasst)",
        q: "Welche Grundrechte werden durch diese Maßnahmen eingeschränkt? Warum reagierten die Fürsten so hart?",
        a: "Eingeschränkt werden Meinungs-, Presse-, Versammlungs- und Lehrfreiheit. Die Fürsten fürchteten, dass Universität und Öffentlichkeit revolutionäre Ideen verbreiten könnten. Die Härte zeigt, wie fragil die restaurative Ordnung war."
      },
      quiz: [
        {
          q: "Was war der Deutsche Bund?",
          options: ["Ein Nationalstaat mit Parlament", "Ein Staatenbund unter österreichischem Vorsitz", "Ein Bündnis gegen Napoleon", "Eine Wirtschaftsunion mit Frankreich"],
          a: 1,
          e: "Der Deutsche Bund war ein lockerer Staatenbund. Er hatte keine gemeinsame Regierung und kein gemeinsames Parlament."
        },
        {
          q: "Welche Politik verfolgte Metternich?",
          options: ["Liberale Reformen und Volksabstimmungen", "Restauration, Gleichgewicht und Unterdrückung der Opposition", "Die Vereinigung Deutschlands unter Preußen", "Die Abschaffung der Monarchie"],
          a: 1,
          e: "Metternich wollte die alte Ordnung erhalten und revolutionäre Bewegungen mit Zensur und Polizei bekämpfen."
        },
        {
          q: "Was forderten die Teilnehmer des Hambacher Festes 1832?",
          options: ["Die Rückkehr Napoleons", "Freiheit, Einheit und Volkssouveränität", "Die Kolonialherrschaft über Afrika", "Die Abschaffung der Eisenbahn"],
          a: 1,
          e: "Hambach wurde zum großen öffentlichen Signal der liberalen und nationalen Bewegung."
        },
        {
          q: "Wofür steht der Begriff Vormärz?",
          options: ["Für die Zeit vor der Märzrevolution 1848", "Für die Zeit vor 1789", "Für die Zeit nach dem Ersten Weltkrieg", "Für die Epoche der Entdeckungen"],
          a: 0,
          e: "Vormärz bezeichnet die Jahre zwischen 1815 und der Märzrevolution 1848."
        },
        {
          q: "Welche wirtschaftliche Entwicklung prägte den Vormärz?",
          options: ["Die Abschaffung des Handels", "Den Aufbau von Zollverein, Eisenbahn und ersten Fabriken", "Die Rückkehr zur Naturalwirtschaft", "Die Stilllegung aller Manufakturen"],
          a: 1,
          e: "Zollverein, Eisenbahn und Industrialisierung verbanden Märkte und erzeugten neue soziale Spannungen."
        },
        {
          q: "Warum waren die Karlsbader Beschlüsse ein Wendepunkt?",
          options: ["Sie führten das Frauenwahlrecht ein", "Sie machten Zensur und Universitätskontrolle zu Mitteln der Restauration", "Sie beendeten den Deutschen Bund", "Sie erlaubten freie Wahlen"],
          a: 1,
          e: "Die Beschlüsse von 1819 institutionalisierten die Überwachung von Presse, Universitäten und Vereinen."
        }
      ]
    },

    /* =====================================================
       4. REVOLUTION 1848/49
       ===================================================== */
    {
      id: "revolution-1848",
      title: "Die Revolution 1848/49",
      short: "Barrikaden, Grundrechte und die Paulskirche: Warum scheiterte der erste Versuch eines deutschen Nationalstaats?",
      era: "nation",
      years: "1848–1849",
      icon: "parlament",
      level: 2,
      minutes: 36,
      intro: "Im März 1848 erhoben sich Menschen in Wien, Berlin und vielen anderen Städten. Zum ersten Mal trat ein gesamtdeutsches Parlament zusammen. Die Revolution brachte Grundrechte und eine Verfassung hervor – scheiterte aber an der Macht der Fürsten und an den eigenen Widersprüchen.",
      goals: [
        "die Ursachen und den Verlauf der Märzrevolution erklären",
        "die Arbeit der Frankfurter Nationalversammlung beschreiben",
        "die Gründe für das Scheitern der Revolution beurteilen",
        "die Bedeutung von 1848 für die deutsche Demokratiegeschichte einordnen"
      ],
      sections: [
        {
          h: "März 1848: Die Revolution beginnt",
          p: [
            "Auslöser waren eine europäische Revolutionswelle, eine Missernte und die wachsende Not der Unterschichten. In Paris wurde im Februar 1848 der König gestürzt; die Nachricht erreichte binnen Tagen Wien und Berlin. Überall erhoben sich Bürger, Handwerker und Arbeiter.",
            "Die Aufständischen forderten Pressefreiheit, Versammlungsfreiheit, Volksvertretungen, ein geeintes Deutschland und soziale Verbesserungen. In Wien musste Metternich fliehen, in Berlin der preußische König Friedrich Wilhelm IV. nachgeben. Er versprach eine Verfassung und eine deutsche Nationalversammlung."
          ],
          term: { t: "Märzrevolution", d: "Die revolutionären Aufstände im März 1848 in Wien, Berlin und vielen anderen Städten des Deutschen Bundes." }
        },
        {
          h: "Die Paulskirche",
          p: [
            "Am 18. Mai 1848 trat die Frankfurter Nationalversammlung in der Paulskirche zusammen. Ihre Mitglieder waren überwiegend gebildete Bürger – Juristen, Beamte, Professoren, Journalisten. Arbeiter und Frauen waren kaum vertreten.",
            "Das Parlament beschloss Grundrechte und rang um die künftige Staatsform. Zwei Modelle standen zur Debatte: ein großdeutsches Reich mit Österreich oder ein kleindeutsches Reich unter preußischer Führung ohne Österreich. Im März 1849 verabschiedete die Versammlung eine Verfassung mit Erbkaisertum; die Kaiserkrone wurde Friedrich Wilhelm IV. angeboten."
          ],
          list: [
            "18. Mai 1848: Eröffnung der Nationalversammlung",
            "Dezember 1848: Grundrechte des deutschen Volkes",
            "März 1849: Verfassung mit Erbkaisertum",
            "April 1849: Ablehnung der Kaiserkrone durch Preußen",
            "Juni 1849: Auflösung des Rumpfparlaments in Stuttgart"
          ]
        },
        {
          h: "Warum die Revolution scheiterte",
          p: [
            "Der preußische König lehnte die Kaiserkrone ab, weil er sie nicht von einem Parlament, sondern von Fürsten erhalten wollte. Damit fehlte der Verfassung die Machtgrundlage. Die alten Eliten behielten Heer, Verwaltung und Polizei; die Nationalversammlung besaß keine eigene Exekutive.",
            "Dazu kamen politische Spaltungen: Liberale und Demokraten stritten über Wahlrecht und soziale Fragen, Großdeutsche und Kleindeutsche über die Grenzen des Reiches. Die Fürsten gewannen nach den ersten Zugeständnissen militärisch die Oberhand. 1849 wurden die Aufstände niedergeschlagen – die Revolution war gescheitert."
          ],
          term: { t: "Kleindeutsche Lösung", d: "Ein deutscher Nationalstaat ohne Österreich unter preußischer Führung. Die großdeutsche Lösung hätte Österreich einbezogen." }
        },
        {
          h: "Was von 1848 bleibt",
          p: [
            "Trotz des Scheiterns waren die Jahre 1848/49 ein Gründungsmoment der deutschen Demokratie. Die Grundrechte der Paulskirche wirkten als Vorbild für spätere Verfassungen, darunter das Grundgesetz von 1949. Das Parlament zeigte, dass politische Öffentlichkeit und Parteien entstehen konnten.",
            "Die Revolution hinterließ aber auch eine Lehre, die später unterschiedlich gedeutet wurde: Ohne Macht und ohne Unterstützung der Bevölkerung lassen sich Freiheit und Einheit nicht durchsetzen. Bismarck knüpfte 1871 an die nationale Frage an – allerdings mit militärischer Macht und ohne Demokratie."
          ],
          quote: {
            t: "Die Grundrechte des deutschen Volkes sind nicht Gnade, sondern Recht.",
            s: "Sinngemäß nach den Beratungen der Frankfurter Nationalversammlung, 1848"
          }
        }
      ],
      merksatz: "1848 scheiterte nicht an einem Mangel an Ideen, sondern an fehlender Macht: Das Parlament hatte Recht, aber keine Armee, keine Verwaltung und keine Einheit.",
      source: {
        t: "Forderungen des Volkes",
        text: "Wir fordern: Volksbewaffnung mit freier Wahl der Offiziere; unbedingte Pressefreiheit; Schwurgerichte nach dem Vorbild Englands; sofortige Herstellung von Volksvertretungen mit entscheidender Stimme bei der Gesetzgebung und der Steuerbewilligung; die Vereinigung Deutschlands zu einem Staatenbund mit gemeinsamer Verfassung.",
        cite: "Offenburger Programm, 1847 (gekürzt und zusammengefasst)",
        q: "Welche Forderungen richten sich gegen die Restauration? Ordne drei Forderungen den Bereichen Freiheit, Recht und Nation zu.",
        a: "Freiheit: Pressefreiheit und Volksbewaffnung. Recht: Schwurgerichte und Volksvertretung bei Gesetzen und Steuern. Nation: Vereinigung Deutschlands mit gemeinsamer Verfassung. Alle drei richten sich gegen Zensur, Fürstenwillkür und Kleinstaaterei."
      },
      quiz: [
        {
          q: "Was war der Auslöser der Märzrevolution 1848 in Deutschland?",
          options: ["Der Sturm auf die Bastille", "Die Februarrevolution in Paris und soziale Not", "Der Russlandfeldzug Napoleons", "Die Gründung des Zollvereins"],
          a: 1,
          e: "Die Pariser Februarrevolution wirkte als Funke; Missernten und soziale Not verschärften die Lage."
        },
        {
          q: "Wo tagte die deutsche Nationalversammlung 1848/49?",
          options: ["Im Berliner Stadtschloss", "In der Frankfurter Paulskirche", "Im Wiener Hofburg", "In der Wartburg"],
          a: 1,
          e: "Die Nationalversammlung tagte ab dem 18. Mai 1848 in der Frankfurter Paulskirche."
        },
        {
          q: "Welche zwei Modelle für einen deutschen Nationalstaat wurden diskutiert?",
          options: ["Großdeutsch mit Österreich und kleindeutsch ohne Österreich", "Monarchie und Kommunismus", "Zollverein und Kolonialreich", "Rheinbund und Deutscher Bund"],
          a: 0,
          e: "Die Großdeutschen wollten Österreich einbeziehen, die Kleindeutschen einen Nationalstaat unter Preußen ohne Österreich."
        },
        {
          q: "Warum lehnte Friedrich Wilhelm IV. die Kaiserkrone ab?",
          options: ["Er wollte Republik werden", "Er wollte die Krone nicht von einem Parlament annehmen", "Er war bereits Kaiser von Österreich", "Die Verfassung verbot einen Kaiser"],
          a: 1,
          e: "Der König berief sich auf das Gottesgnadentum und wollte keine Krone aus der Hand einer Volksvertretung."
        },
        {
          q: "Welche Errungenschaft der Paulskirche wirkte später weiter?",
          options: ["Die Wiedereinführung der Zensur", "Die Grundrechte des deutschen Volkes", "Die Kolonialgesetze", "Das Dreiklassenwahlrecht"],
          a: 1,
          e: "Die Grundrechte von 1848/49 wurden zum Vorbild für spätere demokratische Verfassungen."
        },
        {
          q: "Was war ein zentraler Grund für das Scheitern der Revolution?",
          options: ["Die Nationalversammlung hatte keine Macht über Armee und Verwaltung", "Die Bevölkerung unterstützte die Fürsten geschlossen", "Es gab keine Verfassung", "Frankreich griff zugunsten des Parlaments ein"],
          a: 0,
          e: "Dem Parlament fehlten Exekutive und militärische Macht; die Fürsten behielten die entscheidenden Instrumente."
        }
      ]
    },

    /* =====================================================
       5. INDUSTRIALISIERUNG
       ===================================================== */
    {
      id: "industrialisierung",
      title: "Industrialisierung und soziale Frage",
      short: "Dampfmaschine, Eisenbahn und Fabrik: Wie veränderte die Industrie das Leben – und warum entstand daraus die soziale Frage?",
      era: "nation",
      years: "1800–1914",
      icon: "fabrik",
      level: 2,
      minutes: 40,
      intro: "Die Industrialisierung war mehr als eine technische Revolution. Sie veränderte Arbeit, Wohnen, Familie und Politik. Aus Bauern und Handwerkern wurden Fabrikarbeiter; aus einer ständischen Gesellschaft eine Klassengesellschaft. Die soziale Frage wurde zur größten innenpolitischen Herausforderung des 19. Jahrhunderts.",
      goals: [
        "technische und wirtschaftliche Grundlagen der Industrialisierung erklären",
        "die sozialen Folgen für Arbeiter und Städte beschreiben",
        "Antworten auf die soziale Frage vergleichen",
        "die Bedeutung der Arbeiterbewegung einordnen"
      ],
      sections: [
        {
          h: "Dampf und Eisen",
          p: [
            "Die Industrialisierung begann im 18. Jahrhundert in England. Dampfmaschinen, mechanische Spinn- und Webstühle, Kohle und Eisen ermöglichten die Massenproduktion in Fabriken. In Deutschland setzte der Durchbruch später ein, vor allem nach 1850.",
            "Eisenbahnen verkürzten Entfernungen und schufen einen großen Markt. Der Zollverein von 1834 und die Reichsgründung 1871 erleichterten den Handel. Im Kaiserreich entstand eine zweite Industrialisierungswelle mit Chemie, Elektrizität und Stahl. Unternehmen wie Krupp, Siemens und BASF wurden zu Weltfirmen."
          ],
          term: { t: "Industrialisierung", d: "Der Übergang von handwerklicher zu maschineller Produktion in Fabriken, verbunden mit neuen Energien, Verkehrswegen und Märkten." }
        },
        {
          h: "Leben in der Industriegesellschaft",
          p: [
            "Millionen Menschen zogen vom Land in die Städte, weil dort Arbeit wartete. Doch die Städte wuchsen schneller, als Wohnungen und Infrastruktur entstehen konnten. Familien lebten in engen Mietskasernen, oft ohne Wasser, Kanalisation oder ausreichend Licht.",
            "In den Fabriken arbeiteten Männer, Frauen und Kinder oft zwölf bis vierzehn Stunden. Löhne waren niedrig, Arbeitsplätze unsicher, Unfälle häufig. Kinderarbeit war bis zu den Fabrikgesetzen des 19. Jahrhunderts weit verbreitet. Krankheit, Hunger und früher Tod gehörten zur Erfahrung vieler Arbeiterfamilien."
          ],
          list: [
            "Landflucht und schnelles Städtewachstum",
            "Mietskasernen und mangelnde Hygiene",
            "lange Arbeitszeiten und Kinderarbeit",
            "keine Absicherung bei Krankheit, Unfall oder Alter",
            "Entstehung einer neuen Arbeiterschicht: das Proletariat"
          ]
        },
        {
          h: "Die soziale Frage",
          p: [
            "Die soziale Frage war die Frage, wie die Gesellschaft mit der massenhaften Not der Arbeiter umgehen sollte. Liberale setzten zunächst auf Selbsthilfe und freie Kräfte des Marktes. Unternehmer gründeten Betriebswohnungen und Krankenkassen, aber oft nur für die eigene Belegschaft.",
            "Die Arbeiterbewegung organisierte sich in Gewerkschaften, Genossenschaften und Parteien. Sie forderte höhere Löhne, kürzere Arbeitszeiten, Vereinigungsfreiheit und politische Rechte. Der Staat reagierte im Deutschen Kaiserreich zwiespältig: Einerseits verbot Bismarck 1878 die Sozialdemokratie, andererseits führte er 1883/84/89 die gesetzliche Kranken-, Unfall- und Rentenversicherung ein."
          ],
          term: { t: "Soziale Frage", d: "Die Frage nach den Ursachen und Lösungen der massenhaften sozialen Not, die mit der Industrialisierung entstand." }
        },
        {
          h: "Arbeiterbewegung und Sozialstaat",
          p: [
            "1863 entstand mit dem Allgemeinen Deutschen Arbeiterverein eine erste sozialdemokratische Organisation; 1875 vereinigten sich die Strömungen zur Sozialistischen Arbeiterpartei, der späteren SPD. Trotz Verfolgung wuchs die Bewegung und wurde zur stärksten Partei im Kaiserreich.",
            "Bismarcks Sozialversicherung war keine Wohltat aus Nächstenliebe, sondern auch ein Kampfmittel gegen die Sozialdemokratie: Sie sollte Arbeiter an den Staat binden und revolutionäre Ideen schwächen. Dennoch schuf sie ein Modell, das bis heute nachwirkt. Die soziale Frage blieb ungelöst, wurde aber institutionalisiert."
          ],
          quote: {
            t: "Die soziale Frage ist nicht nur eine Frage des Geldes, sondern eine Frage der Würde.",
            s: "Sinngemäß nach zeitgenössischen Debatten des 19. Jahrhunderts"
          }
        }
      ],
      merksatz: "Die Industrialisierung schuf enormen Reichtum und enormes Elend zugleich. Die soziale Frage war die politische Rechnung für diesen Widerspruch.",
      source: {
        t: "Bevölkerung und Arbeit in der Industriestadt",
        text: "Berlin: 1800 etwa 172.000 Einwohner, 1850 etwa 419.000, 1900 etwa 1,9 Millionen. In einer Umfrage von 1875 berichteten Arbeiterfamilien von durchschnittlich 11 bis 12 Stunden Arbeitszeit pro Tag; in vielen Betrieben arbeiteten Kinder unter 14 Jahren mit. Zugleich entstanden erste Krankenkassen und Betriebswohnungen.",
        cite: "Zusammengestellt nach zeitgenössischen Statistiken und Berichten, 1800–1900",
        q: "Welche Veränderungen lassen sich aus den Zahlen ablesen? Nenne zwei soziale Folgen und eine mögliche Reaktion.",
        a: "Berlin wuchs explosionsartig, getrieben von Landflucht und Industrie. Folgen waren Wohnungsnot, lange Arbeitszeiten und Kinderarbeit. Reaktionen waren u. a. Selbsthilfe in Gewerkschaften, betriebliche Sozialeinrichtungen und staatliche Sozialversicherungen."
      },
      quiz: [
        {
          q: "Was ermöglichte die Massenproduktion in Fabriken?",
          options: ["Dampfmaschine und mechanische Maschinen", "Die Abschaffung des Geldes", "Die Rückkehr zur Handarbeit", "Die Zunftordnung"],
          a: 0,
          e: "Dampfmaschinen und mechanische Web- und Spinnstühle ermöglichten die Produktion in großem Maßstab."
        },
        {
          q: "Welche Folge hatte die Industrialisierung für die Städte?",
          options: ["Sie schrumpften", "Sie wuchsen sehr schnell, oft ohne ausreichenden Wohnraum", "Sie wurden entvölkert", "Sie verloren alle Fabriken"],
          a: 1,
          e: "Landflucht und Fabrikarbeit ließen die Städte explosionsartig wachsen; Wohnungsnot und Hygieneprobleme waren die Folge."
        },
        {
          q: "Was bezeichnete man als soziale Frage?",
          options: ["Die Frage nach dem richtigen Steuersatz", "Die Not der Arbeiter und die Suche nach Lösungen", "Die Frage nach der Kolonialgrenze", "Die Diskussion über das Frauenwahlrecht"],
          a: 1,
          e: "Die soziale Frage betraf Wohnen, Arbeit, Gesundheit und Absicherung der industriellen Arbeiterschaft."
        },
        {
          q: "Welche Maßnahme führte Bismarck 1883 ein?",
          options: ["Die gesetzliche Krankenversicherung", "Das allgemeine Frauenwahlrecht", "Die Abschaffung der Kinderarbeit", "Die Einführung des Achtstundentags"],
          a: 0,
          e: "1883 begann die gesetzliche Krankenversicherung, 1884 folgte die Unfall-, 1889 die Rentenversicherung."
        },
        {
          q: "Warum verbot Bismarck gleichzeitig die Sozialdemokratie?",
          options: ["Weil sie für die Monarchie war", "Weil er revolutionäre Bestrebungen fürchtete", "Weil sie die Kolonien unterstützte", "Weil sie gegen die Eisenbahn war"],
          a: 1,
          e: "Bismarck sah in der Sozialdemokratie eine Gefahr für die staatliche Ordnung und bekämpfte sie mit dem Sozialistengesetz."
        },
        {
          q: "Welche Antwort auf die soziale Frage stammt von den Arbeitern selbst?",
          options: ["Betriebswohnungen der Unternehmer", "Gewerkschaften und Genossenschaften", "Die Sozialversicherung des Staates", "Die Zensur der Presse"],
          a: 1,
          e: "Arbeiter organisierten sich in Gewerkschaften, Genossenschaften und Parteien, um ihre Interessen selbst zu vertreten."
        }
      ]
    },

    /* =====================================================
       6. IMPERIALISMUS
       ===================================================== */
    {
      id: "imperialismus",
      title: "Imperialismus und Weltpolitik",
      short: "Kolonialreiche, Flottenrüstung und Krisen: Wie Europa die Welt aufteilte und den Weg in den Ersten Weltkrieg bahnte.",
      era: "weltmacht",
      years: "1880–1914",
      icon: "welt",
      level: 2,
      minutes: 38,
      intro: "Im späten 19. Jahrhundert teilten europäische Mächte weite Teile Afrikas und Asiens unter sich auf. Wirtschaftliche Interessen, nationaler Prestigedrang und rassistische Ideologien verbanden sich zu einer Politik, die die Weltkarte neu zeichnete – und Konflikte schuf, die 1914 eskalierten.",
      goals: [
        "Imperialismus und Kolonialismus begrifflich unterscheiden",
        "Ursachen und Folgen der imperialen Expansion erklären",
        "die deutsche Weltpolitik und das Wettrüsten beschreiben",
        "die Balkankrisen als Vorgeschichte des Ersten Weltkriegs einordnen"
      ],
      sections: [
        {
          h: "Was ist Imperialismus?",
          p: [
            "Imperialismus bezeichnet die Politik, mit der industrielle Großmächte politischen, wirtschaftlichen und kulturellen Einfluss über andere Regionen ausbauten. Kolonialismus ist die konkrete Herrschaft über fremde Gebiete; Imperialismus ist der umfassendere Anspruch auf Macht und Einfluss.",
            "Die Ursachen waren vielfältig: Rohstoff- und Absatzmärkte, nationale Prestigekonkurrenz, militärische Stützpunkte, missionarische und zivilisatorische Rechtfertigungen sowie rassistische Vorstellungen von der Überlegenheit der Europäer. Oft überlagerten sich diese Motive."
          ],
          term: { t: "Imperialismus", d: "Die expansive Politik von Großmächten, mit der sie fremde Regionen wirtschaftlich, politisch und kulturell beherrschten." }
        },
        {
          h: "Wettlauf um Afrika",
          p: [
            "Auf der Berliner Konferenz 1884/85 legten die europäischen Mächte Regeln für die Aufteilung Afrikas fest – ohne afrikanische Vertreter. In den folgenden Jahrzehnten wurde fast der gesamte Kontinent unter europäische Herrschaft gebracht. Großbritannien und Frankreich besaßen die größten Kolonialreiche.",
            "Deutschland erwarb ab 1884 Kolonien in Togo, Kamerun, Deutsch-Ostafrika und Deutsch-Südwestafrika. Die Herrschaft war gewaltsam: Aufstände wurden brutal niedergeschlagen, Zwangsarbeit und Strafexpeditionen waren an der Tagesordnung. Im Krieg gegen die Herero und Nama in Deutsch-Südwestafrika 1904–1908 beging das Deutsche Reich einen Völkermord."
          ],
          list: [
            "1884/85: Berliner Konferenz und Aufteilung Afrikas",
            "1884: Beginn der deutschen Kolonialherrschaft",
            "1898: Faschoda-Krise zwischen Großbritannien und Frankreich",
            "1904–1908: Völkermord an den Herero und Nama",
            "1911: Marokko-Krise zwischen Deutschland und Frankreich"
          ]
        },
        {
          h: "Wettrüsten und Bündnisse",
          p: [
            "Der Imperialismus führte zu einem Rüstungswettlauf. Deutschland baute unter Kaiser Wilhelm II. eine Hochseeflotte, die die britische Seeherrschaft herausforderte. Großbritannien antwortete mit dem Bau immer größerer Schlachtschiffe. Armeen wurden massiv vergrößert.",
            "Gleichzeitig bildeten sich Bündnisblöcke: der Dreibund von 1882 (Deutschland, Österreich-Ungarn, Italien) und die Triple Entente von 1907 (Großbritannien, Frankreich, Russland). Bündnisse sollten Sicherheit schaffen, machten aber eine lokale Krise schnell zu einer europäischen."
          ],
          term: { t: "Wettrüsten", d: "Die gegenseitige Aufrüstung von Staaten, um militärisch überlegen zu bleiben oder Gleichstand zu erreichen." }
        },
        {
          h: "Die Balkankrise",
          p: [
            "Der Balkan galt als „Pulverfass Europas“. Österreich-Ungarn annektierte 1908 Bosnien-Herzegowina, was Serbien und Russland erzürnte. In den Balkankriegen 1912/13 gewannen die Balkanstaaten Gebiete vom Osmanischen Reich, gerieten aber untereinander in Konflikt.",
            "Deutschland unterstützte Österreich-Ungarn bedingungslos – der „Blankoscheck“ von 1914 war eine Folge dieser Bindung. Als in Sarajevo der österreichische Thronfolger erschossen wurde, eskalierte die Krise innerhalb weniger Wochen zum Weltkrieg."
          ],
          quote: {
            t: "Der Balkan ist das Pulverfass Europas.",
            s: "Zeitgenössische Formel, spätes 19. Jahrhundert"
          }
        }
      ],
      merksatz: "Der Imperialismus war kein Randphänomen, sondern die Weltpolitik der Großmächte – mit Kolonialherrschaft, Rassismus und einem Rüstungswettlauf, der 1914 in den Krieg führte.",
      source: {
        t: "Die Berliner Konferenz",
        text: "Die Signatarmächte verpflichten sich, in den Gebieten des afrikanischen Kontinents die Freiheit des Handels zu sichern, die Sklaverei zu bekämpfen und die Ordnung aufrechtzuerhalten. Gebietsansprüche müssen durch tatsächliche Besetzung und Benachrichtigung der anderen Mächte geltend gemacht werden.",
        cite: "Schlussakte der Berliner Konferenz, 1885 (zusammengefasst)",
        q: "Wer fehlte bei dieser Konferenz? Was sagt das über die Legitimation kolonialer Herrschaft?",
        a: "Afrikanische Vertreter fehlten vollständig. Europäische Mächte entschieden über afrikanische Gebiete, ohne die dort lebenden Menschen zu beteiligen. Das zeigt die rassistische und machtpolitische Grundlage kolonialer Herrschaft."
      },
      quiz: [
        {
          q: "Was unterschied den Imperialismus vom älteren Kolonialismus?",
          options: ["Er war ausschließlich friedlich", "Er umfasste einen umfassenderen Anspruch auf politische, wirtschaftliche und kulturelle Herrschaft", "Er betraf nur Europa", "Er verzichtete auf Militär"],
          a: 1,
          e: "Imperialismus meint den umfassenden Machtanspruch; Kolonialismus ist die konkrete Herrschaft über fremde Gebiete."
        },
        {
          q: "Was geschah auf der Berliner Konferenz 1884/85?",
          options: ["Deutschland wurde geeint", "Europäische Mächte regelten die Aufteilung Afrikas", "Der Erste Weltkrieg beendet", "Die Sklaverei wurde weltweit abgeschafft"],
          a: 1,
          e: "Ohne afrikanische Beteiligung wurden Regeln für die koloniale Aufteilung Afrikas festgelegt."
        },
        {
          q: "Welche deutsche Kolonie war Schauplatz des Völkermords an Herero und Nama?",
          options: ["Togo", "Kamerun", "Deutsch-Südwestafrika", "Deutsch-Ostafrika"],
          a: 2,
          e: "In Deutsch-Südwestafrika, dem heutigen Namibia, beging das Deutsche Reich 1904–1908 einen Völkermord."
        },
        {
          q: "Gegen welche Macht richtete sich der deutsche Flottenbau vor allem?",
          options: ["Frankreich", "Russland", "Großbritannien", "Österreich-Ungarn"],
          a: 2,
          e: "Die Hochseeflotte sollte die britische Seeherrschaft herausfordern und Deutschland Weltgeltung verschaffen."
        },
        {
          q: "Welche Bündnisse standen sich 1914 gegenüber?",
          options: ["Dreibund und Triple Entente", "NATO und Warschauer Pakt", "Rheinbund und Deutscher Bund", "Heilige Allianz und Zollverein"],
          a: 0,
          e: "Dem Dreibund stand die Triple Entente aus Großbritannien, Frankreich und Russland gegenüber."
        },
        {
          q: "Warum galt der Balkan als Pulverfass Europas?",
          options: ["Weil dort Erdöl entdeckt wurde", "Weil sich dort die Interessen Österreich-Ungarns, Russlands und Serbiens überlagerten", "Weil dort die Französische Revolution begann", "Weil dort die NATO gegründet wurde"],
          a: 1,
          e: "Nationale Konflikte und Großmachtinteressen machten den Balkan zu einer explosiven Region."
        }
      ]
    },

    /* =====================================================
       7. ERSTER WELTKRIEG
       ===================================================== */
    {
      id: "erster-weltkrieg",
      title: "Der Erste Weltkrieg",
      short: "Von Sarajevo nach Versailles: Wie ein Attentat die Welt in einen industrialisierten Massenkrieg stürzte.",
      era: "weltmacht",
      years: "1914–1918",
      icon: "krieg",
      level: 3,
      minutes: 42,
      intro: "Der Erste Weltkrieg war die „Urkatastrophe“ des 20. Jahrhunderts. Er zerstörte Imperien, tötete Millionen Menschen und hinterließ eine Gesellschaft, die nicht mehr dieselbe war. Zum ersten Mal wurde die gesamte Wirtschaft und Bevölkerung eines Landes für den Krieg mobilisiert.",
      goals: [
        "die Julikrise 1914 und die Kriegsschuldfrage erörtern",
        "den Verlauf und die Besonderheiten des industrialisierten Krieges beschreiben",
        "die Bedeutung der Heimatfront erklären",
        "das Kriegsende und seine Folgen für Deutschland einordnen"
      ],
      sections: [
        {
          h: "Der Weg in den Krieg",
          p: [
            "Am 28. Juni 1914 erschoss der serbische Nationalist Gavrilo Princip in Sarajevo den österreichischen Thronfolger Franz Ferdinand. Österreich-Ungarn stellte Serbien ein Ultimatum, das bewusst unannehmbar war. Deutschland sicherte Österreich-Ungarn die volle Unterstützung zu – der sogenannte Blankoscheck.",
            "Russland mobilisierte zugunsten Serbiens, Deutschland erklärte Russland und Frankreich den Krieg, und der deutsche Einmarsch in Belgien brachte Großbritannien auf den Plan. Binnen weniger Tage war aus einer regionalen Krise ein Weltkrieg geworden. Die Frage nach der Schuld ist bis heute Gegenstand der Forschung."
          ],
          term: { t: "Julikrise", d: "Die diplomatische Krise im Juli 1914, die nach dem Attentat von Sarajevo zum Ausbruch des Ersten Weltkriegs führte." }
        },
        {
          h: "Krieg der Materialien",
          p: [
            "Der deutsche Schlieffen-Plan sollte Frankreich schnell besiegen, scheiterte aber an der Marne. An der Westfront erstarrte der Krieg im Stellungskrieg. Soldaten lebten in Schützengräben, zwischen Minen, Artilleriefeuer, Schlamm und Leichen.",
            "Die Schlachten von Verdun und an der Somme 1916 wurden zu Materialschlachten: Millionen Granaten, Hunderttausende Tote, kaum Geländegewinn. Maschinengewehre, Giftgas, Panzer und Flugzeuge machten den Krieg industriell. An der Ostfront und in den Kolonien wurde ebenfalls gekämpft."
          ],
          list: [
            "1914: Attentat von Sarajevo und Kriegsausbruch",
            "1914: Scheitern des Schlieffen-Plans an der Marne",
            "1915: Giftgas bei Ypern",
            "1916: Verdun und Somme – Materialschlachten",
            "1917: Kriegseintritt der USA und Russische Revolution",
            "1918: Waffenstillstand am 11. November"
          ]
        },
        {
          h: "Heimatfront und totaler Krieg",
          p: [
            "Der Krieg wurde an der „Heimatfront“ mitgeführt. Frauen übernahmen Arbeit in Fabriken und Verwaltung, Lebensmittel wurden rationiert, Kriegsanleihen finanzierten die Rüstung. Propaganda und Zensur sollten die Bevölkerung bei Laune halten.",
            "Der Hungerwinter 1916/17, der Tod von Millionen Soldaten und die wachsende Kriegsmüdigkeit untergruben die Unterstützung. Streiks und Proteste nahmen zu. Der Krieg totalisierte sich: Wirtschaft, Wissenschaft, Medien und Alltag wurden dem Ziel des Sieges untergeordnet."
          ],
          term: { t: "Totaler Krieg", d: "Ein Krieg, in dem nicht nur Armeen, sondern die gesamte Gesellschaft, Wirtschaft und Bevölkerung eines Staates mobilisiert werden." }
        },
        {
          h: "1917/18: Das Ende",
          p: [
            "1917 traten die USA in den Krieg ein, nachdem Deutschland den uneingeschränkten U-Boot-Krieg erklärt hatte. Im selben Jahr brachte die Russische Revolution den Krieg im Osten teilweise zum Erliegen. Deutschland konnte den Krieg allein gegen die Westmächte nicht mehr gewinnen.",
            "Die deutsche Frühjahrsoffensive 1918 scheiterte, die Alliierten drängten die deutschen Truppen zurück. Anfang November 1918 meuterten Matrosen in Kiel; die Novemberrevolution breitete sich aus. Am 11. November 1918 endete der Krieg mit einem Waffenstillstand. Der Vertrag von Versailles 1919 legte Deutschland schwere Bedingungen auf."
          ],
          quote: {
            t: "Der Krieg ist der Vater aller Dinge.",
            s: "Heraklit – ein Satz, der im Ersten Weltkrieg auf grausame Weise widerlegt wurde"
          }
        }
      ],
      merksatz: "Der Erste Weltkrieg war kein Unfall der Diplomatie allein: Imperialismus, Nationalismus, Bündniszwänge und ein Wettrüsten hatten Europa in eine Lage gebracht, in der eine Krise genügte.",
      source: {
        t: "Der Vertrag von Versailles",
        text: "Artikel 231: Die Alliierten und Assoziierten Regierungen erklären, und Deutschland erkennt an, dass Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind, die die Alliierten und Assoziierten Regierungen und ihre Staatsangehörigen infolge des Krieges erlitten haben.",
        cite: "Friedensvertrag von Versailles, Artikel 231, 1919 (deutsche Übersetzung)",
        q: "Warum war Artikel 231 für Deutschland politisch so brisant? Nenne eine Folge für die Weimarer Republik.",
        a: "Artikel 231 wies Deutschland die alleinige Verantwortung für den Krieg zu – die „Kriegsschuldlüge“ wurde zum innenpolitischen Kampfbegriff. Die daraus abgeleiteten Reparationen und Gebietsabtretungen belasteten die Weimarer Republik und wurden von Nationalisten zur Delegitimierung der Demokratie genutzt."
      },
      quiz: [
        {
          q: "Welches Ereignis gilt als unmittelbarer Auslöser des Ersten Weltkriegs?",
          options: ["Der Sturm auf die Bastille", "Das Attentat von Sarajevo", "Die Gründung des Deutschen Bundes", "Die Berliner Konferenz"],
          a: 1,
          e: "Am 28. Juni 1914 wurde in Sarajevo der österreichische Thronfolger Franz Ferdinand erschossen."
        },
        {
          q: "Was war der Schlieffen-Plan?",
          options: ["Ein deutscher Plan für einen schnellen Sieg über Frankreich", "Ein französischer Verteidigungsplan", "Ein britischer Flottenplan", "Ein russischer Mobilmachungsplan"],
          a: 0,
          e: "Der Schlieffen-Plan sah einen schnellen Angriff auf Frankreich über Belgien vor, scheiterte aber an der Marne."
        },
        {
          q: "Was kennzeichnete die Schlachten von Verdun und an der Somme?",
          options: ["Bewegungskrieg mit schnellen Vorstößen", "Materialschlachten mit massivem Artilleriefeuer und hohen Verlusten", "Kämpfe ausschließlich zur See", "Den Einsatz von Atomwaffen"],
          a: 1,
          e: "Verdun und die Somme stehen für die industrielle Kriegführung: Millionen Granaten, Hunderttausende Tote, kaum Geländegewinn."
        },
        {
          q: "Warum wird der Erste Weltkrieg als totaler Krieg bezeichnet?",
          options: ["Weil nur Soldaten beteiligt waren", "Weil Wirtschaft, Gesellschaft und Bevölkerung mobilisiert wurden", "Weil er nur in Europa stattfand", "Weil er ohne Propaganda geführt wurde"],
          a: 1,
          e: "Der Krieg erfasste die gesamte Gesellschaft: Rationierung, Frauenarbeit, Propaganda, Kriegsanleihen und Zensur."
        },
        {
          q: "Was geschah im November 1918 in Deutschland?",
          options: ["Die Weimarer Verfassung trat in Kraft", "Matrosen meuterten, die Novemberrevolution begann, der Krieg endete", "Hitler wurde Reichskanzler", "Deutschland trat dem Völkerbund bei"],
          a: 1,
          e: "Der Matrosenaufstand in Kiel löste die Novemberrevolution aus; am 11. November endete der Krieg."
        },
        {
          q: "Welche Aussage zum Vertrag von Versailles ist richtig?",
          options: ["Er beendete den Krieg ohne Bedingungen", "Er verpflichtete Deutschland zu Gebietsabtretungen, Abrüstung und Reparationen", "Er teilte Deutschland in vier Besatzungszonen", "Er gründete den Deutschen Bund"],
          a: 1,
          e: "Versailles belastete Deutschland mit Gebietsverlusten, Rüstungsbeschränkungen und Reparationen; Artikel 231 wies ihm die Kriegsschuld zu."
        }
      ]
    },

    /* =====================================================
       8. WEIMARER REPUBLIK
       ===================================================== */
    {
      id: "weimarer-republik",
      title: "Die Weimarer Republik",
      short: "Deutschlands erste Demokratie: zwischen Aufbruch, Hyperinflation und Weltwirtschaftskrise.",
      era: "republik",
      years: "1918–1933",
      icon: "weimar",
      level: 3,
      minutes: 44,
      intro: "Die Weimarer Republik war ein Experiment mit vielen Gegnern. Sie entstand aus der Niederlage, musste den Versailler Vertrag umsetzen und wurde von rechts und links bekämpft. In den „Goldenen Zwanzigern“ blühte die Kultur – doch die Weltwirtschaftskrise zerstörte die Demokratie von innen.",
      goals: [
        "die Novemberrevolution und die Weimarer Verfassung erklären",
        "Belastungen durch Versailles und die Krisenjahre 1919–1923 darstellen",
        "die Goldenen Zwanziger und ihre Grenzen beurteilen",
        "den Aufstieg des Nationalsozialismus aus der Krise erklären"
      ],
      sections: [
        {
          h: "Novemberrevolution und Verfassung",
          p: [
            "Im November 1918 breitete sich die Revolution von Kiel aus. Räte aus Arbeitern und Soldaten übernahmen vielerorts die Macht. Der Sozialdemokrat Friedrich Ebert wurde Regierungschef; er setzte auf eine parlamentarische Demokratie und arbeitete mit dem alten Militär zusammen, um Chaos und Radikalisierung zu verhindern.",
            "Die Nationalversammlung trat 1919 in Weimar zusammen, weil Berlin zu unruhig war. Die Verfassung schuf eine parlamentarische Demokratie mit Reichstag, Reichspräsident und Grundrechten. Erstmals erhielten Frauen das Wahlrecht. Schwachstellen waren das Verhältniswahlrecht, die starke Stellung des Präsidenten und der Artikel 48, der Notverordnungen ermöglichte."
          ],
          term: { t: "Weimarer Verfassung", d: "Die demokratische Verfassung des Deutschen Reiches von 1919: Republik, Reichstag, Reichspräsident, Grundrechte und Frauenwahlrecht." }
        },
        {
          h: "Versailles und die Krisenjahre",
          p: [
            "Der Vertrag von Versailles wurde in Deutschland als Diktat empfunden. Gebietsverluste, Abrüstung und hohe Reparationen belasteten Wirtschaft und Politik. Nationalisten und Militärs verbreiteten die Dolchstoßlegende: Die Demokraten hätten das unbesiegte Heer von hinten erdolcht.",
            "1919/20 erschütterten kommunistische Aufstände und rechtsradikale Putschversuche die Republik. 1923 besetzten Frankreich und Belgien das Ruhrgebiet, die Regierung rief zum passiven Widerstand auf und ließ Geld drucken. Die Folge war eine Hyperinflation: Geld verlor täglich an Wert, Ersparnisse wurden vernichtet."
          ],
          list: [
            "1919: Nationalversammlung in Weimar, Frauenwahlrecht",
            "1920: Kapp-Putsch",
            "1923: Ruhrbesetzung und Hyperinflation",
            "1923: Hitler-Putsch in München",
            "1924: Rentenmark stabilisiert die Währung"
          ]
        },
        {
          h: "Die Goldenen Zwanziger",
          p: [
            "Nach der Währungsreform und dem Dawes-Plan 1924 kehrte eine gewisse Stabilität zurück. Ausländische Kredite finanzierten Investitionen, die Wirtschaft wuchs, und die Kultur blühte: Bauhaus, Film, Jazz, moderne Architektur und ein neues Frauenbild prägten die Zeit.",
            "Doch die Stabilität war fragil. Die Wirtschaft hing an amerikanischen Krediten, und politische Extreme blieben stark. Die „Goldenen Zwanziger“ waren für viele Menschen keine goldene Zeit: Arbeitslosigkeit, Wohnungsnot und soziale Ungleichheit blieben bestehen."
          ],
          term: { t: "Dawes-Plan", d: "Ein internationaler Plan von 1924, der die deutschen Reparationen neu regelte und amerikanische Kredite ermöglichte." }
        },
        {
          h: "Weltwirtschaftskrise und das Ende",
          p: [
            "Der Börsenkrach in New York im Oktober 1929 löste eine Weltwirtschaftskrise aus. Amerikanische Kredite wurden zurückgerufen, die Industrie brach ein, die Arbeitslosigkeit stieg auf über sechs Millionen. Die Regierungen regierten zunehmend mit Notverordnungen statt mit dem Parlament.",
            "Die NSDAP nutzte die Krise, um Wut und Angst in Stimmen umzuwandeln. 1930 erreichte sie 18 Prozent, im Juli 1932 über 37 Prozent. Am 30. Januar 1933 ernannte Reichspräsident Hindenburg Adolf Hitler zum Reichskanzler – die Demokratie wurde von ihren Eliten und einer massenhaften Bewegung zugleich beseitigt."
          ],
          quote: {
            t: "Die Republik ist nicht an ihren Feinden gescheitert, sondern an der Gleichgültigkeit ihrer Freunde.",
            s: "Sinngemäß nach zeitgenössischen Deutungen der Weimarer Republik"
          }
        }
      ],
      merksatz: "Weimar hatte eine moderne Verfassung, aber zu wenige überzeugte Demokraten – und zu viele Gegner, die die Krise für die Zerstörung der Demokratie nutzten.",
      source: {
        t: "Reichstagswahlen 1928–1933",
        text: "NSDAP-Stimmenanteile: 1928: 2,6 Prozent; 1930: 18,3 Prozent; Juli 1932: 37,3 Prozent; November 1932: 33,1 Prozent; März 1933: 43,9 Prozent. Arbeitslosenzahl: 1928 etwa 1,4 Millionen; 1932 etwa 6 Millionen.",
        cite: "Zusammengestellt nach amtlichen Wahlergebnissen und Arbeitslosenstatistiken",
        q: "Beschreibe den Zusammenhang zwischen Arbeitslosigkeit und NSDAP-Erfolg. Welche Grenzen hat diese Erklärung?",
        a: "Mit dem Anstieg der Arbeitslosigkeit wuchs auch der Stimmenanteil der NSDAP deutlich. Die Krise ist eine wichtige Erklärung, reicht aber nicht allein: Propaganda, Gewalt, Schwäche der anderen Parteien und die Bereitschaft der Eliten zur Machtübergabe kamen hinzu."
      },
      quiz: [
        {
          q: "Wo trat 1919 die Nationalversammlung zusammen?",
          options: ["In Berlin", "In Weimar", "In München", "In Versailles"],
          a: 1,
          e: "Wegen der Unruhen in Berlin tagte die Nationalversammlung in Weimar – daher der Name Weimarer Republik."
        },
        {
          q: "Welche Neuerung brachte die Weimarer Verfassung?",
          options: ["Das Frauenwahlrecht", "Die Wiedereinführung der Monarchie", "Die Abschaffung des Reichstags", "Die Zensur der Presse"],
          a: 0,
          e: "1919 erhielten Frauen erstmals das aktive und passive Wahlrecht auf Reichsebene."
        },
        {
          q: "Was war die Dolchstoßlegende?",
          options: ["Ein militärischer Plan", "Die Behauptung, Demokraten hätten das Heer verraten", "Ein Wirtschaftsprogramm", "Eine neue Währung"],
          a: 1,
          e: "Die Legende sollte die Niederlage erklären und die Demokratie delegitimieren. Sie war historisch falsch."
        },
        {
          q: "Was löste die Hyperinflation 1923 aus?",
          options: ["Die Einführung des Euro", "Die Ruhrbesetzung und das Drucken immer neuen Geldes", "Den Beitritt zum Völkerbund", "Die Wahl Hindenburgs"],
          a: 1,
          e: "Passiver Widerstand und Geldschöpfung trieben die Inflation extrem an; Ersparnisse wurden wertlos."
        },
        {
          q: "Was kennzeichnete die Goldenen Zwanziger?",
          options: ["Politische Stabilität ohne soziale Probleme", "Kulturellen Aufbruch bei fragiler wirtschaftlicher Stabilität", "Das Ende der Arbeitslosigkeit", "Die Rückkehr des Kaisers"],
          a: 1,
          e: "Kultur und Wirtschaft erlebten einen Aufschwung, der aber auf ausländischen Krediten und sozialen Gegensätzen beruhte."
        },
        {
          q: "Wie wurde Hitler am 30. Januar 1933 Reichskanzler?",
          options: ["Durch einen Volksentscheid", "Durch die Ernennung durch Reichspräsident Hindenburg", "Durch einen Militärputsch", "Durch eine Wahl des Reichstags"],
          a: 1,
          e: "Hindenburg ernannte Hitler zum Kanzler einer Koalitionsregierung – ohne dass die NSDAP die absolute Mehrheit hatte."
        }
      ]
    },

    /* =====================================================
       9. NATIONALSOZIALISMUS
       ===================================================== */
    {
      id: "nationalsozialismus",
      title: "Nationalsozialismus 1933–1939",
      short: "Wie aus einer Demokratie eine Diktatur wurde: Machtübergabe, Gleichschaltung, Verfolgung und der Weg in den Krieg.",
      era: "republik",
      years: "1933–1939",
      icon: "diktatur",
      level: 3,
      minutes: 46,
      intro: "Innerhalb weniger Monate verwandelte die NSDAP die Weimarer Republik in eine Diktatur. Terror, Propaganda und Gesetze griffen ineinander. Die nationalsozialistische Ideologie führte zur Entrechtung, Verfolgung und Ermordung von Millionen Menschen. Der Weg in den Zweiten Weltkrieg begann nicht 1939, sondern mit der Machtübergabe 1933.",
      goals: [
        "die Machtübergabe und die Errichtung der NS-Diktatur erklären",
        "Mittel der Gleichschaltung und des Terrors beschreiben",
        "die nationalsozialistische Ideologie und ihre Folgen für die Opfer benennen",
        "die Außenpolitik bis 1939 einordnen"
      ],
      sections: [
        {
          h: "Machtübergabe 1933",
          p: [
            "Hitler wurde am 30. Januar 1933 Reichskanzler einer Koalition aus NSDAP und Deutschnationalen. Zunächst saßen nur wenige NSDAP-Minister im Kabinett. Die Konservativen glaubten, Hitler „zähmen“ zu können – eine verhängnisvolle Fehleinschätzung.",
            "Der Reichstagsbrand am 27. Februar 1933 wurde zum Vorwand für die Verfolgung politischer Gegner. Die Reichstagsbrandverordnung setzte Grundrechte außer Kraft. Bei der Reichstagswahl am 5. März 1933 erreichte die NSDAP 43,9 Prozent; mit dem Ermächtigungsgesetz vom 23. März konnte die Regierung Gesetze ohne Parlament erlassen."
          ],
          term: { t: "Ermächtigungsgesetz", d: "Das Gesetz vom 23. März 1933, das der Reichsregierung erlaubte, Gesetze ohne Zustimmung des Reichstags zu erlassen – die rechtliche Grundlage der NS-Diktatur." }
        },
        {
          h: "Gleichschaltung und Terror",
          p: [
            "Die NSDAP beseitigte die demokratische Ordnung Schritt für Schritt. Länderparlamente wurden aufgelöst, Gewerkschaften zerschlagen, Parteien verboten. Die SA und später die SS übernahmen die Kontrolle der Straße; Konzentrationslager entstanden bereits 1933.",
            "Propaganda, Reichskulturkammer und Hitlerjugend sollten die Gesellschaft ideologisch formen. Wer sich widersetzte, wurde verhaftet, gefoltert oder ermordet. Emigration war für viele die einzige Rettung. Widerstand gab es, aber er blieb bis 1945 minoritär und wurde brutal verfolgt."
          ],
          list: [
            "27. Februar 1933: Reichstagsbrand",
            "23. März 1933: Ermächtigungsgesetz",
            "April 1933: Boykott jüdischer Geschäfte, Berufsverbote",
            "Mai 1933: Bücherverbrennung",
            "1933: erste Konzentrationslager",
            "1934: Röhm-Putsch und Aufstieg der SS"
          ]
        },
        {
          h: "Ideologie und Verfolgung",
          p: [
            "Die NS-Ideologie beruhte auf Rassismus, Antisemitismus, Sozialdarwinismus und dem Führerkult. Sie behauptete eine „arische Herrenrasse“ und erklärte Juden, Sinti und Roma, Menschen mit Behinderungen, Homosexuelle und politische Gegner zu Feinden. Diese Ideologie war keine Randerscheinung, sondern Grundlage der Politik.",
            "Mit den Nürnberger Gesetzen 1935 wurden Juden zu Bürgern zweiter Klasse erklärt. Pogrome, Entrechtung, Berufsverbote und Ausplünderung folgten. In der Reichspogromnacht vom 9. November 1938 wurden Synagogen zerstört und Tausende verhaftet. Die systematische Ermordung im Holocaust begann später, doch die Voraussetzungen wurden 1933–1939 geschaffen."
          ],
          term: { t: "Antisemitismus", d: "Die Feindschaft gegen Juden. Der nationalsozialistische Antisemitismus war rassistisch begründet und bildete den Kern der NS-Ideologie." }
        },
        {
          h: "Außenpolitik und Weg in den Krieg",
          p: [
            "Hitler verfolgte offen die Revision des Versailler Vertrags. 1935 führte er die Wehrpflicht wieder ein, 1936 marschierte die Wehrmacht in das entmilitarisierte Rheinland ein. 1938 folgte der „Anschluss“ Österreichs, im Münchner Abkommen wurde die Tschechoslowakei zerteilt.",
            "Großbritannien und Frankreich reagierten mit Appeasement – der Hoffnung, Hitler durch Zugeständnisse zu besänftigen. Am 1. September 1939 überfiel Deutschland Polen. Großbritannien und Frankreich erklärten den Krieg. Der Zweite Weltkrieg begann – mit einer Diktatur, die ihre Ziele nie verheimlicht hatte."
          ],
          quote: {
            t: "Wer die Freiheit aufgibt, um Sicherheit zu gewinnen, wird am Ende beides verlieren.",
            s: "Benjamin Franklin – ein Satz, der auf die Appeasement-Politik passt"
          }
        }
      ],
      merksatz: "Die NS-Diktatur entstand nicht durch einen einzigen Putsch, sondern durch die Verbindung von Terror, Propaganda, Gesetzen und der Bereitschaft konservativer Eliten, mit Hitler zusammenzuarbeiten.",
      source: {
        t: "Die Nürnberger Gesetze",
        text: "Reichsbürgergesetz: Staatsangehöriger ist, wer dem Schutzverband des Deutschen Reiches angehört. Reichsbürger ist nur der Staatsangehörige deutschen oder artverwandten Blutes. Gesetz zum Schutze des deutschen Blutes und der deutschen Ehre: Eheschließungen zwischen Juden und Staatsangehörigen deutschen oder artverwandten Blutes sind verboten.",
        cite: "Nürnberger Gesetze, 15. September 1935 (gekürzt)",
        q: "Wie wird hier eine rechtliche Ungleichheit begründet? Welche Folgen hatte das für die Betroffenen?",
        a: "Die Gesetze teilen die Bevölkerung nach rassistischen Kategorien in Reichsbürger und Staatsangehörige ohne volle Rechte. Juden wurden entrechtet, Ehen und Beziehungen verboten, Berufe und öffentliches Leben eingeschränkt. Die Nürnberger Gesetze waren ein Schritt auf dem Weg zur systematischen Verfolgung und Ermordung."
      },
      quiz: [
        {
          q: "Welches Gesetz ermöglichte der NS-Regierung, ohne Parlament zu regieren?",
          options: ["Das Reichsbürgergesetz", "Das Ermächtigungsgesetz", "Das Sozialistengesetz", "Der Dawes-Plan"],
          a: 1,
          e: "Das Ermächtigungsgesetz vom 23. März 1933 verlagerten die Gesetzgebung faktisch auf die Regierung."
        },
        {
          q: "Was geschah in der Reichspogromnacht 1938?",
          options: ["Synagogen wurden zerstört und Juden verhaftet", "Die Weimarer Verfassung wurde verabschiedet", "Der Erste Weltkrieg endete", "Die NSDAP wurde gegründet"],
          a: 0,
          e: "Vom 9. auf den 10. November 1938 organisierte die NS-Führung Pogrome gegen die jüdische Bevölkerung."
        },
        {
          q: "Was war das Ziel der Gleichschaltung?",
          options: ["Die Gleichheit aller Bürger herzustellen", "Alle gesellschaftlichen Bereiche unter NS-Kontrolle zu bringen", "Die Länder zu stärken", "Die Demokratie zu reformieren"],
          a: 1,
          e: "Gleichschaltung meint die Unterordnung von Ländern, Parteien, Verbänden, Medien und Kultur unter die NSDAP."
        },
        {
          q: "Welche Ideologie war zentral für den Nationalsozialismus?",
          options: ["Liberalismus", "Rassismus und Antisemitismus", "Sozialismus", "Konservatismus"],
          a: 1,
          e: "Die NS-Ideologie beruhte auf Rassismus, Antisemitismus, Sozialdarwinismus und Führerkult."
        },
        {
          q: "Was bezeichnete man als Appeasement-Politik?",
          options: ["Die Aufrüstung Deutschlands", "Die Beschwichtigung Hitlers durch Zugeständnisse", "Die Allianz mit der Sowjetunion", "Die Besetzung Polens"],
          a: 1,
          e: "Großbritannien und Frankreich versuchten, Hitler durch Zugeständnisse zu beruhigen – ein politisches Scheitern."
        },
        {
          q: "Wann begann der Zweite Weltkrieg in Europa?",
          options: ["1933", "1938", "1939", "1941"],
          a: 2,
          e: "Am 1. September 1939 überfiel Deutschland Polen; zwei Tage später erklärten Großbritannien und Frankreich den Krieg."
        }
      ]
    }
  ],

  /* =====================================================
     ZEITSTRAHL
     ===================================================== */
  timeline: [
    { y: "1789", d: "14. Juli", t: "Sturm auf die Bastille", x: "Die Pariser Bevölkerung befreit Gefangene aus dem Staatsgefängnis. Das Datum wird zum Symbol der Revolution.", era: "revolution", topic: "franzoesische-revolution", tag: "Ereignis" },
    { y: "1789", d: "26. August", t: "Erklärung der Menschen- und Bürgerrechte", x: "Die Nationalversammlung formuliert Freiheit, Gleichheit vor dem Gesetz und Volkssouveränität.", era: "revolution", topic: "franzoesische-revolution", tag: "Idee" },
    { y: "1791", d: "September", t: "Konstitutionelle Monarchie", x: "Frankreich erhält eine Verfassung. Der König bleibt, ist aber an Gesetze gebunden.", era: "revolution", topic: "franzoesische-revolution", tag: "Politik" },
    { y: "1793", d: "21. Januar", t: "Hinrichtung Ludwigs XVI.", x: "Die Republik beseitigt den König. Die Revolution radikalisiert sich.", era: "revolution", topic: "franzoesische-revolution", tag: "Ereignis" },
    { y: "1793", d: "1793/94", t: "Schreckensherrschaft", x: "Die Jakobiner unter Robespierre reagieren mit Terror auf Krieg und innere Gegner.", era: "revolution", topic: "franzoesische-revolution", tag: "Gewalt" },
    { y: "1799", d: "9. November", t: "Staatsstreich Napoleons", x: "Napoleon beendet das Direktorium und wird Erster Konsul.", era: "revolution", topic: "napoleon", tag: "Politik" },
    { y: "1804", d: "März", t: "Code Civil", x: "Frankreich erhält ein modernes Zivilgesetzbuch: Gleichheit, Eigentum, Zivilehe.", era: "revolution", topic: "napoleon", tag: "Recht" },
    { y: "1804", d: "2. Dezember", t: "Napoleon wird Kaiser", x: "Napoleon krönt sich selbst. Aus dem General der Revolution wird ein Monarch.", era: "revolution", topic: "napoleon", tag: "Politik" },
    { y: "1806", d: "Juli", t: "Rheinbund und Ende des Alten Reiches", x: "16 deutsche Staaten treten aus dem Reich aus. Franz II. legt die Kaiserkrone nieder.", era: "revolution", topic: "napoleon", tag: "Ereignis" },
    { y: "1812", d: "Herbst", t: "Russlandfeldzug", x: "Napoleons Grande Armée erleidet eine katastrophale Niederlage.", era: "revolution", topic: "napoleon", tag: "Krieg" },
    { y: "1813", d: "16.–19. Oktober", t: "Völkerschlacht bei Leipzig", x: "Die Alliierten besiegen Napoleon. Seine Herrschaft über Deutschland bricht zusammen.", era: "revolution", topic: "napoleon", tag: "Krieg" },
    { y: "1815", d: "Juni", t: "Wiener Kongress und Waterloo", x: "Europa wird neu geordnet. Napoleon verliert endgültig bei Waterloo.", era: "revolution", topic: "napoleon", tag: "Politik" },
    { y: "1817", d: "18. Oktober", t: "Wartburgfest", x: "Studenten fordern Einheit und Freiheit. Die Fürsten reagieren mit Misstrauen.", era: "nation", topic: "restauration-vormaerz", tag: "Bewegung" },
    { y: "1819", d: "September", t: "Karlsbader Beschlüsse", x: "Pressezensur, Universitätskontrolle und Vereinsverbote verschärfen die Restauration.", era: "nation", topic: "restauration-vormaerz", tag: "Politik" },
    { y: "1830", d: "Juli", t: "Julirevolution in Paris", x: "Der französische König wird gestürzt. Die Welle erreicht Deutschland.", era: "nation", topic: "restauration-vormaerz", tag: "Ereignis" },
    { y: "1832", d: "27. Mai", t: "Hambacher Fest", x: "Zehntausende fordern Freiheit, Einheit und Volkssouveränität.", era: "nation", topic: "restauration-vormaerz", tag: "Bewegung" },
    { y: "1834", d: "Januar", t: "Deutscher Zollverein", x: "Viele deutsche Staaten beseitigen Binnenzölle – ein Schritt zur wirtschaftlichen Einigung.", era: "nation", topic: "restauration-vormaerz", tag: "Wirtschaft" },
    { y: "1835", d: "7. Dezember", t: "Erste deutsche Eisenbahn", x: "Die Ludwigseisenbahn zwischen Nürnberg und Fürth eröffnet.", era: "nation", topic: "industrialisierung", tag: "Technik" },
    { y: "1848", d: "März", t: "Märzrevolution", x: "Aufstände in Wien, Berlin und vielen Städten. Metternich flieht.", era: "nation", topic: "revolution-1848", tag: "Ereignis" },
    { y: "1848", d: "18. Mai", t: "Frankfurter Nationalversammlung", x: "Das erste gesamtdeutsche Parlament tritt in der Paulskirche zusammen.", era: "nation", topic: "revolution-1848", tag: "Politik" },
    { y: "1849", d: "März", t: "Verfassung und Kaiserkrone", x: "Die Paulskirche beschließt eine Verfassung. Friedrich Wilhelm IV. lehnt die Krone ab.", era: "nation", topic: "revolution-1848", tag: "Politik" },
    { y: "1862", d: "September", t: "Bismarck wird Ministerpräsident", x: "Preußen setzt auf Heeresreform und Machtpolitik statt auf das Parlament.", era: "nation", topic: "revolution-1848", tag: "Politik" },
    { y: "1866", d: "Juli", t: "Krieg gegen Österreich", x: "Preußen besiegt Österreich bei Königgrätz und übernimmt die Führung im Norden.", era: "nation", topic: "revolution-1848", tag: "Krieg" },
    { y: "1871", d: "18. Januar", t: "Reichsgründung", x: "Das Deutsche Kaiserreich wird in Versailles ausgerufen. Deutschland ist Nationalstaat – ohne Österreich.", era: "nation", topic: "revolution-1848", tag: "Politik" },
    { y: "1873", d: "Mai", t: "Gründerkrach", x: "Ein Börsenkrach beendet den Gründerboom und löst eine lange Depression aus.", era: "weltmacht", topic: "industrialisierung", tag: "Wirtschaft" },
    { y: "1878", d: "Oktober", t: "Sozialistengesetz", x: "Bismarck verbietet sozialdemokratische Vereine und Zeitungen.", era: "weltmacht", topic: "industrialisierung", tag: "Politik" },
    { y: "1883", d: "Juni", t: "Krankenversicherung", x: "Das Kaiserreich führt die gesetzliche Krankenversicherung ein – Beginn des Sozialstaats.", era: "weltmacht", topic: "industrialisierung", tag: "Sozialpolitik" },
    { y: "1884", d: "November", t: "Berliner Konferenz", x: "Europäische Mächte regeln die Aufteilung Afrikas – ohne afrikanische Beteiligung.", era: "weltmacht", topic: "imperialismus", tag: "Kolonialismus" },
    { y: "1888", d: "Juni", t: "Wilhelm II. wird Kaiser", x: "Der junge Kaiser will Deutschland zur Weltmacht führen und entlässt 1890 Bismarck.", era: "weltmacht", topic: "imperialismus", tag: "Politik" },
    { y: "1904", d: "1904–08", t: "Völkermord an Herero und Nama", x: "Das Deutsche Reich führt einen Vernichtungskrieg in Deutsch-Südwestafrika.", era: "weltmacht", topic: "imperialismus", tag: "Gewalt" },
    { y: "1907", d: "August", t: "Triple Entente", x: "Großbritannien, Frankreich und Russland bilden einen Bündnisblock.", era: "weltmacht", topic: "imperialismus", tag: "Bündnis" },
    { y: "1914", d: "28. Juni", t: "Attentat von Sarajevo", x: "Franz Ferdinand wird ermordet. Die Julikrise beginnt.", era: "weltmacht", topic: "erster-weltkrieg", tag: "Ereignis" },
    { y: "1914", d: "August", t: "Beginn des Ersten Weltkriegs", x: "Deutschland erklärt Russland und Frankreich den Krieg; Großbritannien tritt ein.", era: "weltmacht", topic: "erster-weltkrieg", tag: "Krieg" },
    { y: "1916", d: "Februar–Dezember", t: "Verdun und Somme", x: "Materialschlachten mit Hunderttausenden Toten. Der Stellungskrieg wird zum Sinnbild.", era: "weltmacht", topic: "erster-weltkrieg", tag: "Krieg" },
    { y: "1917", d: "April", t: "Kriegseintritt der USA", x: "Die USA treten auf Seiten der Entente in den Krieg ein.", era: "weltmacht", topic: "erster-weltkrieg", tag: "Krieg" },
    { y: "1918", d: "11. November", t: "Waffenstillstand", x: "Der Erste Weltkrieg endet. In Deutschland hat die Novemberrevolution begonnen.", era: "weltmacht", topic: "erster-weltkrieg", tag: "Ereignis" },
    { y: "1919", d: "Januar", t: "Nationalversammlung in Weimar", x: "Deutschland wird Republik. Frauen erhalten das Wahlrecht.", era: "republik", topic: "weimarer-republik", tag: "Politik" },
    { y: "1919", d: "28. Juni", t: "Vertrag von Versailles", x: "Deutschland muss Gebiete abtreten, abrüsten und Reparationen zahlen.", era: "republik", topic: "weimarer-republik", tag: "Politik" },
    { y: "1923", d: "Januar", t: "Ruhrbesetzung und Hyperinflation", x: "Frankreich und Belgien besetzen das Ruhrgebiet. Das Geld wird wertlos.", era: "republik", topic: "weimarer-republik", tag: "Krise" },
    { y: "1924", d: "August", t: "Dawes-Plan", x: "Die Reparationen werden neu geregelt. Amerikanische Kredite stabilisieren die Wirtschaft.", era: "republik", topic: "weimarer-republik", tag: "Wirtschaft" },
    { y: "1929", d: "Oktober", t: "Börsenkrach in New York", x: "Die Weltwirtschaftskrise beginnt und erreicht Deutschland mit voller Wucht.", era: "republik", topic: "weimarer-republik", tag: "Krise" },
    { y: "1932", d: "Juli", t: "NSDAP wird stärkste Partei", x: "Bei den Reichstagswahlen erreicht die NSDAP 37,3 Prozent.", era: "republik", topic: "weimarer-republik", tag: "Politik" },
    { y: "1933", d: "30. Januar", t: "Hitler wird Reichskanzler", x: "Hindenburg ernennt Hitler. Die Demokratie wird innerhalb weniger Monate zerstört.", era: "republik", topic: "nationalsozialismus", tag: "Ereignis" },
    { y: "1933", d: "23. März", t: "Ermächtigungsgesetz", x: "Die Regierung kann ohne Parlament regieren. Die NS-Diktatur ist rechtlich abgesichert.", era: "republik", topic: "nationalsozialismus", tag: "Politik" },
    { y: "1935", d: "September", t: "Nürnberger Gesetze", x: "Juden werden entrechtet. Rassismus wird staatliches Recht.", era: "republik", topic: "nationalsozialismus", tag: "Verfolgung" },
    { y: "1938", d: "9. November", t: "Reichspogromnacht", x: "Synagogen brennen, Juden werden verhaftet und misshandelt.", era: "republik", topic: "nationalsozialismus", tag: "Gewalt" },
    { y: "1939", d: "1. September", t: "Überfall auf Polen", x: "Der Zweite Weltkrieg beginnt.", era: "republik", topic: "nationalsozialismus", tag: "Krieg" }
  ],

  /* =====================================================
     QUELLENLABOR
     ===================================================== */
  sources: [
    {
      id: "menschenrechte",
      type: "Textquelle",
      title: "Die Erklärung der Menschen- und Bürgerrechte",
      year: "1789",
      era: "revolution",
      intro: "Ein Gründungsdokument der modernen Demokratie – und ein Text, dessen Versprechen zunächst nur für einen Teil der Menschen galt.",
      text: "Artikel 1: Die Menschen werden frei und gleich an Rechten geboren und bleiben es. Die gesellschaftlichen Unterschiede können nur auf dem Gemeinwohl beruhen.\n\nArtikel 3: Der Ursprung aller Souveränität liegt wesentlich in der Nation. Keine Körperschaft und kein Einzelner kann eine Gewalt ausüben, die nicht ausdrücklich von ihr ausgeht.\n\nArtikel 6: Das Gesetz ist der Ausdruck des allgemeinen Willens. Alle Bürger haben das Recht, persönlich oder durch ihre Vertreter an seiner Bildung teilzunehmen.",
      cite: "Nationalversammlung, 26. August 1789 (übersetzt und gekürzt)",
      tasks: [
        { q: "Ordne die Quelle zeitlich und politisch ein.", a: "Die Quelle stammt aus der Anfangsphase der Französischen Revolution, 1789. Sie wurde von der Nationalversammlung beschlossen und formuliert die neuen Prinzipien von Freiheit, Gleichheit und Volkssouveränität gegen die absolute Monarchie.", h: "Achte auf Datum, Urheber und die politische Situation." },
        { q: "Nenne zwei zentrale Aussagen und erkläre sie in eigenen Worten.", a: "Artikel 1 sagt, dass alle Menschen von Geburt an gleiche Rechte haben. Artikel 3 sagt, dass alle staatliche Macht vom Volk ausgeht. Damit werden Adelsprivilegien und Gottesgnadentum infrage gestellt.", h: "Suche Schlüsselbegriffe wie „frei“, „gleich“ und „Souveränität“." },
        { q: "Beurteile: Wurden die Rechte 1789 für alle verwirklicht?", a: "Nein. Frauen, besitzlose Männer und Sklaven in den Kolonien waren ausgeschlossen. Die Erklärung war universal formuliert, die Praxis blieb selektiv. Das ist ein zentraler Widerspruch der Revolution.", h: "Denke an Frauen, Kolonien und das Wahlrecht." }
      ]
    },
    {
      id: "karlsbad",
      type: "Verordnung",
      title: "Die Karlsbader Beschlüsse",
      year: "1819",
      era: "nation",
      intro: "Die Fürsten reagieren auf die nationale und liberale Bewegung mit Zensur, Überwachung und Verboten.",
      text: "An den Universitäten soll ein besonderer Beauftragter des Landesherrn bestellt werden, der die Aufsicht über die Lehre und die Disziplin führt.\n\nSchriften, die in Zeitungen oder als Flugschriften erscheinen, sind einer Zensur zu unterwerfen. Burschenschaften und ähnliche Vereinigungen werden verboten.\n\nDie Regierungen werden aufgefordert, gegen revolutionäre Umtriebe mit aller Strenge vorzugehen.",
      cite: "Karlsbader Beschlüsse, 1819 (zusammengefasst)",
      tasks: [
        { q: "Welche Grundrechte werden durch die Beschlüsse eingeschränkt?", a: "Meinungsfreiheit, Pressefreiheit, Versammlungs- und Vereinigungsfreiheit sowie die Freiheit von Lehre und Forschung an den Universitäten.", h: "Nenne die Bereiche Universität, Presse und Vereine." },
        { q: "Warum reagierten die Fürsten so hart?", a: "Sie fürchteten, dass liberale und nationale Ideen die monarchische Ordnung stürzen könnten. Das Wartburgfest und die Ermordung Kotzebues galten als Belege für eine revolutionäre Gefahr.", h: "Denke an die Angst vor Revolution nach 1789." },
        { q: "Beurteile die Wirksamkeit der Maßnahmen.", a: "Die Maßnahmen unterdrückten die Öffentlichkeit, konnten die Bewegung aber nicht dauerhaft beseitigen. Sie verschärften sogar den Gegensatz zwischen Bürgern und Fürsten und bereiteten den Boden für 1848.", h: "Frage nach kurz- und langfristigen Folgen." }
      ]
    },
    {
      id: "offenburg",
      type: "Programm",
      title: "Forderungen des Volkes",
      year: "1847",
      era: "nation",
      intro: "Vor der Revolution formuliert die liberale Opposition in Offenburg ihre zentralen Ziele.",
      text: "Wir fordern: Volksbewaffnung mit freier Wahl der Offiziere; unbedingte Pressefreiheit; Schwurgerichte nach dem Vorbild Englands; sofortige Herstellung von Volksvertretungen mit entscheidender Stimme bei der Gesetzgebung und der Steuerbewilligung; die Vereinigung Deutschlands zu einem Staatenbund mit gemeinsamer Verfassung.",
      cite: "Offenburger Programm, 1847 (gekürzt und zusammengefasst)",
      tasks: [
        { q: "Ordne die Forderungen den Bereichen Freiheit, Recht und Nation zu.", a: "Freiheit: Pressefreiheit und Volksbewaffnung. Recht: Schwurgerichte und Volksvertretung bei Gesetzen und Steuern. Nation: Vereinigung Deutschlands mit gemeinsamer Verfassung.", h: "Drei Bereiche, drei Forderungsgruppen." },
        { q: "Gegen welche Zustände richtet sich das Programm?", a: "Es richtet sich gegen Zensur, Fürstenwillkür, fehlende Volksvertretung, Kleinstaaterei und die Vorherrschaft der Exekutive. Die Forderungen zielen auf einen liberalen Nationalstaat.", h: "Vergleiche mit der Restauration und dem Deutschen Bund." },
        { q: "Warum scheiterten diese Forderungen 1848/49?", a: "Die Fürsten behielten Militär und Verwaltung. Die Nationalversammlung hatte keine Macht, die nationale Bewegung war gespalten, und die Bevölkerung unterstützte die Revolution nicht geschlossen. 1849 wurden die Aufstände niedergeschlagen.", h: "Denke an Macht, Einheit und Unterstützung." }
      ]
    },
    {
      id: "industrie",
      type: "Statistik",
      title: "Wachstum und Arbeit in der Industriestadt",
      year: "1800–1900",
      era: "nation",
      intro: "Zahlen zeigen, wie rasant die Industrialisierung Stadt und Arbeitswelt veränderte.",
      text: "Berlin: 1800 etwa 172.000 Einwohner, 1850 etwa 419.000, 1900 etwa 1,9 Millionen.\n\nArbeitszeit in vielen Betrieben um 1875: 11 bis 12 Stunden pro Tag, häufig sechs Tage pro Woche. Kinder unter 14 Jahren arbeiteten in zahlreichen Branchen mit.\n\nZugleich entstanden erste Krankenkassen, Betriebswohnungen und Genossenschaften.",
      cite: "Zusammengestellt nach zeitgenössischen Statistiken und Berichten",
      tasks: [
        { q: "Beschreibe die Entwicklung Berlins in Zahlen.", a: "Die Einwohnerzahl wuchs von etwa 172.000 (1800) auf 419.000 (1850) und 1,9 Millionen (1900) – eine Verzehnfachung in hundert Jahren.", h: "Vergleiche die drei Zahlen." },
        { q: "Nenne zwei soziale Folgen der Industrialisierung.", a: "Wohnungsnot und überfüllte Mietskasernen; lange Arbeitszeiten und Kinderarbeit; fehlende soziale Absicherung; Gesundheitsprobleme.", h: "Denke an Wohnen, Arbeit und Gesundheit." },
        { q: "Welche Reaktionen auf die Not lassen sich erkennen?", a: "Selbsthilfe in Genossenschaften und Gewerkschaften, betriebliche Sozialeinrichtungen und staatliche Sozialversicherungen. Die Antworten waren unterschiedlich und oft unzureichend.", h: "Wer handelte: Arbeiter, Unternehmer oder Staat?" }
      ]
    },
    {
      id: "versailles",
      type: "Vertrag",
      title: "Der Vertrag von Versailles",
      year: "1919",
      era: "republik",
      intro: "Der Friedensvertrag beendet den Krieg – und belastet die junge Weimarer Republik schwer.",
      text: "Artikel 231: Die Alliierten und Assoziierten Regierungen erklären, und Deutschland erkennt an, dass Deutschland und seine Verbündeten als Urheber für alle Verluste und Schäden verantwortlich sind, die die Alliierten und Assoziierten Regierungen und ihre Staatsangehörigen infolge des Krieges erlitten haben.\n\nDeutschland verliert Gebiete im Westen und Osten, seine Kolonien und muss sein Heer auf 100.000 Mann reduzieren. Die Reparationen werden später auf 132 Milliarden Goldmark festgelegt.",
      cite: "Friedensvertrag von Versailles, 1919 (gekürzt)",
      tasks: [
        { q: "Was besagt Artikel 231?", a: "Deutschland wird die alleinige Verantwortung für den Krieg und die daraus entstandenen Schäden zugeschrieben. Das wurde als Kriegsschuldanerkenntnis verstanden.", h: "Achte auf das Wort „Urheber“." },
        { q: "Nenne drei Belastungen für Deutschland.", a: "Gebietsverluste, Abrüstung und Reparationen. Dazu kamen der Verlust der Kolonien und die psychologische Wirkung der Kriegsschuldthese.", h: "Gebiete, Militär, Geld." },
        { q: "Wie nutzten politische Gegner den Vertrag?", a: "Nationalisten und Rechtsextreme bezeichneten ihn als Diktat und nutzten ihn zur Delegitimierung der Weimarer Republik. Die Dolchstoßlegende verband sich mit der Kriegsschulddebatte.", h: "Denke an die Dolchstoßlegende." }
      ]
    },
    {
      id: "wahlen",
      type: "Statistik",
      title: "Wahlen und Arbeitslosigkeit 1928–1933",
      year: "1928–1933",
      era: "republik",
      intro: "Die Weltwirtschaftskrise und der Aufstieg der NSDAP – zwei Kurven, die sich gefährlich annähern.",
      text: "NSDAP-Stimmenanteile: 1928: 2,6 % · 1930: 18,3 % · Juli 1932: 37,3 % · November 1932: 33,1 % · März 1933: 43,9 %.\n\nArbeitslose: 1928 etwa 1,4 Millionen · 1930 etwa 3 Millionen · 1932 etwa 6 Millionen.",
      cite: "Zusammengestellt nach amtlichen Wahlergebnissen und Arbeitslosenstatistiken",
      tasks: [
        { q: "Beschreibe die Entwicklung der NSDAP-Stimmen.", a: "Die NSDAP wuchs von 2,6 Prozent (1928) auf 18,3 Prozent (1930) und 37,3 Prozent (Juli 1932). Nach einem leichten Rückgang im November 1932 erreichte sie unter dem Eindruck von Terror und Gleichschaltung 43,9 Prozent im März 1933.", h: "Nenne Zahlen und Trend." },
        { q: "Erkläre den Zusammenhang zwischen Krise und Radikalisierung.", a: "Massenarbeitslosigkeit und Existenzangst machten viele Menschen empfänglich für radikale Angebote. Die NSDAP versprach Arbeit, Ordnung und nationale Größe; zugleich schwächten die Regierungen das Parlament.", h: "Denke an Angst, Protest und Enttäuschung." },
        { q: "Welche anderen Faktoren erklären den Aufstieg der NSDAP?", a: "Propaganda und Gewalt, die Schwäche der demokratischen Parteien, die Rolle Hindenburgs und der Eliten, die Hitler unterschätzten, sowie die Enttäuschung über Versailles und die Republik.", h: "Die Krise allein reicht nicht als Erklärung." }
      ]
    }
  ],

  /* =====================================================
     KARTENWERKSTATT
     ===================================================== */
  map: {
    caption: "Schematische Karte – keine maßstabsgetreue Darstellung. Die Punkte markieren Schwerpunkte, nicht exakte Grenzen.",
    layers: [
      {
        id: "1815",
        label: "Europa 1815",
        sub: "Wiener Kongress",
        text: "Nach Napoleon ordnen die Großmächte Europa neu: Restauration, Gleichgewicht und der Deutsche Bund als lockerer Staatenbund.",
        spots: [
          { x: 23.9, y: 55.1, name: "Paris", title: "Frankreich", text: "Die Bourbonen kehren zurück. Frankreich wird auf die Grenzen von 1790 zurückgeführt, bleibt aber als Großmacht erhalten." },
          { x: 47.3, y: 56.6, name: "Wien", title: "Österreich", text: "Metternich führt den Kongress. Österreich übernimmt den Vorsitz im Deutschen Bund und wird zur Ordnungsmacht in Mitteleuropa." },
          { x: 42.3, y: 46.4, name: "Berlin", title: "Preußen", text: "Preußen gewinnt Rheinprovinzen und Teile Sachsens. Es ist die zweite deutsche Großmacht neben Österreich." },
          { x: 70.5, y: 28.7, name: "St. Petersburg", title: "Russland", text: "Russland gilt als „Gendarm Europas“ und tritt der Heiligen Allianz bei, die revolutionäre Bewegungen bekämpfen soll." },
          { x: 19.8, y: 48.8, name: "London", title: "Großbritannien", text: "Großbritannien sichert seine Seeherrschaft und verfolgt eine Politik des Gleichgewichts auf dem Kontinent." },
          { x: 27.3, y: 50.7, name: "Waterloo", title: "Ende Napoleons", text: "1815 wird Napoleon endgültig besiegt und nach St. Helena verbannt." }
        ]
      },
      {
        id: "1871",
        label: "Europa 1871",
        sub: "Reichsgründung",
        text: "Nach drei Einigungskriegen entsteht das Deutsche Kaiserreich. Österreich-Ungarn wird 1867 zur Doppelmonarchie, Italien ist seit 1861/70 geeint.",
        spots: [
          { x: 23.9, y: 55.1, name: "Paris", title: "Frankreich", text: "Nach der Niederlage 1870/71 wird die Dritte Republik gegründet. Elsass-Lothringen geht an das Deutsche Reich – ein dauernder Konfliktpunkt." },
          { x: 42.3, y: 46.4, name: "Berlin", title: "Deutsches Kaiserreich", text: "1871 wird das Kaiserreich ausgerufen. Bismarck prägt als Reichskanzler die Politik von Einigung, Kulturkampf und Sozialgesetzgebung." },
          { x: 47.3, y: 56.6, name: "Wien", title: "Österreich-Ungarn", text: "Die Doppelmonarchie ist ein Vielvölkerstaat. Nationale Spannungen, besonders auf dem Balkan, werden zur Belastung." },
          { x: 40.8, y: 71.7, name: "Rom", title: "Italien", text: "Italien ist seit 1861/70 geeint, bleibt aber innenpolitisch schwach und strebt nach kolonialer Geltung." },
          { x: 70.5, y: 28.7, name: "St. Petersburg", title: "Russland", text: "Russland reformiert Wirtschaft und Militär, verfolgt panslawistische Ziele auf dem Balkan und modernisiert sein Heer." },
          { x: 19.8, y: 48.8, name: "London", title: "Großbritannien", text: "Das britische Empire ist die führende Weltmacht. Die deutsche Flottenrüstung wird als Bedrohung empfunden." }
        ]
      },
      {
        id: "1914",
        label: "Europa 1914",
        sub: "Der Weg in den Krieg",
        text: "Zwei Bündnisblöcke stehen sich gegenüber. Der Balkan ist ein Krisenherd. Ein Attentat genügt, um die europäische Ordnung zu sprengen.",
        spots: [
          { x: 50.7, y: 67.0, name: "Sarajevo", title: "Attentat", text: "Am 28. Juni 1914 erschießt Gavrilo Princip den Thronfolger Franz Ferdinand. Österreich-Ungarn stellt Serbien ein Ultimatum." },
          { x: 42.3, y: 46.4, name: "Berlin", title: "Deutsches Reich", text: "Deutschland sichert Österreich-Ungarn den „Blankoscheck“ zu und mobilisiert. Der Schlieffen-Plan soll Frankreich schnell besiegen." },
          { x: 47.3, y: 56.6, name: "Wien", title: "Österreich-Ungarn", text: "Die Doppelmonarchie will Serbien bestrafen und den Nationalismus im eigenen Vielvölkerstaat eindämmen." },
          { x: 70.5, y: 28.7, name: "St. Petersburg", title: "Russland", text: "Russland mobilisiert zugunsten Serbiens. Die Mobilmachung wird von Deutschland als Kriegsakt gewertet." },
          { x: 23.9, y: 55.1, name: "Paris", title: "Frankreich", text: "Frankreich ist mit Russland verbündet und fordert die Rückgabe Elsass-Lothringens. Der Krieg wird zur Frage der nationalen Ehre." },
          { x: 19.8, y: 48.8, name: "London", title: "Großbritannien", text: "Großbritannien tritt in den Krieg ein, als Deutschland Belgien verletzt. Die Neutralität Belgiens war garantiert." },
          { x: 29.0, y: 54.4, name: "Verdun", title: "Materialschlacht", text: "1916 wird Verdun zum Symbol des industrialisierten Stellungskriegs – Hunderttausende Tote, kaum Geländegewinn." }
        ]
      }
    ]
  },

  /* =====================================================
     GLOSSAR
     ===================================================== */
  glossary: [
    { t: "Absolutismus", d: "Herrschaftsform, in der der Monarch unbeschränkt regiert und seine Macht von Gott ableitet.", era: "revolution" },
    { t: "Ancien Régime", d: "Die alte Ordnung Frankreichs vor 1789: Ständegesellschaft, Adelsprivilegien und absolute Monarchie.", era: "revolution" },
    { t: "Aufklärung", d: "Geistige Bewegung des 18. Jahrhunderts, die Vernunft, Menschenrechte und Kritik an überkommenen Autoritäten betonte.", era: "revolution" },
    { t: "Bastille", d: "Pariser Staatsgefängnis, das 1789 gestürmt wurde und zum Symbol der Revolution wurde.", era: "revolution" },
    { t: "Bürgertum", d: "Soziale Schicht aus Handwerkern, Kaufleuten, Beamten und Gebildeten, die nach politischer Mitsprache strebte.", era: "revolution" },
    { t: "Code Civil", d: "Französisches Zivilgesetzbuch von 1804 mit Rechtsgleichheit, Eigentumsschutz und Zivilehe.", era: "revolution" },
    { t: "Dritter Stand", d: "Der nicht privilegierte Stand Frankreichs: Bauern, Handwerker und Bürger – über 95 Prozent der Bevölkerung.", era: "revolution" },
    { t: "Direktorium", d: "Die bürgerliche Regierung Frankreichs 1795–1799, die Napoleon durch seinen Staatsstreich beendete.", era: "revolution" },
    { t: "Jakobiner", d: "Radikale Revolutionäre, die 1793/94 die Schreckensherrschaft trugen.", era: "revolution" },
    { t: "Konstitutionelle Monarchie", d: "Staatsform, in der ein Monarch durch eine Verfassung und ein Parlament gebunden ist.", era: "revolution" },
    { t: "Menschenrechte", d: "Rechte, die jedem Menschen unabhängig von Stand, Herkunft oder Geschlecht zustehen.", era: "revolution" },
    { t: "Nation", d: "Gemeinschaft von Menschen, die sich über gemeinsame Sprache, Kultur, Geschichte oder politische Zugehörigkeit definiert.", era: "revolution" },
    { t: "Nationalversammlung", d: "Parlament, das die Vertretung der Nation beansprucht. 1789 erklärte sich der Dritte Stand dazu.", era: "revolution" },
    { t: "Restauration", d: "Wiederherstellung der vorrevolutionären Ordnung nach 1815.", era: "nation" },
    { t: "Liberalismus", d: "Politische Strömung, die Freiheit, Rechtsstaat, Verfassung und wirtschaftliche Freiheit fordert.", era: "nation" },
    { t: "Nationalismus", d: "Denkweise, die die Nation zum zentralen Bezugspunkt politischer Identität macht.", era: "nation" },
    { t: "Metternich", d: "Österreichischer Staatskanzler und führender Architekt der Restauration nach 1815.", era: "nation" },
    { t: "Vormärz", d: "Zeit von 1815 bis 1848, in der liberale und nationale Opposition gegen die Restauration wuchs.", era: "nation" },
    { t: "Burschenschaft", d: "Studentische Vereinigung, die seit 1815 für Einheit und Freiheit eintrat.", era: "nation" },
    { t: "Deutscher Bund", d: "Staatenbund der deutschen Einzelstaaten 1815–1866 unter österreichischem Vorsitz.", era: "nation" },
    { t: "Zollverein", d: "Wirtschaftsunion deutscher Staaten ab 1834, die Binnenzölle abschaffte.", era: "nation" },
    { t: "Paulskirche", d: "Frankfurter Kirche, in der 1848/49 die deutsche Nationalversammlung tagte.", era: "nation" },
    { t: "Grundrechte", d: "Verfassungsrechtlich garantierte Rechte der Bürger gegenüber dem Staat.", era: "nation" },
    { t: "Großdeutsche Lösung", d: "Modell eines deutschen Nationalstaats mit Österreich.", era: "nation" },
    { t: "Kleindeutsche Lösung", d: "Modell eines deutschen Nationalstaats ohne Österreich unter preußischer Führung.", era: "nation" },
    { t: "Industrialisierung", d: "Übergang von handwerklicher zu maschineller Produktion in Fabriken.", era: "nation" },
    { t: "Proletariat", d: "Die besitzlose Lohnarbeiterschaft der Industriegesellschaft.", era: "nation" },
    { t: "Soziale Frage", d: "Die Frage nach Ursachen und Lösungen der massenhaften Not der Arbeiterschaft.", era: "nation" },
    { t: "Gewerkschaft", d: "Organisation von Arbeitnehmern zur Vertretung gemeinsamer Interessen.", era: "nation" },
    { t: "Sozialversicherung", d: "Staatliche Absicherung bei Krankheit, Unfall, Alter oder Arbeitslosigkeit.", era: "nation" },
    { t: "Imperialismus", d: "Expansive Weltmachtpolitik, die fremde Regionen politisch, wirtschaftlich und kulturell beherrscht.", era: "weltmacht" },
    { t: "Kolonialismus", d: "Herrschaft eines Staates über ein fremdes Gebiet und seine Bevölkerung.", era: "weltmacht" },
    { t: "Berliner Konferenz", d: "Konferenz 1884/85, auf der europäische Mächte die Aufteilung Afrikas regelten.", era: "weltmacht" },
    { t: "Flottenrüstung", d: "Der Wettlauf um immer größere Kriegsflotten, besonders zwischen Deutschland und Großbritannien.", era: "weltmacht" },
    { t: "Triple Entente", d: "Bündnis von Großbritannien, Frankreich und Russland ab 1907.", era: "weltmacht" },
    { t: "Balkan", d: "Südosteuropäische Region, die vor 1914 wegen nationaler Konflikte als Krisenherd galt.", era: "weltmacht" },
    { t: "Schlieffen-Plan", d: "Deutscher Kriegsplan für einen schnellen Sieg über Frankreich über Belgien.", era: "weltmacht" },
    { t: "Stellungskrieg", d: "Kriegsform, in der sich die Fronten festfahren und kaum bewegen.", era: "weltmacht" },
    { t: "Materialschlacht", d: "Schlacht, die durch massiven Einsatz von Artillerie und Material geprägt ist.", era: "weltmacht" },
    { t: "Totaler Krieg", d: "Krieg, in dem die gesamte Gesellschaft und Wirtschaft mobilisiert werden.", era: "weltmacht" },
    { t: "Novemberrevolution", d: "Revolution im November 1918, die den Kaiser stürzte und die Republik begründete.", era: "republik" },
    { t: "Dolchstoßlegende", d: "Falsche Behauptung, Demokraten hätten das unbesiegte Heer verraten.", era: "republik" },
    { t: "Versailler Vertrag", d: "Friedensvertrag von 1919 mit Gebietsverlusten, Abrüstung und Reparationen für Deutschland.", era: "republik" },
    { t: "Weimarer Verfassung", d: "Demokratische Verfassung von 1919 mit Reichstag, Reichspräsident und Grundrechten.", era: "republik" },
    { t: "Artikel 48", d: "Verfassungsartikel, der dem Reichspräsidenten Notverordnungen ermöglichte.", era: "republik" },
    { t: "Hyperinflation", d: "Extreme Geldentwertung 1923, bei der Ersparnisse wertlos wurden.", era: "republik" },
    { t: "Dawes-Plan", d: "Regelung der Reparationen von 1924, verbunden mit amerikanischen Krediten.", era: "republik" },
    { t: "Goldene Zwanziger", d: "Kulturelle und wirtschaftliche Aufschwungphase der Weimarer Republik 1924–1929.", era: "republik" },
    { t: "Weltwirtschaftskrise", d: "Globale Wirtschaftskrise ab 1929 mit Massenarbeitslosigkeit und Bankenzusammenbrüchen.", era: "republik" },
    { t: "Präsidialkabinett", d: "Regierung, die sich nicht auf das Parlament, sondern auf den Reichspräsidenten stützt.", era: "republik" },
    { t: "Nationalsozialismus", d: "Rassistische, antidemokratische und expansionistische Ideologie der NSDAP.", era: "republik" },
    { t: "Gleichschaltung", d: "Unterordnung aller gesellschaftlichen Bereiche unter die NSDAP.", era: "republik" },
    { t: "Ermächtigungsgesetz", d: "Gesetz von 1933, das der Regierung Gesetzgebung ohne Parlament erlaubte.", era: "republik" },
    { t: "Antisemitismus", d: "Feindschaft gegen Juden; im Nationalsozialismus rassistisch begründet.", era: "republik" },
    { t: "Nürnberger Gesetze", d: "Rassistische Gesetze von 1935, die Juden entrechteten.", era: "republik" },
    { t: "Reichspogromnacht", d: "Organisierte Ausschreitungen gegen Juden in der Nacht vom 9. auf den 10. November 1938.", era: "republik" },
    { t: "Appeasement", d: "Beschwichtigungspolitik gegenüber Hitler durch Zugeständnisse.", era: "republik" },
    { t: "Revisionismus", d: "Bestreben, den Versailler Vertrag und seine Folgen rückgängig zu machen.", era: "republik" }
  ],

  /* =====================================================
     TAGESFRAGEN / SPRÜCHE
     ===================================================== */
  quotes: [
    { t: "Geschichte ist nicht das Gedächtnis der Vergangenheit, sondern die Art, wie wir sie befragen.", s: "Arbeitsdefinition für den Kurs" },
    { t: "Wer nur Jahreszahlen lernt, weiß wann – aber nicht warum.", s: "GeschichteLab" },
    { t: "Jede Quelle erzählt aus einer Perspektive. Deine Aufgabe ist, die Perspektive zu erkennen.", s: "Quellenlabor" },
    { t: "Demokratie ist keine Selbstverständlichkeit. Sie muss verteidigt werden.", s: "Lehre aus Weimar" }
  ]
};
