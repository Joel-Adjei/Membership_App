import * as React from "react";
import { Input } from "../input";
interface FormikInputProp {
  formik: any;
  name: string;
}

const FormikInput = ({
  formik,
  name,
  type,
  ...props
}: React.ComponentProps<"input"> & FormikInputProp) => {
  return (
    <div>
      <Input
        type={type}
        id={name}
        onBlur={formik.handleBlur}
        value={formik.values[name]}
        onChange={formik.handleChange}
        className="w-full placeholder:text-gray-500 placeholder:italic placeholder:text-sm"
        {...props}
      />
      {formik.touched[name] && formik.errors[name] && (
        <div>
          <p className="text-sm text-red-500 italic">{formik.errors[name]}</p>
        </div>
      )}
    </div>
  );
};

export default FormikInput;
