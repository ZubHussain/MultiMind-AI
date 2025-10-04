const plans = [
  {
    name: "Free",
    price: "$0",
    description: "Always free",
    features: ["Title Generator", "Article Writer"],
    active: true,
    button: null,
  },
  {
    name: "Premium",
    price: "$29",
    description: "Only billed monthly",
    features: [
      "Title Generator",
      "Article Writer",
      "Generate Image",
      "Remove Background",
      "Remove Object",
      "Resume Review",
    ],
    active: false,
    button: "Subscribe",
  },
];

const Pricing = () => {
  return (
    <div className="py-16 px-6 bg-green-200">
      {/* Section Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-800">Choose Your Plan</h2>
        <p className="mt-2 text-gray-600">
          Start for free and scale up as you grow. Find the perfect plan for your
          content creation needs.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-8 max-w-4xl mx-auto">
        {plans.map((plan, index) => (
          <div
            key={index}
            className="w-full md:w-1/2 bg-white rounded-2xl shadow-md p-8 border border-gray-200"
          >
            {/* Plan Header */}
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-gray-800">{plan.name}</h3>
              {plan.active && (
                <span className="text-sm text-white bg-gray-800 px-3 py-1 rounded-full">
                  Active
                </span>
              )}
            </div>

            {/* Price */}
            <p className="text-3xl font-bold text-gray-900">
              {plan.price}
              <span className="text-sm font-normal text-gray-600"> /month</span>
            </p>
            <p className="text-sm text-gray-500 mt-1">{plan.description}</p>

            {/* Features */}
            <ul className="mt-6 space-y-2">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-700">
                  <span className="text-green-600">✔</span> {feature}
                </li>
              ))}
            </ul>

            {/* Button */}
            {plan.button && (
              <button className="mt-6 w-full bg-gray-900 text-white py-2 rounded-lg hover:bg-gray-800 transition">
                {plan.button}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
