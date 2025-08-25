import { useUndo } from "../../hooks/useUndo";

const Undo = () => {
  const { handleUndo, showAlert, RemovedItems } = useUndo();

  return (
    showAlert && (
      <div className="flex items-center fixed bottom-2 left-2 gap-5 w-[300px] h-15 px-5 bg-primary-light text-white rounded-sm">
        <div className="flex-1">
          <p>{RemovedItems.length} items removed</p>
        </div>
        <button
          className="border-2 border-primary hover:bg-primary p-1 px-3 rounded-sm"
          onClick={handleUndo}
        >
          undo
        </button>
      </div>
    )
  );
};
export default Undo;
