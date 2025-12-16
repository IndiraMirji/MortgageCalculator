import React, { useEffect, useState } from "react";

const Calculator = () => {
  const [loanAmount, setLoanAmount] = useState(20000);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [downPayment, setDownPayment] = useState(6000);
  const [propertyTax, setPropertyTax] = useState(3000);
  const [homeInsurance, setHomeInsurance] = useState(1200);
  const [hoa, setHoa] = useState(0);

  const [monthlyPayment, setMonthlyPayment] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => {
    calculateMortgage();
  }, [
    loanAmount,
    interestRate,
    loanTerm,
    downPayment,
    propertyTax,
    homeInsurance,
    hoa,
  ]);

  const calculateMortgage = () => {
    const principal = loanAmount - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const numberOfPayments = loanTerm * 12;

    if (principal <= 0 || monthlyRate <= 0 || numberOfPayments <= 0) {
      setMonthlyPayment(0);
      return;
    }

    const monthlyPrincipalInterest =
      (principal *
        (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);

    const monthlyTax = propertyTax / 12;
    const monthlyInsurance = homeInsurance / 12;
    const monthlyHoa = hoa / 12;

    const totalMonthly =
      monthlyPrincipalInterest + monthlyTax + monthlyInsurance + monthlyHoa;

    setMonthlyPayment(totalMonthly);
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };
  const principal = loanAmount - downPayment;
  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8 ">
        <div className="max-w-6xl mx-auto">
          <div  className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Mortgage Calculator</h1>
            <p>Calculate your monthly mortgage payement and total costs</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
             <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Loan Details</h2>
              
              <div className="space-y-6">
                <label htmlFor="HomePrice" className="flex items-center text-sm font-medium text-gray-700">Home Price</label>
                <input
                  type="number"
                  id="HomePrice"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-transparent"
                ></input>
              </div>
            </div>

           <div className="bg-white rounded-2xl shadow-xl p-8">
              <div>
                <label htmlFor="Down Payment" className="flex items-center text-sm font-medium text-gray-700">Down Payment</label>
                <input
                  type="number"
                  id="Down Payment"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-transparent"
                ></input>
              </div>
            </div>

           <div className="bg-white rounded-2xl shadow-xl p-8" >
              <div>
                <label htmlFor="Interest Rate" className="flex items-center text-sm font-medium text-gray-700">Interest Rate</label>
                <input
                  type="number"
                  id="Interest Rate"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-transparent"
                ></input>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <div>
                <label htmlFor="Loan Terms">Loan Terms</label>
                <input
                  type="number"
                  id="Loan Terms"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-transparent"
                ></input>
              </div>
            </div>

            {/*Additional Costs*/}

              <div className="pt-4 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-4">Additional Costs (Annual)</h3>
                
                <div className="space-y-4 ">
                  <div className="bg-white border-rounded">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Property Tax
                    </label>
                    <input
                      type="number"
                      value={propertyTax}
                      onChange={(e) => setPropertyTax(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="bg-white">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      Home Insurance
                    </label>
                    <input
                      type="number"
                      value={homeInsurance}
                      onChange={(e) => setHomeInsurance(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div className="bg-white">
                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                      HOA Fees
                    </label>
                    <input
                      type="number"
                      value={hoa}
                      onChange={(e) => setHoa(Number(e.target.value))}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
       

          {/*Results Section*/}
          <div className="space-y-7 mt-6">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl shadow-xl p-8 text-white">
              
                 <h2 className="text-2xl font-semibold">Monthly Payment</h2>
              <p  className="text-5xl font-bold mb-2">{formatCurrency(monthlyPayment)}</p>
                <p className="text-blue-100">per month</p>
            </div>
          </div>
        

                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <div className="space-y-4">
             <h3 className="text-xl font-semibold text-gray-800 mb-6">Payment Breakdown</h3>
            <div>
              </div>
              <span className="text-gray-600">Principal $ Interest</span>
              <span className="font-semibold text-gray-800">
                {formatCurrency(
                  (principal *
                    (interestRate / 100 / 12) *
                    Math.pow(1 + interestRate / 100 / 12, loanTerm * 12)) /
                    (Math.pow(1 + interestRate / 100 / 12, loanTerm * 12) - 1)
                )}
              </span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Property Tax</span>
              <span className="font-semibold text-gray-800">{formatCurrency(propertyTax / 12)}</span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600">Home Insurance</span>
              <span className="font-semibold text-gray-800">{formatCurrency(homeInsurance / 12)}</span>
            </div>

            <div className="flex justify-between items-center pb-3 border-b border-gray-200">
              <span className="text-gray-600"> HOA Fees</span>
              <span className="font-semibold text-gray-800">{formatCurrency(hoa / 12)}</span>
            </div>
          </div>

          <div>
            <h1>Loan Summary</h1>

            <div>
              <span>Loan Amount</span>
              <span>{formatCurrency(principal)}</span>
            </div>

            <div>
              <span>Total Interest</span>
              <span>{formatCurrency(totalInterest)}</span>
            </div>

            <div>
              <span>Total cost</span>
              <span>{formatCurrency(totalPayment)}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Calculator;
