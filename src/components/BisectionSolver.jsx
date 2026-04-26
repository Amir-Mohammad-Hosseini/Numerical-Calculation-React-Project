const BisectionSolver = () => {
  const targetFunction = (x) => x * Math.sin(x) - 1;

  const findRoot = (
    initialLower,
    initialUpper,
    tolerance = 1e-2,
    maxIterations = 8,
  ) => {
    let iterationHistory = [];

    if (targetFunction(initialLower) * targetFunction(initialUpper) > 0) {
      return {
        errorMessage: "f(a) and f(b) must have opposite signs.",
        history: [],
      };
    }

    let step = 1;
    let lowerBound = initialLower;
    let upperBound = initialUpper;
    let midpoint;

    while (
      step <= maxIterations &&
      Math.abs(upperBound - lowerBound) / 2.0 >= tolerance
    ) {
      midpoint = (lowerBound + upperBound) / 2.0;
      let midpointValue = targetFunction(midpoint);

      iterationHistory.push({
        step,
        lowerBound,
        upperBound,
        midpoint,
        midpointValue,
      });

      if (midpointValue === 0) break;

      if (targetFunction(lowerBound) * midpointValue < 0) {
        upperBound = midpoint;
      } else {
        lowerBound = midpoint;
      }
      step++;
    }

    midpoint = (lowerBound + upperBound) / 2.0;
    if (
      iterationHistory.length === 0 ||
      iterationHistory[iterationHistory.length - 1].step !== step
    ) {
      iterationHistory.push({
        step,
        lowerBound,
        upperBound,
        midpoint,
        midpointValue: targetFunction(midpoint),
      });
    }

    return {
      estimatedRoot: midpoint,
      history: iterationHistory,
      errorMessage: null,
    };
  };

  const { estimatedRoot, history, errorMessage } = findRoot(0.5, 1.5);

  return (
    <div className="container">
      <h2 className="function">Bisection Method: f(x) = x sin(x) - 1</h2>

      {errorMessage ? (
        <p style={{ color: "red" }}>{errorMessage}</p>
      ) : (
        <>
          <table cellPadding="8">
            <thead>
              <tr>
                <th>Step (k)</th>
                <th>Lower Bound (a)</th>
                <th>Upper Bound (b)</th>
                <th>Midpoint (c)</th>
                <th>f(c)</th>
              </tr>
            </thead>
            <tbody>
              {history.map((row) => (
                <tr key={row.step}>
                  <td>{row.step}</td>
                  <td>{row.lowerBound.toFixed(5)}</td>
                  <td>{row.upperBound.toFixed(5)}</td>
                  <td>{row.midpoint.toFixed(5)}</td>
                  <td>{row.midpointValue.toFixed(5)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="result">
            <strong>Approximate root:</strong> {estimatedRoot.toFixed(5)}
          </p>
        </>
      )}
    </div>
  );
};

export default BisectionSolver;
