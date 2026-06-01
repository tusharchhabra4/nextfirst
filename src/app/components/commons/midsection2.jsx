
import Image from "next/image";
import BackToTop from "./backtotop";


export const midsection2 = [
  {
    id: 1,
    title: "Luxury Waterfront Villa",
    location: "Miami, Florida",
    price: "$2,850,000",
    bedrooms: 5,
    bathrooms: 4,
    area: "4,200 sqft",
    image: "/properties/property1.jpg",
    type: "Villa",
    featured: true,
  },
  {
    id: 2,
    title: "Modern City Penthouse",
    location: "New York, NY",
    price: "$3,450,000",
    bedrooms: 4,
    bathrooms: 3,
    area: "3,100 sqft",
    image: "/properties/property2.avif",
    type: "Penthouse",
    featured: true,
  },
  {
    id: 3,
    title: "Contemporary Family Home",
    location: "Austin, Texas",
    price: "$1,250,000",
    bedrooms: 4,
    bathrooms: 3,
    area: "2,850 sqft",
    image: "/properties/property3.jpg",
    type: "Residential",
    featured: false,
  },
  {
    id: 4,
    title: "Ocean View Apartment",
    location: "San Diego, California",
    price: "$1,850,000",
    bedrooms: 3,
    bathrooms: 2,
    area: "2,100 sqft",
    image: "/properties/property4.jpeg",
    type: "Apartment",
    featured: true,
  },
  {
    id: 5,
    title: "Mountain Retreat Estate",
    location: "Aspen, Colorado",
    price: "$4,200,000",
    bedrooms: 6,
    bathrooms: 5,
    area: "5,500 sqft",
    image: "/properties/property1.jpg",
    type: "Estate",
    featured: false,
  },
  {
    id: 6,
    title: "Luxury Downtown Condo",
    location: "Chicago, Illinois",
    price: "$950,000",
    bedrooms: 2,
    bathrooms: 2,
    area: "1,650 sqft",
    image: "/properties/property2.avif",
    type: "Condo",
    featured: false,
  },
  {
    id: 7,
    title: "Elegant Country House",
    location: "Nashville, Tennessee",
    price: "$1,650,000",
    bedrooms: 5,
    bathrooms: 4,
    area: "3,900 sqft",
    image: "/properties/property3.jpg",
    type: "House",
    featured: false,
  },
  {
    id: 8,
    title: "Beachfront Luxury Residence",
    location: "Malibu, California",
    price: "$5,750,000",
    bedrooms: 6,
    bathrooms: 5,
    area: "6,200 sqft",
    image: "/properties/property4.jpeg",
    type: "Residence",
    featured: true,
  },
  {
    id: 9,
    title: "Smart Home Villa",
    location: "Seattle, Washington",
    price: "$2,100,000",
    bedrooms: 4,
    bathrooms: 4,
    area: "3,400 sqft",
    image: "/properties/property1.jpg",
    type: "Villa",
    featured: false,
  },
];
const MidSection2 = () => {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 pb-24 py-12">
        <div className="text-center pb-12 rounded-[50%] shadow-lg mb-12">
          <div className="text-3xl font-bold text-[#020826] mb-8  ">
            Properties{" "}
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {midsection2.map((midsection, index) => (
            <div
              key={index}
              className="bg-white rounded-[30px] p-8 shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="text-5xl mb-6">
                {" "}
                <Image
                  className="border rounded-[30%] "
                  src={midsection.image}
                  alt={midsection.title}
                  width={500}
                  height={300}
                />{" "}
              </div>

              <h3 className="text-2xl font-semibold text-[#020826] mb-4">
                {midsection.title}
              </h3>

              <p className="text-gray-600 leading-7">
                {midsection.loaction} - {midsection.price} -{" "}
                {midsection.bedrooms} Beds, {midsection.bathrooms} Baths,{" "}
                {midsection.area}
              </p>
            </div>
          ))}
        </div>
      </section>
      <div className="text-center ">
        <BackToTop />
      </div>
    </div>
  );
};

export default MidSection2;
