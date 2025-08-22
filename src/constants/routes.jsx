import About from "../pages/AboutPage/about";
import Aksiya from "../pages/aksiya/Aksiya";
import CheckOut from "../pages/checkOut/checkOut";
import Contacts from "../pages/contacts/contacts";
import Dashboard from "../pages/Dashboard/Dashboard";
import Filial from "../pages/filial/Filial";
import LikePage from "../pages/LikePage/LikePage";
import Menu from "../pages/Menu/menu";

export const routes = [
  {
    id: 1,
    path: "/",
    element: <Dashboard />,
  },
  {
    id: 2,
    path: "/favorite",
    element: <LikePage />,
  },
  {
    id: 3,
    path: "/checkout",
    element: <CheckOut />,
  },
  {
    id: 4,
    path: "/about",
    element: <About />,
  },
  {
    id: 5,
    path: "/aksiya",
    element: <Aksiya />,
  },
  {
    id: 6,
    path: "/branches",
    element: <Filial />,
  },
  {
    id: 7,
    path: "menu",
    element: <Menu />,
  },
  {
    id: 8,
    path: "contacts",
    element: <Contacts />,
  },
];
