import { useEffect, useState } from "react";
import { dummyPublishedImages } from "../assets/assets";
import Loading from "./Loading";

const Community = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchImages = async () => {
    setImages(dummyPublishedImages);
    setLoading(false);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="p-6 pt-12 xl:px-20 w-full mx-auto h-full overflow-y-auto">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800 dark:text-purple-100">
        Community Images
      </h2>

      {images.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {images.map((item, index) => (
            <a
              key={index}
              href={item.imageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group block rounded-xl overflow-hidden border
              border-gray-200 dark:border-purple-700 shadow-sm hover:shadow-xl
              transition-all duration-300 bg-white dark:bg-[#1E1B24]"
            >
              <img
                src={item.imageUrl}
                className="w-full h-52 object-cover group-hover:scale-105
                transition-transform duration-300 ease-in-out"
                alt="community"
              />

              <div className="p-3">
                <p className="text-sm text-gray-700 dark:text-gray-200">
                  Created by{" "}
                  <span className="font-medium">{item.userName}</span>
                </p>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-600 dark:text-purple-200 mt-10">
          No images available
        </p>
      )}
    </div>
  );
};

export default Community;
