import About from "../pages/about/about";
import Announcements from "../pages/announcements/announcements";
import AnnouncementsDetail from "../pages/announcementsDetail/announcementsDetail";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Collection from "../pages/collection/collection";
import CollectionDetail from "../pages/collectionDetail/collectionDetail";
import Contact from "../pages/contact/contact";
import Employes from "../pages/employes/employes";
import Gallery from "../pages/gallery/gallery";
import Home from "../pages/home/home";
import News from "../pages/news/news";
import NewsDetail from "../pages/newsDetail/newsDetail";
import Profile from "../pages/profile/profile";
import Tickets from "../pages/tickets/tickets";

export const routes = [
    {
        id: 1,
        path: "",
        element: <Home />
    },
    {
        id: 2,
        path: "/aboutmuseum",
        element: <About />
    },
    {
        id: 3,
        path: "/employes",
        element: <Employes />
    },
    {
        id: 4,
        path: "/collection",
        element: <Collection />
    },
    {
        id: 5,
        path: "/galery",
        element: <Gallery />
    },
    {
        id: 6,
        path: "/news",
        element: <News />
    },
    {
        id: 7,
        path: "/announcements",
        element: <Announcements />
    },
    {
        id: 8,
        path: "/contact",
        element: <Contact />
    },
    {
        id: 9,
        path: "/news/:slug",
        element: <NewsDetail />
    },
    {
        id: 10,
        path: "/collection/:slug",
        element: <CollectionDetail />
    },
    {
        id: 11,
        path: "/announcements/:slug",
        element: <AnnouncementsDetail />
    },
    {
        id: 12,
        path: "/tickets",
        element: <Tickets />
    },
    {
        id: 13,
        path: "/login",
        element: <Login />
    },
    {
        id: 14,
        path: "/register",
        element: <Register />
    },
    {
        id: 15,
        path: "/profile",
        element: <Profile />
    }
]