import ManCategory from "../assests/images/man.png";
import WomenCategory from "../assests/images/woman.png";
import KidCategory from "../assests/images/kid.png";
const categories = [
  {
    title: "Men",
    imageUrl: ManCategory,
  },
  {
    title: "Women",
    imageUrl: WomenCategory,
  },
  {
    title: "Kid",
    imageUrl: KidCategory,
  },
];
const CategorySection = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 cursor-pointer">
      {categories.map((category) => (
        <div className="relative h-64 transform transition-transform duration-300 hover:scale-105 cursor-pointer">
          <img
            className="w-full h-full object-cover rounded-lg shadow-md"
            src={category.imageUrl}
          />
          <div className="absolute top-20 left-12">
            <p>{category.title}</p>
            <p className="text-gray-600">Veiw All</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategorySection;
