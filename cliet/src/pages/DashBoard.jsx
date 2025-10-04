import { FileText, Gem } from "lucide-react";
import DashBoardLayout from "../components/DashBoardLayout";
const DashBoard = () => {
  return (
    <DashBoardLayout>
      {/* Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Total Creations Card */}
        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-700">
              Total Creations
            </h2>
            <p className="text-2xl font-bold mt-2">0</p>
          </div>
          <div className="p-4 bg-blue-100 rounded-lg">
            <FileText size={28} className="text-blue-500" />
          </div>
        </div>

        {/* Active Plan Card */}
        <div className="bg-white p-6 rounded-xl shadow-md flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-700">Active Plan</h2>
            <p className="text-2xl font-bold mt-2">Free</p>
          </div>
          <div className="p-4 bg-purple-100 rounded-lg">
            <Gem size={28} className="text-purple-500" />
          </div>
        </div>
      </div>

      <div className="mt-6">
        <h1>Recent</h1>
      </div>
    </DashBoardLayout>
  );
};

export default DashBoard;
