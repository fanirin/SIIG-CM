const Conversion = () => {
  function convertirEnLettres(nombre) {
    const unites = ['', 'UN', 'DEUX', 'TROIS', 'QUATRE', 'CINQ', 'SIX', 'SEPT', 'HUIT', 'NEUF'];
    const dizaines = ['', 'DIX', 'VINGT', 'TRENTE', 'QUARANTE', 'CINQUANTE', 'SOIXANTE', 'SOIXANTE-DIX', 'QUATRE-VINGT', 'QUATRE-VINGT-DIX'];
    const exceptions = {
      11: 'ONZE', 12: 'DOUZE', 13: 'TREIZE', 14: 'QUATORZE', 15: 'QUINZE', 16: 'SEIZE',
      70: 'SOIXANTE-DIX', 71: 'SOIXANTE ET ONZE', 72: 'SOIXANTE-DOUZE', 73: 'SOIXANTE-TREIZE', 74: 'SOIXANTE-QUATORZE', 75: 'SOIXANTE-QUINZE', 76: 'SOIXANTE-SEIZE',
      80: 'QUATRE-VINGTS', 81: 'QUATRE-VINGT-UN', 82: 'QUATRE-VINGT-DEUX', 83: 'QUATRE-VINGT-TROIS', 84: 'QUATRE-VINGT-QUATRE', 85: 'QUATRE-VINGT-CINQ', 86: 'QUATRE-VINGT-SIX', 87: 'QUATRE-VINGT-SEPT', 88: 'QUATRE-VINGT-HUIT', 89: 'QUATRE-VINGT-NEUF',
      90: 'QUATRE-VINGT-DIX'
    };

    function convertirGroupeDeTroisChiffres(groupe) {
      const centaines = Math.floor(groupe / 100);
      const reste = groupe % 100;

      let resultat = '';

      if (centaines > 0) {
        resultat += (centaines > 1 ? unites[centaines] + ' ' : '') + 'CENT';
        if (reste > 0) {
          resultat += ' ';
        }
      }

      if (exceptions[reste]) {
        resultat += exceptions[reste];
      } else {
        const dizaine = Math.floor(reste / 10);
        const unite = reste % 10;

        if (dizaine > 1) {
          resultat += dizaines[dizaine];
          if (unite > 0) {
            resultat += '-' + unites[unite];
          }
        } else if (reste > 0) {
          resultat += unites[unite];
        }
      }

      return resultat;
    }

    if (nombre === 0) {
      return 'ZÉRO';
    }

    let resultatFinal = '';
    const milliards = Math.floor(nombre / 1000000000);
    const millions = Math.floor((nombre % 1000000000) / 1000000);
    const milliers = Math.floor((nombre % 1000000) / 1000);
    const unite = nombre % 1000;

    if (milliards > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(milliards) + ' ' + (milliards > 1 ? 'MILLIARDS' : 'MILLIARD') + ' ';
    }

    if (millions > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(millions) + ' ' + (millions > 1 ? 'MILLIONS' : 'MILLION') + ' ';
    }

    if (milliers > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(milliers) + ' ' + (milliers > 1 ? 'MILLES' : 'MILLE') + ' ';
    }

    if (unite > 0) {
      resultatFinal += convertirGroupeDeTroisChiffres(unite);
    }

    return resultatFinal.trim();
  }

  // Exemple d'utilisation
  const nombreEnLettres = convertirEnLettres(250500300);
  console.log(nombreEnLettres);

  return (
    <div>

    </div>
  )
}

export default Conversion;
