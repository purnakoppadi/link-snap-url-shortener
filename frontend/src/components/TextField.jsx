const TextField = ({
  label,
  id,
  type,
  errors,
  register,
  required,
  message,
  className,
  min,
  value,
  placeholder,
}) => {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className={`${className ? className : ""} text-sm font-semibold text-slate-700`}
      >
        {label}
      </label>

      <input
        type={type}
        id={id}
        placeholder={placeholder}
        className={`${
          className ? className : ""
        } px-4 py-3 bg-slate-50 border outline-none text-slate-700 rounded-xl transition-all duration-200 focus:bg-white focus:ring-2 focus:ring-primary-500/20 ${
          errors[id]?.message ? "border-red-400 focus:border-red-500 focus:ring-red-500/20" : "border-slate-200 focus:border-primary-500"
        }`}
        {...register(id, {
          required: { value: required, message },
          minLength: min
            ? { value: min, message: "Minimum 6 characters required" }
            : null,
          pattern:
            type === "email"
              ? {
                  value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/,
                  message: "Invalid email",
                }
              : type === "url"
              ? {
                  value:
                    /^(https?:\/\/)?(([a-zA-Z0-9\u00a1-\uffff-]+\.)+[a-zA-Z\u00a1-\uffff]{2,})(:\d{2,5})?(\/[^\s]*)?$/,
                  message: "Please enter a valid url",
                }
              : null,
        })}
      />

      {errors[id]?.message && (
        <p className="text-xs font-medium text-red-500 mt-1">
          {errors[id]?.message}
        </p>
      )}
    </div>
  );
};

export default TextField;