// Nervensystem-Check "Wo steht dein Nervensystem?"
// Quelle: Doc https://claude.ai/artifact/9eQFtfAV2gvUPrDYLdwDSw (Fragen: Tab "Entwurf Nervensystem-Check", freigegeben 29.12.2026)
// Jede Antwort hat eine Stufe 1 bis 4 (wird nicht angezeigt). Auswertung: Mehrheit, bei Gleichstand die niedrigere Stufe.
window.RS_FC = {
  questions: [
    { q: 'Du denkst an dein großes Vorhaben (Business, Karriere, Halbmarathon, Weltreise). Was passiert in deinem Körper?', a: [
      [1, 'Eher nichts. Ich weiß gar nicht genau, welches Vorhaben das wäre.'],
      [2, 'Mein Magen zieht sich zusammen, und ich denke schnell an etwas anderes.'],
      [3, 'Ich spüre Vorfreude, aber auch Druck, ob ich es diesmal durchziehe.'],
      [4, 'Ich spüre Energie und gleichzeitig eine Anspannung, die selten ganz weggeht.']]},
    { q: 'Kurz bevor du etwas Mutiges abschickst (ein Angebot, einen Post, eine Bewerbung): Was passiert?', a: [
      [1, 'Ich komme gar nicht an diesen Punkt, weil ich nicht weiß, was ich abschicken will.'],
      [2, 'Mein Herz klopft, und ich lösche es wieder oder schiebe es auf morgen.'],
      [3, 'Ich schicke es ab, aber beim nächsten Mal fällt es mir wieder genauso schwer.'],
      [4, 'Ich schicke es ab und brauche danach lange, bis ich runterkomme.']]},
    { q: 'Abends im Bett: Was macht dein Kopf?', a: [
      [1, 'Er ist leer und müde. Was ich eigentlich will, spüre ich kaum.'],
      [2, 'Er spielt durch, was alles schiefgehen könnte, wenn ich anfange.'],
      [3, 'Er macht neue Pläne, obwohl ich die alten noch nicht zu Ende gebracht habe.'],
      [4, 'Er geht die To-do-Liste von morgen durch, auch wenn heute viel geklappt hat.']]},
    { q: 'Im Meeting fragt dich jemand nach deiner Meinung. Was passiert?', a: [
      [1, 'Was ich eigentlich gedacht habe, merke ich erst später.'],
      [2, 'Ich spüre einen Kloß im Hals und sage lieber etwas Sicheres.'],
      [3, 'Mal sage ich es, mal nicht, je nachdem, wie es mir gerade geht.'],
      [4, 'Ich sage es klar, bin danach aber angespannt, wie es angekommen ist.']]},
    { q: 'Du bekommst Kritik oder ein Nein. Was passiert in dir?', a: [
      [1, 'Ich ziehe mich zurück und weiß danach nicht mehr, was ich eigentlich wollte.'],
      [2, 'Ich fühle mich bestätigt, dass ich es lieber gar nicht erst versucht hätte.'],
      [3, 'Es wirft mich ein paar Tage raus, dann fange ich neu an.'],
      [4, 'Ich mache weiter, aber es arbeitet noch lange in mir.']]},
    { q: 'Du hast eine Stunde nur für dich. Was passiert?', a: [
      [1, 'Ich weiß nicht, was mir guttun würde, und lande am Handy.'],
      [2, 'Ich nehme mir mein Projekt vor und finde dann etwas anderes, das dringender ist.'],
      [3, 'Ich arbeite daran, wenn ich motiviert bin. Sonst nicht.'],
      [4, 'Ich nutze sie produktiv und merke erst spät, dass ich keine Pause gemacht habe.']]},
    { q: 'Ein Gefühl wird unangenehm (Angst, Scham, Unsicherheit). Was machst du meistens?', a: [
      [1, 'Ich merke es kaum und mache einfach weiter wie immer.'],
      [2, 'Ich lenke mich ab, mit Handy, Essen, Arbeit oder noch mehr Planen.'],
      [3, 'Ich bleibe eine Weile dabei, aber irgendwann breche ich ab.'],
      [4, 'Ich kann es meistens halten und trotzdem handeln. Es kostet nur viel Kraft.']]},
    { q: 'Du setzt dir ein neues Ziel. Was passiert in den ersten Wochen?', a: [
      [1, 'Ich setze mir selten Ziele, weil ich nicht weiß, welches das richtige ist.'],
      [2, 'Ich plane und recherchiere viel, der erste echte Schritt lässt auf sich warten.'],
      [3, 'Ich starte stark, nach zwei, drei Wochen wird es weniger.'],
      [4, 'Ich bleibe dran, aber die Freude über meine Fortschritte kommt selten bei mir an.']]},
    { q: 'Nach einem anstrengenden Tag: Wie kommst du runter?', a: [
      [1, 'Ich bin eher leer als aufgedreht.'],
      [2, 'Mein Kopf kreist um alles, was ich noch nicht angefangen habe.'],
      [3, 'Mal schnell, mal gar nicht, je nachdem, ob der Tag gut lief.'],
      [4, 'Mit festen Routinen geht es. Ohne sie bleibt der Druck.']]},
    { q: 'Welchen Satz denkst du am häufigsten?', a: [
      [1, '„Ich weiß nicht, was ich eigentlich will.“'],
      [2, '„Ich weiß, was ich will, aber jetzt noch nicht.“'],
      [3, '„Diesmal ziehe ich es wirklich durch.“'],
      [4, '„Ich schaffe das, aber es ist anstrengend.“']]}
  ],
  results: {
    1: {
      nerv: 'Dein Nervensystem läuft gerade eher auf Sparflamme. Wünsche sind da, aber leise.',
      typ: 'Klarheit finden',
      claim: 'Dein Spark kommt zurück, wenn du spürst, was du wirklich willst.',
      intro: 'Du ahnst, dass in deinem Leben mehr möglich wäre. Aber es ist noch kein klares Bild, eher ein diffuses Gefühl, dass etwas fehlt. Dich festzulegen fühlt sich schwer an, vielleicht sogar riskant. Und im Alltag, zwischen allem, was erledigt werden muss, kommst du kaum dazu, mal hinzuspüren.',
      anzeichen: 'Du tust dich schwer, ein konkretes Ziel zu benennen · Du beneidest andere, die „einfach wissen, was sie wollen“ · Fragen nach deinen Wünschen fühlen sich unangenehm konkret an · Du wechselst innerlich oft zwischen verschiedenen Wünschen, ohne bei einem zu bleiben · Wenn dich jemand fragt „Was willst du eigentlich?“, kommt oft erstmal ein Schulterzucken · Du sagst schnell „Ist doch eigentlich alles ganz okay so“, auch wenn sich innerlich etwas anderes meldet.',
      verhalten: 'Du bleibst absichtlich vage, um dich nicht festlegen zu müssen · Du wartest auf den „richtigen Moment“, um dir klarzuwerden · Du lenkst dich eher ab, statt in Ruhe hinzuspüren, was du eigentlich willst.',
      kennst: 'Jemand fragt dich beim Abendessen: „Und, was würdest du dir denn wünschen, wenn du’s dir aussuchen könntest?“ Und du merkst, wie du innerlich kurz blockierst, bevor du irgendeine halbwegs plausible Antwort gibst, die sich nicht wirklich nach dir anfühlt.',
      saetzeLabel: 'Häufige Ängste und Glaubenssätze',
      saetzeLead: '„Ich weiß nicht, was ich wirklich will.“',
      saetze: '„Was, wenn ich mich festlege und es ist das Falsche?“ · „Andere wissen genau, was sie wollen, ich nicht.“ · „Wenn ich mir was wünsche und es nicht bekomme, ist das schlimmer, als nie was gewollt zu haben.“',
      nicht: 'Das bedeutet nicht, dass mit dir was nicht stimmt oder dass du „orientierungslos“ bist. Unklarheit ist oft selbst ein Schutzmechanismus: Ein Wunsch, den man nicht ausspricht, kann auch nicht enttäuscht werden.',
      level: 'Klarheit ist kein Zufall, den manche Menschen einfach haben und andere nicht. Sie ist eine Fähigkeit, die du trainieren kannst, genau wie jede andere. Sie entsteht nicht durchs Nachdenken, sondern durchs Fühlen. Genau das trainierst du am Anfang im Emotions-Gym: Du schaust dir verschiedene Lebensbereiche an, findest Menschen und Vorbilder, die dir zeigen, was für dich möglich wäre, und holst dir aktiv zurück, was du dir wirklich wünschst. Das ist der Moment, an dem dein Spark zurückkommt und alles andere leichter wird.',
      schritt: 'Im Emotions-Gym findest du heraus, was du wirklich willst, über das Fühlen statt übers Grübeln. Probier es einen Monat kostenlos aus und hol dir deinen Spark zurück.'
    },
    2: {
      nerv: 'Dein Nervensystem schlägt kurz vor dem ersten Schritt Alarm. Grübeln fühlt sich sicherer an als Handeln.',
      typ: 'Den ersten Schritt gehen',
      claim: 'Dein Spark kommt zurück, wenn du dem Gefühl begegnest, das dich bisher zurückhält.',
      intro: 'Du weißt ziemlich genau, was du dir wünschst. Aber sobald’s konkret wird, hält dich etwas zurück, meistens ein Gefühl, das du noch nicht klar benennen kannst. Und weil immer etwas anderes wichtiger ist, rutscht dein Wunsch jeden Tag ein Stück weiter nach hinten.',
      anzeichen: 'Du hast eine klare Vorstellung, aber keinen einzigen Schritt in diese Richtung gemacht · Du findest immer neue gute Gründe, warum „jetzt nicht der richtige Moment ist“ · Du kennst den nächsten Schritt genau, aber er bleibt seit Wochen oder Monaten auf deiner To-do-Liste stehen · Andere fragen dich manchmal, warum du „es nicht einfach machst“, und du hast selbst keine gute Antwort darauf.',
      verhalten: 'Endloses Vorbereiten und Recherchieren statt Handeln · Aufschieben, bis „die Bedingungen stimmen“ · Endlose Gedankenschleifen, wiederkehrende Zweifel, hin- und hergerissen sein zwischen Ja und Nein · Du redest oft darüber, was du vorhast, aber der erste echte Schritt bleibt aus.',
      kennst: 'Der Entwurf ist fertig, die Nachricht ist geschrieben, das Ticket liegt schon im Warenkorb. Und dann findest du doch noch einen Grund, es heute nicht abzuschicken. „Morgen hab ich mehr Ruhe dafür.“',
      saetzeLabel: 'Häufige Ängste und Glaubenssätze',
      saetzeLead: '„Ich bin noch nicht bereit.“',
      saetze: '„Was, wenn ich’s versuche und scheitere? Was, wenn ich mich blamiere, verletzt werde oder es nachher schlimmer ist als vorher?“ · „Erst wenn XYZ, dann fang ich an.“ · „Ich brauche noch mehr Informationen, bevor ich loslegen kann.“',
      nicht: 'Wenn dein Kopf dir gerade tausend gute Gründe liefert, ist das meistens ein Zeichen, dass etwas in dir sich vor einem bestimmten Gefühl schützt. Es heißt nicht, dass du zu wenig Disziplin hast.',
      level: 'Dein Kopf liefert dir gerade tausend gute Gründe, warum jetzt nicht der richtige Moment ist. Dahinter steckt fast immer ein Gefühl, das du gerade lieber vermeidest, als es zu spüren. Und genau das ist die eine Fähigkeit, die den größten Unterschied macht: nicht mehr Motivation, nicht mehr Disziplin, sondern die Fähigkeit, diesem Gefühl bewusst zu begegnen, ohne von ihm überrollt zu werden. Sobald du das trainierst, verliert es seine Macht über dich. Und der Schritt, vor dem du gerade stehst, wird einfach nur noch ein Schritt: dein erster.',
      schritt: 'Im Emotions-Gym trainierst du, dem Gefühl zu begegnen, das dich bisher zurückhält, Schritt für Schritt und in deinem Tempo. Teste es einen Monat kostenlos und hol dir deinen Spark zurück.'
    },
    3: {
      nerv: 'Dein Nervensystem springt an und fällt wieder ab. Der Start klappt, das Dranbleiben kostet.',
      typ: 'Dranbleiben trainieren',
      claim: 'Dein Spark kommt zurück, wenn du auch dann weitermachst, wenn’s unbequem wird.',
      intro: 'Du kommst ins Handeln, das ist schon viel mehr, als die meisten schaffen. Aber sobald’s unbequem wird, fällst du zurück ins Alte. Der Anfang ist bei dir nie das Problem. Das Dranbleiben schon, vor allem, wenn der Alltag wieder alles von dir will.',
      anzeichen: 'Du startest oft neu, bringst aber selten was zu Ende · Deine Motivation ist stark am Anfang, verpufft aber nach ein paar Tagen oder Wochen · Du hast schon mehrere Anläufe zu demselben Ziel genommen · Rückschläge fühlen sich oft wie ein Grund an, ganz aufzuhören, statt nur anzupassen.',
      verhalten: 'Neu anfangen statt fertig machen · Nach einem Rückschlag ganz aufhören statt anpassen · Zwischendurch alles wieder infrage stellen: „Ist das überhaupt das Richtige für mich?“',
      kennst: 'Die erste Woche läuft super, du bist stolz auf dich. Dann kommt ein stressiger Tag, du lässt einmal aus, und irgendwie ist danach der ganze Rhythmus weg, und du fängst gefühlt wieder bei null an.',
      saetzeLabel: 'Häufige Ängste und Glaubenssätze',
      saetzeLead: '„Ich schaff das eh nicht dauerhaft.“',
      saetze: '„Ich bin einfach nicht diszipliniert genug.“ · „Vielleicht ist das gar nicht das Richtige für mich.“ · „Ich hab’s doch schon so oft probiert, warum sollte es diesmal anders sein?“',
      nicht: 'Das heißt nicht, dass dir Durchhaltevermögen grundsätzlich fehlt. Du hast ja bewiesen, dass du anfangen kannst. Das eigentliche Muster liegt woanders: Es geht nicht um mehr Disziplin, sondern darum, wer du in dem Moment bist, wenn’s unbequem wird.',
      level: 'Wenn’s unbequem wird, ist das meistens nicht der Moment, wo dir Disziplin fehlt. Es ist der Moment, wo ein Gefühl auftaucht, dem du lieber ausweichst, als es zu spüren. Genau da entscheidet sich, wer du wirst: Jedes Mal, wenn du diesem Gefühl begegnest, statt abzubrechen, baust du dir eine neue Identität auf, die Version von dir, für die Dranbleiben irgendwann selbstverständlich wird. Genau das trainierst du im Emotions-Gym: den Gefühlen zu begegnen, die dich bisher rausgeworfen haben, damit sich Dranbleiben mit der Zeit nicht mehr wie Kampf anfühlt, sondern wie du selbst.',
      schritt: 'Dranbleiben ist Training. Im Emotions-Gym trainierst du regelmäßig mit uns und mit Menschen, die mittrainieren, genau dann, wenn du sonst aussteigen würdest. Der erste Monat ist kostenlos. Hol dir deinen Spark zurück.'
    },
    4: {
      nerv: 'Dein Nervensystem ist oft hochgefahren und kommt schwer runter. Du handelst, aber mit Druck.',
      typ: 'Leichtigkeit trainieren',
      claim: 'Dein Spark kommt zurück, wenn du die guten Gefühle genauso trainierst wie das Dranbleiben.',
      intro: 'Du handelst und bleibst dran, das ist schon außergewöhnlich viel. Der nächste Schritt für dich ist nicht mehr Handeln, sondern mehr Leichtigkeit dabei: dass es sich zunehmend nach dir selbst anfühlt statt nach Anstrengung. Und dass du nicht nur funktionierst, sondern wieder spürst, wofür du das alles machst.',
      anzeichen: 'Du setzt regelmäßig um, was du dir vornimmst · Es kostet dich aber noch spürbar Energie, dranzubleiben, du „kämpfst“ noch ein bisschen · Von außen wirkt dein Leben schon ziemlich stimmig, aber innerlich fühlt es sich oft anstrengender an, als es aussieht · Du gönnst dir Erfolge selten wirklich, bevor du schon zum nächsten Ziel weiterziehst.',
      verhalten: 'Konsequentes Handeln, aber mit Anstrengung statt Fluss · Freude über Fortschritt wird schnell wieder vom nächsten To-do abgelöst · Du funktionierst gut, aber merkst manchmal, wie erschöpft dich dein eigenes Vorankommen macht.',
      kennst: 'Du erreichst etwas, auf das du lange hingearbeitet hast, und statt es wirklich zu feiern, bist du gedanklich schon beim nächsten Ziel, bevor der Moment überhaupt richtig angekommen ist.',
      saetzeLabel: 'Häufige Glaubenssätze',
      saetzeLead: '„Ich bin schon die Person, die dranbleibt, aber es kostet mich noch Kraft.“',
      saetze: '„Mein Vorankommen erschöpft mich.“ · „Wenn ich mal aufhöre, mich anzustrengen, fall ich zurück.“',
      nicht: '',
      level: 'Du hast schon bewiesen, dass du schwierige Gefühle halten und trotzdem handeln kannst. Das ist die seltenere Fähigkeit. Jetzt geht’s darum, genau diese Kraft auch auf die guten Gefühle zu richten: Freude, Stolz, Erfüllung genauso bewusst zu trainieren, wie du bisher das Schwierige gehalten hast. Je mehr du das übst, desto mehr trägt dich dein Fortschritt von selbst, bis er sich nicht mehr wie Anstrengung anfühlt, sondern wie du.',
      schritt: 'Im Emotions-Gym trainierst du gezielt die guten Gefühle: Freude, Stolz, Nähe. Jeden Tag ein paar Minuten, damit dein Spark bleibt. Probier es einen Monat kostenlos aus.'
    }
  }
};
// Auswertung: answers = Array der Stufen (1 bis 4) in Fragen-Reihenfolge
window.RS_FC.evaluate = function (answers) {
  var c = [0, 0, 0, 0, 0], sum = 0;
  answers.forEach(function (s) { c[s]++; sum += s; });
  var best = 1;
  for (var s = 2; s <= 4; s++) if (c[s] > c[best]) best = s; // bei Gleichstand bleibt die niedrigere Stufe
  return { stufe: best, wert: Math.round(sum / answers.length * 10) / 10 };
};
