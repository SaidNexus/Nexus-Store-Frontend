import { Pencil, Plus, Trash2, ArrowRight, ArrowLeft } from "lucide-react";
import FormDialog from "./FormDialog";
import { useContext, useState } from "react";
import { ProductContext } from "../../Context/ProductContext";
import DeleteDialog from "./DeleteDialog";
import CategoriesSkeleton from "./CategoriesSkeleton";

export default function Categories() {
  const [openCategoryDialog, setOpenCategoryDialog] = useState(false);
  const [mode, setMode] = useState("");
  const [open, setOpen] = useState(false);
  const [item, setItem] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { categories, setCategories, categoriesLoading } =
    useContext(ProductContext);

  // open dialog
  const handleClickOpen = (type, item = null) => {
    setMode(type);
    if (type === "edit") {
      setSelectedCategory(item);
    } else {
      setSelectedCategory(null);
    }
    setOpenCategoryDialog(true);
  };

  // delete category

  return (
    <div className="w-full space-y-10 pt-24 h-screen">
      <div className="w-full flex sm:flex-row flex-col sm:gap-0 gap-2.5 bg-white justify-between items-center p-4 shadow rounded-xl">
        <h1 className="md:text-2xl md:font-bold text-xl font-semibold">
          Categories
        </h1>
        <button
          onClick={() => handleClickOpen("add")}
          className="flex text-nowrap space-x-2.5 text-white bg-gradient-to-r from-blue-400 to-purple-600 
        py-2 px-2.5 rounded-xl font-semibold shadow transition-all hover:cursor-pointer "
        >
          <Plus />
          <span>Add New Category</span>
        </button>
      </div>

      <div className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 space-x-5 gap-5.5 ">
        {categoriesLoading ? (
          Array(12)
            .fill(0)
            .map((item) => <CategoriesSkeleton />)
        ) : (
          <>
            {categories?.categories?.map((item) => (
              <div
                key={item.id}
                className="w-full p-4.5 space-x-3 justify-between items-center shadow rounded-2xl flex bg-white"
              >
                <div className="flex space-x-2.5 items-center">
                  {item.image_url ? (
                    <div>
                      <img
                        className="md:w-18 md:h-18 w-12 h-12 rounded-xl object-contain "
                        src={item.image_url}
                        alt="category"
                      />
                    </div>
                  ) : (
                    ""
                  )}
                  <div>
                    <h1>{item.name}</h1>
                    <p>{item.description}</p>
                  </div>
                </div>
                <div className="flex space-x-6">
                  <div className="text-center">
                    <button
                      onClick={() => {
                        handleClickOpen("edit", item);
                      }}
                      className="bg-blue-400 hover:cursor-pointer hover:bg-blue-500 transition-all
                text-white md:p-2.5 p-1.5 rounded-full shadow"
                    >
                      <Pencil />
                    </button>
                    <p>Update</p>
                  </div>
                  <div className="text-center">
                    <button
                      onClick={() => {
                        setItem(item);
                        setOpen(true);
                      }}
                      className="bg-rose-400 hover:cursor-pointer hover:bg-red-500 transition-all
                text-white md:p-2.5 p-1.5 rounded-full shadow"
                    >
                      <Trash2 />
                    </button>
                    <p>Delete</p>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
        <FormDialog
          category={selectedCategory}
          mode={mode}
          openCategoryDialog={openCategoryDialog}
          setOpenCategoryDialog={setOpenCategoryDialog}
        />
      </div>

      <div className="space-x-12 flex justify-center pt-9">
        <button
          onClick={() => {
            if (categories?.has_prev) {
              setCategories((prev) => ({
                ...prev,
                page: prev.page - 1,
              }));
            }
          }}
          className={`border items-center ${
            categories?.has_prev
              ? "text-white bg-blue-500 shadow hover:cursor-pointer"
              : "border-slate-300"
          }
         py-1.5 px-5.5 rounded text-slate-700 flex gap-1.5`}
        >
          <ArrowLeft className="w-4 h-4" />
          Previous
        </button>

        <button
          onClick={() => {
            if (categories?.has_next) {
              setCategories((prev) => ({ ...prev, page: prev.page + 1 }));
            }
          }}
          className={`border  items-center flex gap
        py-1.5 px-5.5 rounded 
        ${
          categories?.has_next
            ? "text-white bg-blue-500 shadow hover:cursor-pointer"
            : "border-slate-300"
        }`}
        >
          Next
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <DeleteDialog
        open={open}
        setOpen={setOpen}
        setCategories={setCategories}
        item={item}
      />
    </div>
  );
}
