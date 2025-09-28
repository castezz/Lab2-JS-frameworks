// ------------------------------
// FIRST FUNCTION -> Simple User Registration
export function simpleUserRegistration({ name, city, hobby }) {
  if (!name || !city || !hobby) throw new Error("Faltan datos");
  return `Successfully Registered ${name} from ${city} who loves ${hobby}`;
}

// ------------------------------
// SECOND FUNCTION -> Dog Age Calculator
export function dogAgeCalculator(dogYears) {
  if (typeof dogYears !== "number" || dogYears < 0) {
    throw new Error("Dog age must be a positive number");
  }
  const humanYears = dogYears * 7;
  return { dogYears, humanYears };
}

// ------------------------------
// THIRD FUNCTION -> Square Operation (Square Root)
export function squareOperation(number) {
  if (typeof number !== "number" || number < 0) {
    throw new Error("Number must be positive");
  }
  let x = number / 2;
  let tolerance = 0.00001;
  while (Math.abs(x * x - number) > tolerance) {
    x = (x + number / x) / 2;
  }
  return parseFloat(x.toFixed(2));
}

// ------------------------------
// FOURTH FUNCTION -> ETF Investment Simulator
export function etfInvestmentSimulator({ money, months }) {
  if (money <= 0 || months <= 0)
    throw new Error("Money and months must be positive");

  const monthlyRates = {
    "S&P500": 0.07 / 12,
    NASDAQ: 0.09 / 12,
    VTI: 0.065 / 12,
  };

  const futureValues = {};
  for (const etf in monthlyRates) {
    futureValues[etf] = parseFloat(
      (money * Math.pow(1 + monthlyRates[etf], months)).toFixed(4)
    );
  }

  return futureValues;
}
