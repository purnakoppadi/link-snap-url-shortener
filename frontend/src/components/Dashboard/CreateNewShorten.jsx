import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useStoreContext } from "../../contextApi/ContextApi";
import TextField from "../TextField";
import toast from "react-hot-toast";
import api from "../../api/api";
import { RxCross2 } from "react-icons/rx";

const CreateNewShorten = ({ setOpen, refetch }) => {
  const { token } = useStoreContext();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      originalUrl: "",
    },
    mode: "onTouched",
  });

  const createShortUrlHandler = async (data) => {
    setLoading(true);

    try {
      const { data: res } = await api.post(
        "/api/urls/shorten",
        data,
        {
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const shortenUrl = `${import.meta.env.VITE_REACT_FRONT_END_URL}/s/${res.shortUrl}`;

      await navigator.clipboard.writeText(shortenUrl);

      toast.success("Short URL created and copied to clipboard!", {
        position: "bottom-center",
        duration: 3000,
      });
      
      reset();
      await refetch();
      setOpen(false);
    } catch (error) {
      console.log(error);
      toast.error(
        error?.response?.data?.message || "Failed to create short URL"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-4 overflow-hidden relative">
      <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center bg-slate-50">
        <h2 className="text-xl font-bold text-slate-800">
          Create New Link
        </h2>
        <button
          onClick={() => setOpen(false)}
          className="text-slate-400 hover:text-slate-600 transition-colors p-1"
          disabled={loading}
        >
          <RxCross2 className="w-5 h-5" />
        </button>
      </div>

      <form onSubmit={handleSubmit(createShortUrlHandler)} className="p-6">
        <div className="mb-6">
          <TextField
            label="Destination URL"
            required
            id="originalUrl"
            placeholder="https://example.com/long-url"
            type="url"
            message="Valid URL is required"
            register={register}
            errors={errors}
          />
        </div>

        <div className="flex justify-end gap-3 mt-8">
          <button
            type="button"
            onClick={() => setOpen(false)}
            disabled={loading}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            disabled={loading}
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-btnColor text-white font-medium hover:bg-btnHover transition-colors flex items-center justify-center min-w-[120px]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </span>
            ) : (
              "Create Link"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateNewShorten;