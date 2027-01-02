// Polarlogix Unternehmens-, Kassenbuch- & Beteiligungsübersicht

(() => {
  const LAST_UPDATED = '02.01.2027, 02:49 Uhr';
  const INACTIVE_AFTER_DAYS = 2; // Inaktiv, wenn seit >= 2 Tagen keine neue Einzahlung/Erhöhung erfolgt ist

  const EXPENSES = [
    { date: '2026-12-31', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-31', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '6 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -72.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '35 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -840.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '12 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -300.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '7 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -168.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '35 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -840.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '24 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -288.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '32 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -768.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '24 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -576.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '32 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -768.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '35 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -840.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '22 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -550.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '14 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -448.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '24 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -576.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '32 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -768.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '35 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -840.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm2', name: 'DC Henker', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '24 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -576.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '32 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -768.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '15 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -375.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '24 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -576.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '20 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -640.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -324.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Kies Baumaterial für Fertigteilwerk 1: 12,00 € je Einheit, der Basispreis', amount: -120.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '32 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -768.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '24 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -576.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm3', name: 'Trans Industries', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '32 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -768.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '24 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -576.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '20 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -640.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -675.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -250.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -250.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -250.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '17 t Schnittholz Baumaterial für Fertigteilwerk 1: 24,00 € je Einheit, der Basispreis', amount: -408.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -250.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -250.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Beton Baumaterial für Fertigteilwerk 1: 25,00 € je Einheit, der Basispreis', amount: -250.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '27 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -864.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -320.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -320.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: '10 t Zement Baumaterial für Fertigteilwerk 1: 32,00 € je Einheit, der Basispreis', amount: -320.00 },
    { date: '2026-12-30', memberId: 'm1', name: 'Wolfsblut Cargo', note: 'Gebäude für Fertigteilwerk 1. Das Baumaterial bezahlt die Kasse mit jeder Lieferung.', amount: -189000.00 }
  ];

  const MEMBERS = [
    {
      id: 'm1',
      name: 'Wolfsblut Cargo',
      role: 'Gründer',
      level: 19,
      joined: '2026-12-13',
      lastDeposit: '2027-01-02',
      taxRate: 10,
      capital: 172721.58,
      deposits: [
        { date: '2027-01-02', note: '10 % vom Gewinn am 01.01.2027', amount: 12980.74 },
        { date: '2027-01-01', note: '10 % vom Gewinn am 31.12.2026', amount: 19335.71 },
        { date: '2026-12-31', note: '10 % vom Gewinn am 30.12.2026', amount: 16375.17 },
        { date: '2026-12-30', note: '10 % vom Gewinn am 29.12.2026', amount: 16392.04 },
        { date: '2026-12-29', note: '10 % vom Gewinn am 28.12.2026', amount: 15856.42 },
        { date: '2026-12-28', note: '10 % vom Gewinn am 27.12.2026', amount: 9768.37 },
        { date: '2026-12-27', note: '10 % vom Gewinn am 26.12.2026', amount: 15610.41 },
        { date: '2026-12-26', note: '10 % vom Gewinn am 25.12.2026', amount: 14465.79 },
        { date: '2026-12-25', note: '10 % vom Gewinn am 24.12.2026', amount: 7908.32 },
        { date: '2026-12-24', note: '10 % vom Gewinn am 23.12.2026', amount: 7296.72 },
        { date: '2026-12-23', note: '10 % vom Gewinn am 22.12.2026', amount: 6432.19 },
        { date: '2026-12-22', note: '10 % vom Gewinn am 21.12.2026', amount: 3475.71 },
        { date: '2026-12-21', note: '10 % vom Gewinn am 20.12.2026', amount: 3538.02 },
        { date: '2026-12-20', note: '10 % vom Gewinn am 19.12.2026', amount: 7158.49 },
        { date: '2026-12-19', note: '10 % vom Gewinn am 18.12.2026', amount: 5241.52 },
        { date: '2026-12-18', note: '10 % vom Gewinn am 17.12.2026', amount: 6742.00 },
        { date: '2026-12-17', note: '10 % vom Gewinn am 16.12.2026', amount: 4143.96 }
      ]
    },
    {
      id: 'm2',
      name: 'DC Henker',
      role: 'Mitglied',
      level: 19,
      joined: '2026-12-19',
      lastDeposit: '2027-01-02',
      taxRate: 10,
      capital: 169293.16,
      deposits: [
        { date: '2027-01-02', note: '10 % vom Gewinn am 01.01.2027', amount: 29445.65 },
        { date: '2027-01-01', note: '10 % vom Gewinn am 31.12.2026', amount: 12110.96 },
        { date: '2026-12-31', note: '10 % vom Gewinn am 30.12.2026', amount: 15191.69 },
        { date: '2026-12-30', note: '10 % vom Gewinn am 29.12.2026', amount: 23862.46 },
        { date: '2026-12-29', note: '10 % vom Gewinn am 28.12.2026', amount: 20347.65 },
        { date: '2026-12-28', note: '10 % vom Gewinn am 27.12.2026', amount: 13664.32 },
        { date: '2026-12-27', note: '10 % vom Gewinn am 26.12.2026', amount: 7096.32 },
        { date: '2026-12-26', note: '10 % vom Gewinn am 25.12.2026', amount: 12328.50 },
        { date: '2026-12-25', note: '10 % vom Gewinn am 24.12.2026', amount: 11989.96 },
        { date: '2026-12-24', note: '10 % vom Gewinn am 23.12.2026', amount: 7349.29 },
        { date: '2026-12-23', note: '10 % vom Gewinn am 22.12.2026', amount: 6353.69 },
        { date: '2026-12-22', note: '10 % vom Gewinn am 21.12.2026', amount: 5070.26 },
        { date: '2026-12-21', note: '10 % vom Gewinn am 20.12.2026', amount: 4482.41 }
      ]
    },
    {
      id: 'm3',
      name: 'Trans Industries',
      role: 'Mitglied',
      level: 14,
      joined: '2026-12-19',
      lastDeposit: '2027-01-02',
      taxRate: 10,
      capital: 33895.04,
      deposits: [
        { date: '2027-01-02', note: '10 % vom Gewinn am 01.01.2027', amount: 3230.70 },
        { date: '2027-01-01', note: '10 % vom Gewinn am 31.12.2026', amount: 3890.04 },
        { date: '2026-12-31', note: '10 % vom Gewinn am 30.12.2026', amount: 2980.84 },
        { date: '2026-12-30', note: '10 % vom Gewinn am 29.12.2026', amount: 2635.25 },
        { date: '2026-12-29', note: '10 % vom Gewinn am 28.12.2026', amount: 4478.07 },
        { date: '2026-12-28', note: '10 % vom Gewinn am 27.12.2026', amount: 2201.40 },
        { date: '2026-12-27', note: '10 % vom Gewinn am 26.12.2026', amount: 2455.66 },
        { date: '2026-12-26', note: '10 % vom Gewinn am 25.12.2026', amount: 1402.17 },
        { date: '2026-12-25', note: '10 % vom Gewinn am 24.12.2026', amount: 1867.73 },
        { date: '2026-12-24', note: '10 % vom Gewinn am 23.12.2026', amount: 1929.78 },
        { date: '2026-12-23', note: '10 % vom Gewinn am 22.12.2026', amount: 1815.49 },
        { date: '2026-12-22', note: '10 % vom Gewinn am 21.12.2026', amount: 1754.23 },
        { date: '2026-12-21', note: '10 % vom Gewinn am 20.12.2026', amount: 3253.68 }
      ]
    },
    {
      id: 'm4',
      name: 'Dortmund eSports e. V.',
      role: 'Mitglied',
      level: 14,
      joined: '2026-12-25',
      lastDeposit: '2027-01-02',
      taxRate: 3,
      capital: 7125.79,
      deposits: [
        { date: '2027-01-02', note: '3 % vom Gewinn am 01.01.2027', amount: 778.38 },
        { date: '2027-01-01', note: '3 % vom Gewinn am 31.12.2026', amount: 1509.98 },
        { date: '2026-12-31', note: '3 % vom Gewinn am 30.12.2026', amount: 1280.94 },
        { date: '2026-12-30', note: '3 % vom Gewinn am 29.12.2026', amount: 851.75 },
        { date: '2026-12-29', note: '3 % vom Gewinn am 28.12.2026', amount: 540.56 },
        { date: '2026-12-28', note: '3 % vom Gewinn am 27.12.2026', amount: 1068.05 },
        { date: '2026-12-27', note: '3 % vom Gewinn am 26.12.2026', amount: 1096.13 }
      ]
    },
    {
      id: 'm5',
      name: 'HuRRiCaNe Solution',
      role: 'Mitglied',
      level: 9,
      joined: '2026-12-27',
      lastDeposit: '2027-01-02',
      taxRate: 10,
      capital: 1751.61,
      deposits: [
        { date: '2027-01-02', note: '10 % vom Gewinn am 01.01.2027', amount: 505.41 },
        { date: '2027-01-01', note: '5 % vom Gewinn am 31.12.2026', amount: 155.06 },
        { date: '2026-12-31', note: '5 % vom Gewinn am 30.12.2026', amount: 223.06 },
        { date: '2026-12-30', note: '5 % vom Gewinn am 29.12.2026', amount: 505.40 },
        { date: '2026-12-29', note: '5 % vom Gewinn am 28.12.2026', amount: 362.68 }
      ]
    },
    {
      id: 'm6',
      name: 'Lennox transport GMBH',
      role: 'Mitglied',
      level: 11,
      joined: '2026-12-19',
      lastDeposit: '2026-12-27',
      taxRate: 3,
      capital: 343.94,
      deposits: [
        { date: '2026-12-27', note: '3 % vom Gewinn am 26.12.2026', amount: 31.73 },
        { date: '2026-12-22', note: '3 % vom Gewinn am 21.12.2026', amount: 200.19 },
        { date: '2026-12-21', note: '3 % vom Gewinn am 20.12.2026', amount: 112.02 }
      ]
    },
    {
      id: 'm7',
      name: 'Chaos Transporte',
      role: 'Mitglied',
      level: 12,
      joined: '2026-12-26',
      lastDeposit: '2027-01-02',
      taxRate: 1,
      capital: 1108.25,
      deposits: [
        { date: '2027-01-02', note: '1 % vom Gewinn am 01.01.2027', amount: 353.99 },
        { date: '2027-01-01', note: '1 % vom Gewinn am 31.12.2026', amount: 255.04 },
        { date: '2026-12-31', note: '1 % vom Gewinn am 30.12.2026', amount: 120.06 },
        { date: '2026-12-30', note: '1 % vom Gewinn am 29.12.2026', amount: 87.02 },
        { date: '2026-12-29', note: '1 % vom Gewinn am 28.12.2026', amount: 125.05 },
        { date: '2026-12-28', note: '1 % vom Gewinn am 27.12.2026', amount: 167.09 }
      ]
    },
    {
      id: 'm8',
      name: 'MagicLogistik',
      role: 'Mitglied',
      level: 8,
      joined: '2026-12-22',
      lastDeposit: '2027-01-02',
      taxRate: 2,
      capital: 358.73,
      deposits: [
        { date: '2027-01-02', note: '2 % vom Gewinn am 01.01.2027', amount: 47.34 },
        { date: '2026-12-31', note: '2 % vom Gewinn am 30.12.2026', amount: 61.44 },
        { date: '2026-12-30', note: '2 % vom Gewinn am 29.12.2026', amount: 34.30 },
        { date: '2026-12-29', note: '2 % vom Gewinn am 28.12.2026', amount: 18.69 },
        { date: '2026-12-28', note: '2 % vom Gewinn am 27.12.2026', amount: 10.18 },
        { date: '2026-12-26', note: '2 % vom Gewinn am 25.12.2026', amount: 116.40 },
        { date: '2026-12-25', note: '2 % vom Gewinn am 24.12.2026', amount: 12.65 },
        { date: '2026-12-24', note: '2 % vom Gewinn am 23.12.2026', amount: 57.73 }
      ]
    },
    {
      id: 'm9',
      name: 'Wittig Export',
      role: 'Mitglied',
      level: 12,
      joined: '2026-12-31',
      lastDeposit: '2027-01-02',
      taxRate: 3,
      capital: 2333.87,
      deposits: [
        { date: '2027-01-02', note: '3 % vom Gewinn am 01.01.2027', amount: 2333.87 }
      ]
    }
  ];

  let statusFilter = 'all';
  let searchQuery = '';
  let sortKey = 'capital';
  let sortDir = 'desc';
  let kbFilterMemberId = 'all';
  let kbFilterDate = 'all';
  let kbFilterType = 'all';
  let kbShowAll = false;
  let kbSortKey = 'date';
  let kbSortDir = 'desc';

  const tbody = document.getElementById('plx-table-body');
  const kbBody = document.getElementById('plx-kb-body');
  const kbWrap = document.getElementById('plx-kb-wrap');
  const kbFilterSelect = document.getElementById('kb-member-filter');
  const kbDateSelect = document.getElementById('kb-date-filter');
  const kbTypeSelect = document.getElementById('kb-type-filter');
  const kbFooter = document.getElementById('plx-kb-footer');
  const kbShowing = document.getElementById('plx-kb-showing');
  const kbShowAllBtn = document.getElementById('btn-kb-show-all');
  const kbSortHeaders = document.querySelectorAll('#plx-kb-table th.sortable');
  const searchInput = document.getElementById('plx-search');
  const filterBtns = document.querySelectorAll('[data-status-filter]');
  const sortHeaders = document.querySelectorAll('.plx-table th[data-sort]');
  const memberKbBackdrop = document.getElementById('plx-member-kb-backdrop');

  function notify(msg) {
    if (typeof window.showToast === 'function') {
      window.showToast(msg);
      return;
    }
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(notify._t);
    notify._t = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPercent(val) {
    return Number(val).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' %';
  }

  function formatCurrency(val) {
    return Number(val).toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  }

  function formatDate(iso) {
    if (!iso) return '–';
    const [y, m, d] = iso.split('-');
    return y && m && d ? `${d}.${m}.${y}` : iso;
  }

  function daysSince(iso) {
    if (!iso) return 999;
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return 999;
    const then = new Date(y, m - 1, d);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.floor((today - then) / 86400000);
  }

  function computeStatus(member) {
    if (Number(member.capital || 0) <= 0) {
      return daysSince(member.joined) < INACTIVE_AFTER_DAYS ? 'Aktiv' : 'Inaktiv';
    }
    const diff = daysSince(member.lastDeposit || member.joined);
    return diff >= INACTIVE_AFTER_DAYS ? 'Inaktiv' : 'Aktiv';
  }

  function getWithShares() {
    const totalCapital = MEMBERS.reduce((sum, m) => sum + Number(m.capital || 0), 0);
    return MEMBERS.map((m) => ({
      ...m,
      status: computeStatus(m),
      share: totalCapital > 0 ? (Number(m.capital || 0) / totalCapital) * 100 : 0
    }));
  }

  function updateStats() {
    const list = getWithShares();
    const activeCount = list.filter((m) => m.status === 'Aktiv').length;
    const inactiveCount = list.length - activeCount;
    const totalShare = list.reduce((sum, m) => sum + Number(m.share || 0), 0);
    const totalCapital = list.reduce((sum, m) => sum + Number(m.capital || 0), 0);
    const totalExpenses = EXPENSES.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const balance = totalCapital + totalExpenses;
    const topMember = list.reduce((best, m) => (!best || Number(m.share) > Number(best.share) ? m : best), null);

    document.getElementById('stat-members').textContent = String(list.length);
    document.getElementById('stat-members-sub').textContent = `${activeCount} Aktiv • ${inactiveCount} Inaktiv`;
    document.getElementById('stat-share').textContent = formatPercent(totalShare);
    document.getElementById('stat-capital').textContent = formatCurrency(balance);
    const capSub = document.getElementById('stat-capital-sub');
    if (capSub) {
      capSub.textContent = `Einlagen: ${formatCurrency(totalCapital)} • Ausgaben: ${formatCurrency(totalExpenses)}`;
    }

    const shareSub = document.getElementById('stat-share-sub');
    shareSub.classList.remove('is-ok', 'is-warn', 'is-err');
    const rounded = Math.round(totalShare * 100) / 100;
    if (rounded === 100) {
      shareSub.textContent = 'Automatisch aus Einlagen (100 %)';
      shareSub.classList.add('is-ok');
    } else {
      shareSub.textContent = 'Noch keine Einlagen vorhanden';
      shareSub.classList.add('is-warn');
    }

    if (topMember) {
      document.getElementById('stat-top-share').textContent = formatPercent(topMember.share);
      document.getElementById('stat-top-name').textContent = `${topMember.name} (${topMember.role})`;
    } else {
      document.getElementById('stat-top-share').textContent = '–';
      document.getElementById('stat-top-name').textContent = 'Keine Einträge';
    }
  }

  function getFilteredAndSorted() {
    const q = searchQuery.trim().toLowerCase();
    const list = getWithShares().filter((m) => {
      if (statusFilter !== 'all' && m.status !== statusFilter) return false;
      if (!q) return true;
      return m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q);
    });

    list.sort((a, b) => {
      let va = a[sortKey];
      let vb = b[sortKey];
      if (sortKey === 'share' || sortKey === 'capital' || sortKey === 'level' || sortKey === 'taxRate') {
        va = Number(va || 0);
        vb = Number(vb || 0);
        return sortDir === 'asc' ? va - vb : vb - va;
      }
      va = String(va || '').toLowerCase();
      vb = String(vb || '').toLowerCase();
      if (va < vb) return sortDir === 'asc' ? -1 : 1;
      if (va > vb) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return list;
  }

  function updateSortIndicators() {
    sortHeaders.forEach((th) => {
      const ind = th.querySelector('.plx-sort-ind');
      if (!ind) return;
      ind.textContent = th.dataset.sort === sortKey ? (sortDir === 'asc' ? '▲' : '▼') : '';
    });
  }

  function renderDailyChart() {
    const container = document.getElementById('plx-daily-chart');
    if (!container) return;

    const byDate = {};
    MEMBERS.forEach((m) => {
      (m.deposits || []).forEach((d) => {
        if (!byDate[d.date]) byDate[d.date] = { inSum: 0, outSum: 0 };
        byDate[d.date].inSum += Number(d.amount || 0);
      });
    });
    EXPENSES.forEach((ex) => {
      if (!byDate[ex.date]) byDate[ex.date] = { inSum: 0, outSum: 0 };
      byDate[ex.date].outSum += Math.abs(Number(ex.amount || 0));
    });

    const days = Object.keys(byDate).sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));
    const maxVal = Math.max(1, ...days.map((d) => Math.max(byDate[d].inSum, byDate[d].outSum)));

    container.innerHTML = days.map((d) => {
      const { inSum, outSum } = byDate[d];
      const inW = inSum > 0 ? Math.max(2, (inSum / maxVal) * 100) : 0;
      const outW = outSum > 0 ? Math.max(2, (outSum / maxVal) * 100) : 0;
      return `
        <div class="plx-chart-row" title="${formatDate(d)}: +${formatCurrency(inSum)} / -${formatCurrency(outSum)}">
          <span class="plx-chart-date">${formatDate(d)}</span>
          <div class="plx-chart-bars">
            <div class="plx-bar-track"><div class="plx-bar-in" style="width: ${inW}%"></div></div>
            ${outSum > 0 ? `<div class="plx-bar-track"><div class="plx-bar-out" style="width: ${outW}%"></div></div>` : ''}
          </div>
          <div class="plx-chart-vals">
            <div style="color: #34d399;">+${formatCurrency(inSum)}</div>
            ${outSum > 0 ? `<div style="color: #f87171;">-${formatCurrency(outSum)}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderProjectStats() {
    const matEl = document.getElementById('plx-proj-materials');
    const firmsEl = document.getElementById('plx-proj-firms');
    const subEl = document.getElementById('plx-proj-sub');
    if (!matEl || !firmsEl) return;

    const mats = { Beton: { tons: 0, sum: 0 }, Zement: { tons: 0, sum: 0 }, Kies: { tons: 0, sum: 0 }, Schnittholz: { tons: 0, sum: 0 } };
    const firms = {};
    let buildingSum = 0;
    let totalAll = 0;
    let deliveryCount = 0;

    EXPENSES.forEach((ex) => {
      const absAmt = Math.abs(Number(ex.amount || 0));
      totalAll += absAmt;
      const note = ex.note || '';
      if (note.startsWith('Gebäude für Fertigteilwerk 1')) {
        buildingSum += absAmt;
        return;
      }
      deliveryCount += 1;
      const m = note.match(/^(\d+)\s*t\s+(Beton|Zement|Kies|Schnittholz)/i);
      if (m) {
        const tons = Number(m[1]);
        const key = m[2][0].toUpperCase() + m[2].slice(1).toLowerCase();
        if (mats[key]) {
          mats[key].tons += tons;
          mats[key].sum += absAmt;
        }
      }
      if (!firms[ex.name]) firms[ex.name] = { count: 0, sum: 0 };
      firms[ex.name].count += 1;
      firms[ex.name].sum += absAmt;
    });

    if (subEl) {
      subEl.textContent = `Gesamtkosten: ${formatCurrency(totalAll)} (${formatCurrency(buildingSum)} Gebäude • ${deliveryCount} Lieferungen)`;
    }

    matEl.innerHTML = Object.entries(mats).map(([name, data]) => `
      <div class="plx-proj-box">
        <div class="plx-proj-box-label">${escapeHtml(name)} (${data.tons} t)</div>
        <div class="plx-proj-box-val">${formatCurrency(data.sum)}</div>
      </div>
    `).join('');

    firmsEl.innerHTML = Object.entries(firms)
      .sort((a, b) => b[1].sum - a[1].sum)
      .map(([name, data]) => `
        <div class="plx-proj-item">
          <span><strong>${escapeHtml(name)}</strong> <span style="color: var(--text-muted);">(${data.count} Lieferungen)</span></span>
          <span style="font-variant-numeric: tabular-nums;">${formatCurrency(data.sum)}</span>
        </div>
      `).join('');
  }

  function renderKassenbuch() {
    const isFiltered = kbFilterDate !== 'all' || kbFilterMemberId !== 'all' || kbFilterType !== 'all';
    if (kbWrap) {
      kbWrap.classList.toggle('is-expanded', isFiltered || kbShowAll);
    }

    const prevMember = kbFilterSelect.value || 'all';
    kbFilterSelect.innerHTML = '<option value="all">Alle Firmen anzeigen</option>' +
      MEMBERS.map((m) => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)}</option>`).join('');
    if ([...kbFilterSelect.options].some((o) => o.value === prevMember)) {
      kbFilterSelect.value = prevMember;
    } else {
      kbFilterMemberId = 'all';
    }

    const allDates = Array.from(new Set([
      ...MEMBERS.flatMap((m) => (m.deposits || []).map((d) => d.date)),
      ...EXPENSES.map((e) => e.date)
    ])).sort((a, b) => (a < b ? 1 : a > b ? -1 : 0));

    const prevDate = kbDateSelect.value || 'all';
    kbDateSelect.innerHTML = '<option value="all">Alle Tage anzeigen</option>' +
      allDates.map((d) => `<option value="${escapeHtml(d)}">${formatDate(d)}</option>`).join('');
    if ([...kbDateSelect.options].some((o) => o.value === prevDate)) {
      kbDateSelect.value = prevDate;
    } else {
      kbFilterDate = 'all';
    }

    kbSortHeaders.forEach((th) => {
      const ind = th.querySelector('.plx-sort-ind');
      if (!ind) return;
      ind.textContent = th.dataset.kbSort === kbSortKey ? (kbSortDir === 'asc' ? '▲' : '▼') : '';
    });

    const entries = [];
    if (kbFilterType !== 'out') {
      MEMBERS.forEach((m) => {
        if (kbFilterMemberId !== 'all' && m.id !== kbFilterMemberId) return;
        (m.deposits || []).forEach((d) => {
          if (kbFilterDate !== 'all' && d.date !== kbFilterDate) return;
          entries.push({ memberId: m.id, name: m.name, date: d.date, note: d.note, amount: Number(d.amount || 0) });
        });
      });
    }
    if (kbFilterType !== 'in') {
      EXPENSES.forEach((ex) => {
        if (kbFilterMemberId !== 'all' && ex.memberId !== kbFilterMemberId) return;
        if (kbFilterDate !== 'all' && ex.date !== kbFilterDate) return;
        entries.push({ memberId: ex.memberId, name: ex.name, date: ex.date, note: ex.note, amount: Number(ex.amount || 0) });
      });
    }

    entries.sort((a, b) => {
      if (kbSortKey === 'amount') {
        return kbSortDir === 'asc' ? a.amount - b.amount : b.amount - a.amount;
      }
      if (kbSortKey === 'name') {
        const na = a.name.toLowerCase();
        const nb = b.name.toLowerCase();
        if (na < nb) return kbSortDir === 'asc' ? -1 : 1;
        if (na > nb) return kbSortDir === 'asc' ? 1 : -1;
        return b.amount - a.amount;
      }
      if (a.date < b.date) return kbSortDir === 'asc' ? -1 : 1;
      if (a.date > b.date) return kbSortDir === 'asc' ? 1 : -1;
      return b.amount - a.amount;
    });

    const total = entries.reduce((sum, e) => sum + e.amount, 0);
    document.getElementById('kb-count').textContent = String(entries.length);
    document.getElementById('kb-total').textContent = formatCurrency(total);

    if (entries.length === 0) {
      kbBody.innerHTML = '<tr><td colspan="4" class="plx-empty">Keine Kassenbuch-Buchungen vorhanden.</td></tr>';
      if (kbFooter) kbFooter.hidden = true;
      return;
    }

    const limit = (!isFiltered && !kbShowAll) ? 30 : entries.length;
    const visible = entries.slice(0, limit);

    if (kbFooter && kbShowing && kbShowAllBtn) {
      if (!isFiltered && entries.length > 30) {
        kbFooter.hidden = false;
        kbShowing.textContent = `Zeige ${visible.length} von ${entries.length} Buchungen`;
        kbShowAllBtn.textContent = kbShowAll ? 'Nur letzte 30 anzeigen' : `Alle ${entries.length} Buchungen anzeigen`;
      } else {
        kbFooter.hidden = true;
      }
    }

    kbBody.innerHTML = visible.map((e) => {
      const cls = e.amount < 0 ? 'plx-amount-neg' : 'plx-amount-pos';
      const prefix = e.amount >= 0 ? '+' : '';
      return `
        <tr>
          <td>${formatDate(e.date)}</td>
          <td class="plx-member-name">${escapeHtml(e.name)}</td>
          <td style="color: var(--text-muted);">${escapeHtml(e.note || 'Kassenbuch-Einzahlung')}</td>
          <td class="${cls}" style="text-align: right;">${prefix}${formatCurrency(e.amount)}</td>
        </tr>
      `;
    }).join('');
  }

  function renderTable() {
    updateStats();
    updateSortIndicators();
    renderDailyChart();
    renderProjectStats();
    renderKassenbuch();

    const rows = getFilteredAndSorted();
    if (rows.length === 0) {
      tbody.innerHTML = '<tr><td colspan="8" class="plx-empty">Keine passenden Mitglieder gefunden.</td></tr>';
      document.getElementById('foot-share').textContent = '0 %';
      document.getElementById('foot-capital').textContent = '0 €';
      return;
    }

    let viewShare = 0;
    let viewCapital = 0;

    tbody.innerHTML = rows.map((m) => {
      const share = Number(m.share || 0);
      const capital = Number(m.capital || 0);
      viewShare += share;
      viewCapital += capital;
      const barWidth = Math.max(0, Math.min(100, share));
      const statusCls = m.status === 'Aktiv' ? 'plx-status-active' : 'plx-status-inactive';
      const statusTitle = m.lastDeposit
        ? `Letzte Einzahlung: ${formatDate(m.lastDeposit)}`
        : 'Noch keine Einzahlung';

      return `
        <tr class="plx-row-clickable" data-open-kb="${escapeHtml(m.id)}" title="Klicken für Kassenbuch von ${escapeHtml(m.name)}">
          <td class="plx-member-name"><span class="plx-member-link">${escapeHtml(m.name)}</span></td>
          <td>${escapeHtml(m.role)}</td>
          <td>${Number(m.level || 1)}</td>
          <td>${formatDate(m.joined)}</td>
          <td><code>${Number(m.taxRate || 0)} %</code></td>
          <td><span class="plx-status-badge ${statusCls}" title="${escapeHtml(statusTitle)}">${escapeHtml(m.status)}</span></td>
          <td class="plx-share-cell">
            <div class="plx-share-row">
              <span>${formatPercent(share)}</span>
              <div class="plx-share-bar"><div class="plx-share-fill" style="width: ${barWidth}%"></div></div>
            </div>
          </td>
          <td>${formatCurrency(capital)}</td>
        </tr>
      `;
    }).join('');

    document.getElementById('foot-share').textContent = formatPercent(viewShare);
    document.getElementById('foot-capital').textContent = formatCurrency(viewCapital);
  }

  function openMemberKassenbuch(memberId) {
    const member = getWithShares().find((m) => m.id === memberId);
    if (!member) return;

    document.getElementById('plx-member-kb-title').textContent = `Kassenbuch: ${member.name}`;
    document.getElementById('plx-member-kb-sub').textContent =
      `${member.role} • Stufe ${member.level} • Abgabe ${member.taxRate} % • Beteiligung ${formatPercent(member.share)} • Status: ${member.status}`;

    const list = [...(member.deposits || [])].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
    const bodyEl = document.getElementById('plx-member-kb-body');

    if (list.length === 0) {
      bodyEl.innerHTML = '<tr><td colspan="3" class="plx-empty">Noch keine Einzahlungen eingetragen.</td></tr>';
    } else {
      bodyEl.innerHTML = list.map((d) => `
        <tr>
          <td>${formatDate(d.date)}</td>
          <td style="color: var(--text-muted);">${escapeHtml(d.note || 'Kassenbuch-Einzahlung')}</td>
          <td class="plx-amount-pos" style="text-align: right;">+${formatCurrency(d.amount)}</td>
        </tr>
      `).join('');
    }

    document.getElementById('plx-member-kb-total').textContent = formatCurrency(member.capital);
    memberKbBackdrop.classList.add('open');
  }

  function closeMemberKassenbuch() {
    memberKbBackdrop.classList.remove('open');
  }

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderTable();
  });

  kbFilterSelect.addEventListener('change', (e) => {
    kbFilterMemberId = e.target.value;
    renderKassenbuch();
  });

  kbDateSelect.addEventListener('change', (e) => {
    kbFilterDate = e.target.value;
    renderKassenbuch();
  });

  if (kbTypeSelect) {
    kbTypeSelect.addEventListener('change', (e) => {
      kbFilterType = e.target.value;
      renderKassenbuch();
    });
  }

  if (kbShowAllBtn) {
    kbShowAllBtn.addEventListener('click', () => {
      kbShowAll = !kbShowAll;
      renderKassenbuch();
    });
  }

  kbSortHeaders.forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.kbSort;
      if (kbSortKey === key) {
        kbSortDir = kbSortDir === 'asc' ? 'desc' : 'asc';
      } else {
        kbSortKey = key;
        kbSortDir = key === 'name' ? 'asc' : 'desc';
      }
      renderKassenbuch();
    });
  });

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      statusFilter = btn.dataset.statusFilter;
      renderTable();
    });
  });

  sortHeaders.forEach((th) => {
    th.addEventListener('click', () => {
      const key = th.dataset.sort;
      if (sortKey === key) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortKey = key;
        sortDir = key === 'share' || key === 'capital' || key === 'level' || key === 'taxRate' ? 'desc' : 'asc';
      }
      renderTable();
    });
  });

  tbody.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-open-kb]');
    if (row) {
      openMemberKassenbuch(row.dataset.openKb);
    }
  });

  document.getElementById('btn-close-member-kb').addEventListener('click', closeMemberKassenbuch);
  memberKbBackdrop.addEventListener('click', (e) => {
    if (e.target === memberKbBackdrop) closeMemberKassenbuch();
  });

  document.getElementById('btn-export-json').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(getWithShares(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'polarlogix-mitglieder.json';
    a.click();
    URL.revokeObjectURL(url);
    notify('JSON exportiert');
  });

  const lastUpdatedEl = document.getElementById('plx-last-updated');
  if (lastUpdatedEl) lastUpdatedEl.textContent = LAST_UPDATED;

  renderTable();
})();
