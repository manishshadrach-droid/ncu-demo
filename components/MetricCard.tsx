import NumberCounter from "./NumberCounter";

export default function MetricCard({ data }: any) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
      
      {/* Title */}
      <div className="text-center text-sm text-gray-500 mb-2">
        NCU Analysis
      </div>

      {/* Tokens */}
      <div className="text-center mb-6">
        <div className="text-xs text-gray-400">Tokens</div>
        <div className="text-2xl font-semibold">
          {data.tokens}
        </div>
      </div>

      {/* Models */}
      <div className="grid grid-cols-3 gap-4 items-center mt-4">

        {/* Model A */}
        <div className="bg-green-50 border-2 border-green-300 rounded-xl p-5 text-center shadow-sm">
          <div className="text-xs text-gray-500">Model A</div>
          <div className="text-4xl font-extrabold text-green-700">
            {data.modelA}
          </div>
          <div className="text-xs text-gray-500">NCU</div>
        </div>

        {/* Difference */}
        <div className="text-center">
          <div className="text-xs text-gray-400 mb-1">Difference</div>
          <div className="bg-gray-900 text-white text-sm px-4 py-2 rounded-full inline-block">
            +{data.modelB - data.modelA} NCU
          </div>
        </div>

        {/* Model B */}
        <div className="bg-red-50 border-2 border-red-300 rounded-xl p-5 text-center shadow-sm">
          <div className="text-xs text-gray-500">Model B</div>
          <div className="text-4xl font-extrabold text-red-700">
            {data.modelB}
          </div>
          <div className="text-xs text-gray-500">NCU</div>
        </div>

      </div>

      {/* Insight */}
      <div className="mt-6 text-center text-sm font-medium text-gray-700">
        Same tokens. <span className="font-bold text-black">Massively different compute.</span>
      </div>

    </div>
  );
}