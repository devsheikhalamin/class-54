import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";


function BlogItem({ blog }) {
    console.log("blog", blog);

    return (

        <Card className="bg-gray-200 border border-gray-500">
            <CardHeader>
                <CardTitle className="leading-[18px]">{blog.title}</CardTitle>
                <CardDescription>{blog?.categoryDetails?.[0]?.name}</CardDescription>

            </CardHeader>

            <CardFooter>
                <Button variant="outline" size="lg" className="cursor-pointer hover:bg-purple-400 hover:text-white">Read More</Button>
            </CardFooter>
        </Card>

    );
}

export default BlogItem;