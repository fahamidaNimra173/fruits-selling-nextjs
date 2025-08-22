// app/fruits/[id]/page.jsx
import dbConnect from '@/lib/mongo';
import { ObjectId } from 'mongodb';
import React from 'react';

export default async function FruitPage ({ params }) {
  const { id } = await params; // dynamic route id

  // Fetch the fruit by custom 'id' field
  const fruitCollection = dbConnect('fruits');
  const fruit = await fruitCollection.findOne({ _id: new ObjectId(id) });

  if (!fruit) return <p>Fruit not found</p>;

  return (
    <div className="p-6 mt-30">
      <h1 className="text-3xl font-bold">{fruit.name}</h1>
      <p className="mt-2">{fruit.description}</p>
      <p className="mt-2 font-semibold">Price: {fruit.price} BDT</p>
      <img
        src={fruit.first_image}
        alt={fruit.name}
        className="h-64 w-full object-cover rounded mt-4"
      />
      <div className="mt-4">
        <h2 className="font-semibold">Vitamins:</h2>
        <ul className="list-disc ml-5">{fruit.vitamins.map((v) => <li key={v}>{v}</li>)}</ul>

        <h2 className="font-semibold mt-2">Minerals:</h2>
        <ul className="list-disc ml-5">{fruit.minerals.map((m) => <li key={m}>{m}</li>)}</ul>

        <h2 className="font-semibold mt-2">Benefits:</h2>
        <ul className="list-disc ml-5">{fruit.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
      </div>
    </div>
  );
};


