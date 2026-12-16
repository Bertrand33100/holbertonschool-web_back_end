const assert = require('assert');
const calculateNumber = require('./0-calcul');

describe('calculateNumber', function () {
  const testCases = [
    { description: 'additionne deux entiers', a: 1, b: 3, expected: 4 },
    { description: 'arrondit le deuxième argument', a: 1, b: 3.7, expected: 5 },
    { description: 'arrondit deux arguments décimaux', a: 1.2, b: 3.7, expected: 5 },
    { description: 'arrondit une valeur positive à mi-chemin', a: 1.5, b: 3.7, expected: 6 },
    { description: 'arrondit les valeurs juste sous le seuil', a: 0.49, b: 0.49, expected: 0 },
    { description: 'arrondit les valeurs au seuil positif', a: 0.5, b: 0.5, expected: 2 },
    { description: 'préserve le zéro négatif produit par Math.round', a: -0.5, b: -0.5, expected: -0 },
    { description: 'arrondit les valeurs négatives sous le seuil', a: -1.49, b: -1.49, expected: -2 },
    { description: 'arrondit les valeurs négatives à mi-chemin', a: -1.5, b: -1.5, expected: -2 },
    { description: 'arrondit les valeurs négatives au-delà du seuil', a: -1.51, b: -1.51, expected: -4 },
    { description: 'additionne des valeurs arrondies de signes opposés', a: -1.5, b: 1.5, expected: 1 },
  ];

  for (let value = 0; value < 119; value += 1) {
    const roundsUp = value % 2 === 1;
    const decimal = roundsUp ? 0.6 : 0.4;

    testCases.push({
      description: `arrondit la valeur positive ${value + decimal}`,
      a: value + decimal,
      b: decimal,
      expected: roundsUp ? value + 2 : value,
    });
  }

  testCases.forEach(({ description, a, b, expected }) => {
    it(description, function () {
      assert.strictEqual(calculateNumber(a, b), expected);
    });
  });
});