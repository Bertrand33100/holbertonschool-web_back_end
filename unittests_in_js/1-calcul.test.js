const assert = require('assert');
const calculateNumber = require('./1-calcul');

describe('calculateNumber', function () {
  describe('SUM', function () {
    const testCases = [
      { description: 'additionne deux entiers', a: 1, b: 3, expected: 4 },
      { description: 'arrondit le deuxième argument', a: 1, b: 3.7, expected: 5 },
      { description: 'arrondit deux arguments décimaux', a: 1.2, b: 3.7, expected: 5 },
      { description: 'arrondit les valeurs positives à mi-chemin', a: 1.5, b: 3.7, expected: 6 },
      { description: 'arrondit les valeurs juste sous le seuil', a: 0.49, b: 0.49, expected: 0 },
      { description: 'arrondit les valeurs négatives', a: -1.5, b: -1.5, expected: -2 },
      { description: 'additionne des valeurs arrondies de signes opposés', a: -1.5, b: 1.5, expected: 1 },
    ];

    testCases.forEach(({ description, a, b, expected }) => {
      it(description, function () {
        assert.strictEqual(calculateNumber('SUM', a, b), expected);
      });
    });
  });

  describe('SUBTRACT', function () {
    const testCases = [
      { description: 'soustrait deux entiers', a: 5, b: 3, expected: 2 },
      { description: 'arrondit les deux arguments avant la soustraction', a: 1.4, b: 4.5, expected: -4 },
      { description: 'arrondit les valeurs juste sous le seuil', a: 0.49, b: 0.49, expected: 0 },
      { description: 'arrondit les valeurs négatives', a: -1.5, b: -2.5, expected: 1 },
      { description: 'soustrait des valeurs arrondies de signes opposés', a: -1.5, b: 1.5, expected: -3 },
    ];

    testCases.forEach(({ description, a, b, expected }) => {
      it(description, function () {
        assert.strictEqual(calculateNumber('SUBTRACT', a, b), expected);
      });
    });
  });

  describe('DIVIDE', function () {
    const testCases = [
      { description: 'divise les valeurs arrondies', a: 1.4, b: 4.5, expected: 0.2 },
      { description: 'retourne un entier lorsque la division est exacte', a: 7.6, b: 2.2, expected: 4 },
      { description: 'divise des valeurs négatives arrondies', a: -1.5, b: 2.5, expected: -1 / 3 },
      { description: 'retourne Error lorsque le diviseur est zéro', a: 1.4, b: 0, expected: 'Error' },
      { description: 'retourne Error lorsque le diviseur s’arrondit à zéro', a: 1, b: 0.49, expected: 'Error' },
      { description: 'retourne Error pour un zéro négatif arrondi', a: 1, b: -0.5, expected: 'Error' },
      { description: 'ne retourne pas Error si le diviseur s’arrondit à un', a: 2.6, b: 0.5, expected: 3 },
    ];

    testCases.forEach(({ description, a, b, expected }) => {
      it(description, function () {
        assert.strictEqual(calculateNumber('DIVIDE', a, b), expected);
      });
    });
  });
});