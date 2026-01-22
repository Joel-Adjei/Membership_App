import * as React from "react";
import { Input } from "../input";
interface FormikInputProp {
  formik: any;
  label?: string;
  name: string;
  labelIcon?: React.ReactElement;
}

const FormikInput = ({
  formik,
  label,
  name,
  type,
  labelIcon,
  ...props
}: React.ComponentProps<"input"> & FormikInputProp) => {
  return (
    <div>
      <div className="flex items-center gap-3">
        {labelIcon}
        {label && <label>{label}</label>}
      </div>
      <Input
        type={type}
        id={name}
        onBlur={formik.handleBlur}
        value={formik.values[name]}
        onChange={formik.handleChange}
        className="w-full"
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
