document.addEventListener("DOMContentLoaded", function () {
  const annualIncomeInput = document.getElementById("annual-income");
  const monthlyIncomeInput = document.getElementById("monthly-income");
  const interestRateInput = document.getElementById("interest-rate");
  const tenureInput = document.getElementById("tenure");
  const calculateBtn = document.getElementById("calculate");
  const resultsDiv = document.getElementById("results");

  // Sync annual and monthly income inputs
  annualIncomeInput.addEventListener("input", function () {
    if (annualIncomeInput.value) {
      monthlyIncomeInput.value = (annualIncomeInput.value / 12).toFixed(2);
    } else {
      monthlyIncomeInput.value = "";
    }
  });

  monthlyIncomeInput.addEventListener("input", function () {
    if (monthlyIncomeInput.value) {
      annualIncomeInput.value = (monthlyIncomeInput.value * 12).toFixed(2);
    } else {
      annualIncomeInput.value = "";
    }
  });

  // Calculate FD returns
  calculateBtn.addEventListener("click", function () {
    const monthlyIncome = parseFloat(monthlyIncomeInput.value);
    const annualIncome = parseFloat(annualIncomeInput.value);
    const interestRate = parseFloat(interestRateInput.value);
    const tenure = parseInt(tenureInput.value);

    if (!monthlyIncome && !annualIncome) {
      alert("Please enter either annual or monthly income");
      return;
    }

    if (!interestRate) {
      alert("Please enter the annual interest rate");
      return;
    }

    // Use monthly income if available, otherwise calculate from annual
    const principal = monthlyIncome || annualIncome / 12;

    // Calculate returns using compound interest formula
    const maturityValue = principal * Math.pow(1 + interestRate / 100, tenure);
    const totalInterest = maturityValue - principal;

    // Display results
    document.getElementById("principal-amount").textContent =
      "LKR " + principal.toLocaleString("en");
    document.getElementById("total-interest").textContent =
      "LKR " + totalInterest.toLocaleString("en");
    document.getElementById("maturity-value").textContent =
      "LKR " + maturityValue.toLocaleString("en");

    resultsDiv.style.display = "block";
  });
});
