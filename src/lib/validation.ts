import * as Yup from "yup";

export const membershipFormValidation = Yup.object().shape({
  name: Yup.string().required().label("Name"),
  hall: Yup.string().required().label("Hall"),
  contact: Yup.string().required().label("Contact"),
  guardian_contact: Yup.string().required().label("Gardian Contact"),
  email: Yup.string().required().label("Email"),
  level: Yup.string().required().label("Level"),
  programme: Yup.string().required().label("Programme"),
  department: Yup.string().required().label("Department"),
  guild: Yup.string().required().label("Guild"),
  room_number: Yup.string().required().label("Room Number"),
  location: Yup.string().required().label("Location"),
});
