import { useEffect } from "react";
import { useRoutes } from "react-router-dom";
import { router } from "./routes/AppRoutes.tsx";
import { useAuthStore } from "./store/useAuthStore.ts";

const App = () => {
  const { checkSession, loading } = useAuthStore();
  const routing = useRoutes(router.routes);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-screen">
        <span className="text-gray-500 text-sm">Loading session...</span>
      </div>
    );

  return <>{routing}</>;
};

export default App;
