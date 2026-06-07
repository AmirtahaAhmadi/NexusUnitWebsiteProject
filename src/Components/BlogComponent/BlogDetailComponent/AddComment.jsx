import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  title: Yup.string().required("عنوان الزامی است"),
  describe: Yup.string().required("متن کامنت الزامی است"),
});

const CommentForm = () => {
  const initialValues = {
    title: "",
    describe: "",
  };

 

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
    //   onSubmit={}
    >
      <Form className="flex flex-col justify-center gap-5 mt-10">
        <Field
          as="textarea"
          name="describe"
          placeholder="متن کامنت"
          className="w-194.75 text-[16px] h-25 rounded-[10px] outline-0 border-2 border-[#cfd8dc] text-gray-400 flex justify-center mr-3.5 pr-2 md:w-165 sm:w-140 max-2xl:w-120 max-xl:w-110 max-lg:w-100 max-md:w-90 max-sm:w-70"
        />

        <ErrorMessage
          name="describe"
          component={"span"}
          className="text-red-700 mr-14"
        />

        <div className="flex justify-center">
          <button
            type="submit"
            className="w-21 h-12 rounded-[80px] pt-3 pr-6 pb-2.5 pl-6 text-[12px] text-white-100 bg-BlueForSomeicons flex justify-center"
          >
            ارسال
          </button>
        </div>
      </Form>
    </Formik>
  );
};

export default CommentForm;