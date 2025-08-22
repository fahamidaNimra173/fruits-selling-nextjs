import dbConnect from '@/lib/mongo';
import Link from 'next/link';
import React from 'react';


export default async function FruitList() {
    const fruitCollection = await dbConnect('fruits').find({}).toArray()
    return (
        <div>
            <h1 className='text-4xl text-center font-bold mt-20 py-10'>Fresh Fruits</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6">
                {fruitCollection.slice(0,8).map((fruit) => (
                    <div
                        key={fruit._id}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col"
                    >
                        <div className="overflow-hidden">
                            <img
                                src={fruit.first_image}
                                alt={fruit.name}
                                className="h-48 w-full object-cover transform hover:scale-105 transition-transform duration-300"
                            />
                        </div>

                        <div className="p-5 flex flex-col flex-1 justify-between">
                            <div>
                                <h2 className="text-2xl text-center font-bold mb-2">{fruit.name}</h2>
                                <h3 className="text-lg text-gray-800 text-center font-semibold mb-3">Price: {fruit.price} BDT</h3>
                                <div className="flex  flex-col-reverse justify-between  mb-3 text-gray-700">
                                    <span className="italic">{fruit.taste}</span>
                                    <span className="font-bold"> Available:{fruit.available_quantity}</span>
                                </div>
                                <p className="text-gray-600 mb-4 text-sm">
                                    Carefully handpicked from <span className="font-medium">{fruit.origin_in_bangladesh}</span>
                                </p>
                            </div>

                            <Link href={`/fruits/${fruit._id}`}>
                                <button className="w-full bg-[#16C47F] text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-colors duration-300">
                                    View Details
                                </button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>


    );
}

