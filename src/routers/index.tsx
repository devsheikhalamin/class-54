
import MainLayout from "@/components/Layout/MainLayout";
import BlogByCategory from "@/components/modules/blog/blogByCategory";
import { BlogByCategoryLoader, getIndexPageData } from "@/loader/loader";
import CreateBlog from "@/pages/CreateBlog";

import IndexPage from "@/pages/Index2";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([

    {
        path: '/',
        Component: MainLayout,
        children: [
            {
                index: true,
                Component: IndexPage,
                loader: getIndexPageData,
            },
            {
                path: "/blog-by-category/:slug",
                Component: BlogByCategory,
                loader: BlogByCategoryLoader,
            },
            {
                path: "Create-blog",
                Component: CreateBlog,
            },



        ]
    },

]);
export default router;