import React from "react";

const FoodDisplaySkeleton = () => {
  return (
    <section>
      <div className="h-10 w-72 bg-gray-200 dark:bg-gray-700 rounded-md mb-8 px-4 sm:px-10 md:mx-40 animate-pulse" />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 px-4 sm:px-10 md:mx-40 my-10 md:my-20">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4 animate-pulse"
          >
            <div className="h-40 w-full bg-gray-200 dark:bg-gray-700 rounded-xl mb-4" />

            <div className="h-5 w-3/4 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
            <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded mb-2" />
            <div className="h-4 w-5/6 bg-gray-200 dark:bg-gray-700 rounded mb-4" />

            <div className="flex justify-between items-center">
              <div className="h-6 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="h-8 w-24 bg-gray-200 dark:bg-gray-700 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FoodDisplaySkeleton;
