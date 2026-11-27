export const MenuData = [
    {
        id: 1,
        label: "menu.home",
        path: "/"
    },
    {
        id: 2,
        label: "menu.about",
        param: [
            { pId: 1, label: "menu.about_museum", path: "/aboutmuseum" },
            { pId: 2, label: "menu.employees", path: "/employes" }
        ]
    },
    {
        id: 3,
        label: "menu.collection",
        path: "/collection",
    },
    {
        id: 4,
        label: "menu.gallery",
        path: "/galery"
    },
    {
        id: 5,
        label: "menu.media",
        param: [
            { pId: 1, label: "menu.news", path: "/news" },
            { pId: 2, label: "menu.announcements", path: "/announcements" }
        ]
    },
    {
        id: 6,
        label: "menu.contact",
        path: "/contact"
    }
];