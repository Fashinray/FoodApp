import { useNavigate, Link } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useMutation } from "@tanstack/react-query";
import { supabase } from "../../services/supabaseClients";
import Button from "../../components/Button";
import registerImage from "../../assets/Registration.jpg"; 

const RegisterSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string().min(6, "At least 6 characters").required("Required"),
});

const RegisterPage = () => {
  const navigate = useNavigate();

  const registerMutation = useMutation({
    mutationFn: async (values: { email: string; password: string }) => {
      const { error } = await supabase.auth.signUp(values);
      if (error) throw error;
    },
    onSuccess: () => navigate("/login"),
  });

  return (
    <div className="flex h-screen bg-black text-white">
      {/* Left image */}
      <div className="hidden md:block w-1/2 h-full">
        <img
          src={registerImage}
          alt="Cooking ingredients"
          className="object-cover w-full h-full rounded-r-3xl"
        />
      </div>

      {/* Right form */}
      <div className="flex w-full md:w-1/2 items-center justify-center p-8">
        <div className="bg-zinc-900 p-8 rounded-2xl shadow-lg w-full max-w-md border border-zinc-800">
          <h2 className="text-3xl font-extrabold mb-6 text-center text-amber-400">
            Join <span className="text-white">Eat</span>
          </h2>

          <h3 className="text-lg mb-4 text-center text-zinc-400">
            Create your account to start ordering food 😋
          </h3>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={RegisterSchema}
            onSubmit={(values) => registerMutation.mutate(values)}
          >
            <Form className="space-y-5">
              <div>
                <label className="block text-sm mb-1">Email</label>
                <Field
                  name="email"
                  type="email"
                  className="w-full px-3 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <ErrorMessage name="email" component="div" className="text-red-400 text-sm mt-1" />
              </div>

              <div>
                <label className="block text-sm mb-1">Password</label>
                <Field
                  name="password"
                  type="password"
                  className="w-full px-3 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-amber-500"
                />
                <ErrorMessage name="password" component="div" className="text-red-400 text-sm mt-1" />
              </div>

              <Button type="submit" loading={registerMutation.isPending} className="w-full">
                Sign Up
              </Button>
            </Form>
          </Formik>

          <p className="text-sm text-center mt-6 text-zinc-400">
            Already have an account?{" "}
            <Link to="/login" className="text-amber-400 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
