/**
 * Calculate the area of a circle given its radius
 */
function calculateCircleArea(radius) {
  return Math.PI * radius * radius;
}

/**
 * Convert Celsius to Fahrenheit
 */
function celsiusToFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

/**
 * Reverse a string
 */
function reverseText(text) {
  return text.split('').reverse().join('');
}

/**
 * Return a random pharmacy fact
 */
function getRandomFact() {
  const facts = [
    "Penicillin was discovered by accident in 1928 when Alexander Fleming noticed mold killing bacteria in a petri dish.",
    "The first vaccine was created by Edward Jenner in 1796 for smallpox, paving the way for modern immunology.",
    "Insulin was first isolated in 1921 by Frederick Banting and Charles Best, transforming diabetes from fatal to manageable.",
    "Aspirin, one of the oldest drugs, was originally derived from willow bark used in ancient medicine for pain relief.",
    "The first antibiotic, Salvarsan, was developed in 1909 by Paul Ehrlich to treat syphilis.",
    "Morphine was first isolated from opium in 1804 by Friedrich Sertürner, revolutionizing pain management.",
    "The polio vaccine developed by Jonas Salk in 1955 led to near-eradication of the disease worldwide.",
    "Pharmacogenomics studies how genes affect drug response, enabling personalized medicine approaches.",
    "The pharmaceutical industry synthesizes over 10,000 new compounds annually in drug discovery efforts.",
    "Digitalis, a heart medication, was derived from foxglove plants and has been used since the 1700s.",
    "The concept of drug half-life was established in the 1930s, fundamentally changing dosing strategies.",
    "Antibiotics save an estimated 200,000 lives per year in the US alone from bacterial infections."
  ];
  
  return facts[Math.floor(Math.random() * facts.length)];
}

module.exports = {
  calculateCircleArea,
  celsiusToFahrenheit,
  reverseText,
  getRandomFact
};
