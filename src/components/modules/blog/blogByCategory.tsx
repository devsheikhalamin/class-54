import { useLoaderData } from "react-router";
import BlogByCategoryList from "../Category/blogByCategoryList";

// import BlogList from "@/components/modules/blog/blogList";

function BlogByCategory() {

    const { data } = useLoaderData();

    console.log(data);



    return (
        <>
            <div className="max-w-[600px] mx-auto text-center pt-8">
                <h1 className="text-3xl font-bold mb-3">{data[0].name}</h1>
                <p>HyperUI is a collection of free Tailwind CSS components that can be used in your next project. With a range of components, you can build your next marketing website, admin dashboard, eCommerce store and much more.</p>
            </div>

            <BlogByCategoryList blogs={data} />

        </>
    );
}

export default BlogByCategory;