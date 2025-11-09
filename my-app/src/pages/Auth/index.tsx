
import { Formik, Form, Field, ErrorMessage } from "formik";
import { supabase } from "../../services/supabaseClients";
import { useNavigate } from "react-router-dom";
import { authSchema } from "../../validations/authSchemata";
import { useState } from "react";
import { useAuthStore } from "../../store/useAuthStore.ts";


const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const { setUser } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (values: { email: string; password: string }) => {
    let res;

    if (isLogin) {
      res = await supabase.auth.signInWithPassword(values);
    } else {
      res = await supabase.auth.signUp(values);
    }

    if (res.error) {
      alert(res.error.message);
      return;
    }

    if (res.data.user) {
      setUser({
        id: res.data.user.id,
        email: res.data.user.email ?? "",
      });
      navigate("/home");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#0f0f0f] text-white">
      <div className="bg-[#1a1a1a] p-8 rounded-xl w-[350px] shadow-xl">
        <h2 className="text-2xl font-bold mb-4 text-center">
          {isLogin ? "Sign In" : "Sign Up"}
        </h2>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={authSchema}
          onSubmit={handleSubmit}
        >
          <Form className="flex flex-col gap-4">
            <div>
              <Field
                name="email"
                type="email"
                placeholder="Email"
                className="w-full px-3 py-2 rounded bg-[#2a2a2a]"
              />
              <ErrorMessage name="email" component="div" className="text-red-400 text-sm" />
            </div>

            <div>
              <Field
                name="password"
                type="password"
                placeholder="Password"
                className="w-full px-3 py-2 rounded bg-[#2a2a2a]"
              />
              <ErrorMessage name="password" component="div" className="text-red-400 text-sm" />
            </div>

            <button type="submit" className="bg-[#ff8163] py-2 rounded">
              {isLogin ? "Login" : "Sign Up"}
            </button>

            <p className="text-center text-sm">
              {isLogin ? "No account?" : "Have an account?"}
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-[#ff8163] ml-1 underline"
              >
                {isLogin ? "Sign up" : "Login"}
              </button>
            </p>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default AuthPage;
