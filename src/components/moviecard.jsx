export default function MovieCard({Title,description,imageURL}) {
    return (
        <>
            <div className="card-container w-96 md:w-85 sm:w-80 rounded-sm shadow-md h-96 m-3 hover:scale-105 transform transition duration-300 bg-gradient-to-r from-purple-800 via-blue-700 to-blue-900">
                <div className="image-section w-90 mx-4 mt-4 h-60 sm:w-74">
                    <img src={imageURL } className="w-full h-full pt-2"/>
                </div>
                <div className="title-section text-lg font-semibold">{Title}</div>
                <div className="description sm:text-base md:text-lg lg:text-xl">{description}</div>
            </div>
        </>
    );
}