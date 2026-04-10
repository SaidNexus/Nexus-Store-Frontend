import ForumIcon from "@mui/icons-material/Forum";
import EditNoteIcon from "@mui/icons-material/EditNote";
export default function EmptyReviews({ setOpen, setMode ,token , navigate }) {
  return (
    <div className="p-20 rounded-xl border border-dashed border-gray-400 flex flex-col items-center justify-center gap-3.5 text-center my-15">
      <div className=" bg-gray-200 md:p-10 p-6 rounded-full">
        <ForumIcon className="text-blue-700" sx={{ fontSize: "55px" }} />
      </div>
      <h1 className="text-neutral-700 md:text-4xl text-3xl font-bold">
        No reviews yet
      </h1>
      <p className="md:text-xl font-base">
        Be the first to share your thougths about this product.
      </p>
      <button
        onClick={() => {
          if (token) {
            setMode("Write");
            setOpen(true);
          } else {
            navigate("/login");
          }
        }}
        className="flex gap-2.5 mt-4.5 bg-gradient-to-br
       from-blue-800 to-blue-500 text-white px-6 py-3 rounded-2xl hover:scale-105
       shadow-md hover:shadow-lg transition-all duration-300 hover:cursor-pointer"
      >
        <EditNoteIcon />
        <p>Write a Review</p>
      </button>
    </div>
  );
}
