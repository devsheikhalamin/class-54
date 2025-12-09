import { Button } from "@/components/ui/button";
import { ToggleButtonGroup } from "@/components/ui/toggle"
import { Link } from "react-router";

export function CategoryList({ categories }) {



    return (
        <ToggleButtonGroup defaultSelectedKeys={["left"]}>
            {categories.data.map(Category =>
                <Button className="cursor-pointer" key={Category._id}>
                    <Link to={`/blog-by-category/${Category.slug}`}> {Category.name}</Link>
                </Button>)}

        </ToggleButtonGroup>
    )
}