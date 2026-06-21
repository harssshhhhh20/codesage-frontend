import { useTopFiles } from "../../hooks/useTopFiles";

function TopFilesCard() {
  const { data, loading, error } = useTopFiles();
  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-[#B1B6A6]">
        Loading top files...
      </div>
    );
  }
  if (error) {
    return (
      <div className="h-full flex items-center justify-center text-red-400">
        {error}
      </div>
    );
  }
  const files = data.map((file) => ({
    name: file.fileName,
    issues: file.issueCount,
  }));

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div>
        <p className="text-[#B1B6A6] text-sm">Files</p>

        <h2 className="text-2xl font-semibold text-white mt-2">
          Top Problem Files
        </h2>
      </div>

      {/* Files */}
      <div className="flex-1 mt-10">
        <div className="grid grid-cols-2 gap-x-12 gap-y-10">
          {files.map((file) => (
            <div key={file.name}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-lg font-medium text-white">{file.name}</p>

                  <p className="text-sm text-[#696773] mt-1">
                    High issue density
                  </p>
                </div>

                <div
                  className="
                  px-4
                  py-2
                  rounded-full
                  bg-[#363946]
                  "
                >
                  <p className="text-sm font-medium text-[#819595]">
                    {file.issues} Issues
                  </p>
                </div>
              </div>

              <div className="mt-8 border-b border-[#1C1E22]" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TopFilesCard;
