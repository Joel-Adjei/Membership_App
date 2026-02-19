import { useFormik } from "formik";
import { Button } from "@/components/ui/button";
import FormikInput from "@/components/ui/custom/FormikInput";
import { membershipFormValidation } from "@/lib/validation";
import { House, Mail, UserCircle } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const MembershipForm = () => {
  const formik = useFormik({
    initialValues: {
      name: "",
      contact: "",
      guardian_contact: "",
      date_of_birth: "",
      email: "",
      image: "",
      student_status: "",
      level: "",
      programme: "",
      isResident: false,
      hall: "",
      location: "",
      room_number: "",
      church_status: "",
      department: "",
      guild: "",
    },
    validationSchema: membershipFormValidation,
    onSubmit: (values) => console.log(values),
  });
  return (
    <section className="w-full flex justify-center">
      <div className="max-w-xl">
        <form onSubmit={formik.handleSubmit} className="w-full">
          <div>
            <div className="relative w-full flex items-center justify-center">
              <p className="bg-white text-sm px-4 z-10">Personal Details</p>
              <div className="absolute aspect-auto h-px w-full bg-gray-400 z-0" />
            </div>
            <div>
              <FormikInput formik={formik} name="name" placeholder="Fullname" />
            </div>

            <div>
              <FormikInput
                formik={formik}
                name="email"
                placeholder="eg. example@email.com"
              />
            </div>

            <div>
              <FormikInput
                formik={formik}
                name="contact"
                placeholder="eg. 020 000 0000"
              />
            </div>

            <div>
              <FormikInput
                formik={formik}
                name="guardian_contact"
                placeholder="eg. 020 000 0000"
              />
            </div>

            <div>
              <div className="relative w-full flex items-center justify-center">
                <p className="bg-white text-sm px-4 z-10">School Details</p>
                <div className="absolute aspect-auto h-px w-full bg-gray-400 z-0" />
              </div>

              <div>
                <div>
                  <FormikInput
                    formik={formik}
                    name="programme"
                    placeholder=""
                  />
                </div>

                <div>
                  <Switch
                    id="isResident"
                    checked={formik.values.isResident}
                    onCheckedChange={(checked) =>
                      formik.setFieldValue("isResident", checked)
                    }
                  />
                  <span className="ml-2">Resident</span>
                </div>

                {formik.values.isResident && (
                  <div>
                    <FormikInput formik={formik} name="hall" placeholder="" />
                  </div>
                )}

                <div></div>
              </div>
            </div>
          </div>

          <Button type="submit">Submit</Button>
        </form>
      </div>
    </section>
  );
};

export default MembershipForm;
