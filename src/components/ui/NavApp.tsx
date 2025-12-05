import { useState } from "react";
import Modal from "./Modal";
import FormTodo from "../todo/FormTodo";

export default function NavApp() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex flex-wrap place-items-center ">
        <section className="relative mx-auto">
          <nav className="flex justify-between bg-gray-900 text-white w-screen">
            <div className="px-5 xl:px-12 py-6 flex w-full items-center justify-between">
              <p>Simple Todo App</p>
              <div className="hidden xl:flex  space-x-5 items-center">
                <button
                  onClick={() => setOpen(true)}
                  className="hover:text-gray-200"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none  "
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </nav>
        </section>
      </div>

      <div className="p-10">
        <Modal open={open} onClose={() => setOpen(false)}>
          <FormTodo />
        </Modal>
      </div>
    </>
  );
}
