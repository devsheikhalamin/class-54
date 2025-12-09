

export const getIndexPageData = async () => {
    const categoryResponse = await fetch('http://localhost:3000/api/category/all')
    const categoryData = await categoryResponse.json();

    const blogResponse = await fetch('http://localhost:3000/api/blog/all')
    const blogData = await blogResponse.json();

    return {
        categoryData,
        blogData
    }

}

export const BlogByCategoryLoader = async ({ params }) => {

    console.log(params);



    const response = await fetch(`http://localhost:3000/api/blog/category/${params.slug}`);
    const data = await response.json()

    return data;
}