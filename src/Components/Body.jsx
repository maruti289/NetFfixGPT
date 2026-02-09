import Browse from "./Browse";
import Header from "./Header";
import Login from "./Login";
import { createBrowserRouter, Router, RouterProvider } from "react-router-dom";
const Body = () => {
  const AppRouter = createBrowserRouter([
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/browse",
      element: <Browse />,
    },
  ]);
  return (
    <div>
      <Header />
      <div>
        <img
          className="fixed inset-0 -z-10"
          src="https://assets.nflxext.com/ffe/siteui/vlv3/cc73e7c7-7860-4ef4-8fc8-1baf24569d2f/web/IN-en-20260126-TRIFECTA-perspective_90d714e8-acc9-4253-ab46-ca6b349c1989_large.jpg"
          alt="Bg-img"
        />
        <RouterProvider router={AppRouter} />
      </div>
    </div>
  );
};
export default Body;
