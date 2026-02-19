import { Button } from "@/components/ui/button";
import FormikInput from "@/components/ui/custom/FormikInput";
import { useFormik } from "formik";
import { Eye, EyeClosed, LockIcon, User2Icon, UserCircle } from "lucide-react";
import { useState } from "react";
import * as Yup from "yup";
import Image0 from "@/assets/images/img_0.jpeg";

const LoginValidation = Yup.object().shape({
  nameId: Yup.string().required("Input your ID"),
  password: Yup.string().required().label("Password"),
});

const Login = () => {
  const [viewPassword, setViewPassword] = useState("password");
  const formik = useFormik({
    initialValues: {
      nameId: "",
      password: "",
    },
    validationSchema: LoginValidation,
    onSubmit: (values) => console.log(values),
  });

  const toggleViewPassword = () => {
    setViewPassword((viewPassword) =>
      viewPassword == "password" ? "text" : "password",
    );
  };
  return (
    <div className="h-dvh w-full flex-col md:flex-row flex items-center justify-center md:p-4 bg-white overflow-x-hidden">
      <div className="hidden md:block rounded-2xl bg-linear-to-tr to-blue-700 from-sky-500 md:w-1/2 h-full border-3 border-sky-300 overflow-hidden">
        <img src={Image0} className="w-full h-full object-cover" />
      </div>

      <div className="w-full md:w-1/2 h-full flex flex-col items-center justify-center bg-linear-to-tr md:to-white md:from-white to-blue-700 from-sky-500">
        <div className="md:hidden h-53 flex items-center justify-center flex-col ">
          <UserCircle size={70} className="text-white" />

          <h2 className="text-2xl font-bold text-white mb-2">Admin Login</h2>
          <p className="text-white text-sm">
            Please enter your credentials to login.
          </p>
        </div>

        <div className="w-[644px] md:w-full md:flex-col flex items-center justify-center bg-white rounded-t-full flex-1 p-8">
          <div className="hidden h-53 md:flex items-center justify-center flex-col ">
            <UserCircle size={70} className="text-sky-500" />

            <h2 className="text-2xl font-bold text-sky-700 mb-2">
              Admin Login
            </h2>
            <p className="text-sky-700 text-sm">
              Please enter your credentials to login.
            </p>
          </div>
          <form
            onSubmit={formik.handleSubmit}
            className="bg-white rounded-t-full space-y-4"
          >
            <div>
              <div className="flex items-center gap-1 mb-1">
                <User2Icon size={16} className="text-sky-700" />
                <label className="text-sky-700 text-sm">Name ID</label>
              </div>
              <FormikInput
                formik={formik}
                name="nameId"
                className="rounded-full border-sky-700 py-5 px-2"
              />
            </div>

            <div>
              <div className="flex items-center gap-1 mb-1">
                <LockIcon size={16} className="text-sky-700" />
                <label className="text-sky-700 text-sm">Password</label>
              </div>
              <div className="relative ">
                <FormikInput
                  formik={formik}
                  name="password"
                  type={viewPassword}
                  className="rounded-full border-sky-700 py-5 px-2"
                  placeholder="Enter your password"
                />

                <button
                  type="button"
                  className="absolute top-1/2 right-2 transform -translate-y-1/2  text-gray-500 "
                  onClick={toggleViewPassword}
                >
                  {viewPassword === "password" ? <EyeClosed /> : <Eye />}
                </button>
              </div>
            </div>

            <div>
              <Button
                type="submit"
                className="bg-linear-to-br from-blue-700 to-sky-500 w-full rounded-full py-4"
              >
                Login
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
