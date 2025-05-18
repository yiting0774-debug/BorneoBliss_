export default function Reviews() {
    return(
        <div className="p-6 bg-gray-50">
            <h3 className="text-xl font-bold mb-2">Customer Reviews</h3>
            <p className="mb-4">See what our happy customers have to say.</p>
            <div className="flex gap-4 mb-6">
            <button className="border px-4 py-2">WRITE A REVIEW</button>
            <button className="border px-4 py-2">ASK A QUESTION</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
                { name: 'Sarah Johnson', review: 'Absolutely loved my vacation...', stars: 5 },
                { name: 'Michael Smith', review: 'Great value for money. Will definitely book again.', stars: 5 },
                { name: 'Emily White', review: 'The experience exceeded my...', stars: 5 },
            ].map(({ name, review, stars }, index) => (
                <div key={index} className="border p-4 rounded-md bg-white">
                <p className="font-semibold">{name}</p>
                <p className="text-yellow-500 text-sm">{'★'.repeat(stars)}</p>
                <p className="text-sm text-gray-700">{review}</p>
                </div>
            ))}
            </div>
        </div>
    );
}