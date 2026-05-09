function ProgressBar({ progress }) {

  return (
    <div className="mb-6">

      <div className="flex justify-between mb-2">
        <span className="font-semibold">Progress</span>
        <span>{progress}%</span>
      </div>

      <div className="w-full bg-gray-300 rounded-full h-4">

        <div
          className="bg-green-500 h-4 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        ></div>

      </div>

    </div>
  );
}

export default ProgressBar;