import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaStar, FaShareAlt, FaTimes, FaTicketAlt } from "react-icons/fa";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

// Components
import MovieNavbarComponent from "../components/Navbar/MovieNavbar.Component";
import PaymentModal from "../components/PaymentModal/PaymentComponent";

const MoviePage = () => {
  const { id } = useParams();

  // Data States
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [crew, setCrew] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  // Modal States
  const [isPersonModalOpen, setIsPersonModalOpen] = useState(false);
  const [personDetails, setPersonDetails] = useState(null);
  const [isLoadingPerson, setIsLoadingPerson] = useState(false);

  // Payment Modal State
  const [isPayModalOpen, setIsPayModalOpen] = useState(false);

  // Mock Offers
  const movieOffers = [
    {
      title: "ICICI Bank Credit Card Offer",
      description:
        "Get 20% discount up to INR 150 on all ICICI Bank Credit Cards.",
      icon: <RiMoneyDollarCircleLine className="text-2xl text-yellow-600" />,
    },
    {
      title: "Amazon Pay Rewards",
      description:
        "Win up to INR 200 cashback on your first ticket using Amazon Pay.",
      icon: <FaTicketAlt className="text-2xl text-yellow-600" />,
    },
  ];

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchAllData = async () => {
      try {
        const [movieRes, creditsRes, recRes] = await Promise.all([
          axios.get(`/movie/${id}`),
          axios.get(`/movie/${id}/credits`),
          axios.get(`/movie/${id}/recommendations`),
        ]);

        setMovie(movieRes.data);
        setCast(creditsRes.data.cast);
        setCrew(creditsRes.data.crew);
        setRecommendations(recRes.data.results);
      } catch (error) {
        console.error("Error fetching TMDB data:", error);
      }
    };

    fetchAllData();
  }, [id]);

  const handlePersonClick = async (personId) => {
    setIsPersonModalOpen(true);
    setIsLoadingPerson(true);
    try {
      const personRes = await axios.get(`/person/${personId}`);
      setPersonDetails(personRes.data);
    } catch (error) {
      console.error("Error fetching biography:", error);
    } finally {
      setIsLoadingPerson(false);
    }
  };

  const formatRuntime = (minutes) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  if (!movie)
    return (
      <div className="text-center py-20 text-xl font-bold">Loading...</div>
    );

  return (
    <>
      <MovieNavbarComponent />

      {/* --- DESKTOP HERO BANNER --- */}
      <div
        className="relative w-full hidden md:block"
        style={{ height: "32rem" }}
      >
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/40"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 h-full flex items-center gap-10">
          <div className="w-64 flex-shrink-0">
            <div className="rounded-xl overflow-hidden shadow-2xl relative">
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={movie.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 w-full bg-black/80 text-white text-center py-2 text-xs font-semibold">
                In cinemas
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4 text-white w-full max-w-2xl">
            <h1 className="text-4xl font-bold">
              {movie.title || movie.original_title}
            </h1>

            <div className="flex items-center gap-4 bg-gray-800/80 rounded-xl px-5 py-3 w-max backdrop-blur-sm border border-gray-700">
              <div className="flex items-center gap-2">
                <FaStar className="text-red-500 text-xl" />
                <span className="text-xl font-bold">
                  {movie.vote_average.toFixed(1)}/10
                </span>
                <span className="text-gray-300 text-sm">
                  ({(movie.vote_count / 1000).toFixed(1)}K+ Votes) &gt;
                </span>
              </div>
              <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-200 transition">
                Rate now
              </button>
            </div>

            <div className="flex gap-2 text-black text-sm font-semibold mt-2">
              <span className="bg-gray-100 px-3 py-1 rounded">
                2D, DOLBY CINEMA, IMAX
              </span>
              <span className="bg-gray-100 px-3 py-1 rounded">
                {movie.spoken_languages
                  ?.map((lang) => lang.english_name)
                  .join(", ")}
              </span>
            </div>

            <div className="text-gray-100 text-base font-medium flex gap-2 items-center">
              <span>{formatRuntime(movie.runtime)}</span>
              <span>•</span>
              <span>{movie.genres?.map((g) => g.name).join(", ")}</span>
              <span>•</span>
              <span>UA</span>
              <span>•</span>
              <span>
                {new Date(movie.release_date).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="mt-4 flex items-center justify-between">
              {/* --- EXISTING DESKTOP BOOK TICKET BUTTON --- */}
              <button
                onClick={() => setIsPayModalOpen(true)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-12 rounded-lg text-lg transition duration-200 active:scale-95"
              >
                Book tickets
              </button>
              
            </div>
          </div>
        </div>
      </div>

      {/* --- RESTORED MOBILE BANNER (Fallback for small screens) --- */}
      <div className="md:hidden w-full bg-gray-900 text-white p-4">
        <h1 className="text-2xl font-bold mb-2">{movie.title}</h1>
        <p className="text-sm text-gray-400 mb-4">
          {movie.genres?.map((g) => g.name).join(", ")}
        </p>

        {/* --- EXISTING MOBILE BOOK TICKET BUTTON --- */}
        <button
          onClick={() => setIsPayModalOpen(true)}
          className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition active:scale-95"
        >
          Book tickets
        </button>
      </div>

      {/* --- CONTENT SECTION --- */}
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* About Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            About the movie
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            {movie.overview}
          </p>
        </div>

        <hr className="my-8 border-gray-300" />

        {/* Offers Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            Top offers for you
          </h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {movieOffers.map((offer, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-yellow-50 border-2 border-dashed border-yellow-400 p-4 rounded-xl min-w-[300px]"
              >
                {offer.icon}
                <div>
                  <h3 className="text-sm font-bold">{offer.title}</h3>
                  <p className="text-xs text-gray-600 mt-1">
                    {offer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="my-8 border-gray-300" />

        {/* Cast Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Cast</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide cursor-pointer">
            {cast.slice(0, 10).map((actor) => (
              <div
                key={actor.id}
                className="flex flex-col items-center min-w-[110px] max-w-[110px] group"
                onClick={() => handlePersonClick(actor.id)}
              >
                <img
                  src={
                    actor.profile_path
                      ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                      : "https://via.placeholder.com/185x278?text=No+Image"
                  }
                  alt={actor.name}
                  className="w-[110px] h-[110px] rounded-full lg:rounded-xl object-cover mb-3 shadow-md group-hover:scale-105 transition duration-200"
                />
                <h3 className="text-sm font-semibold text-center text-gray-900 leading-tight mb-1">
                  {actor.name}
                </h3>
                <p className="text-xs text-gray-500 text-center leading-tight">
                  as {actor.character}
                </p>
              </div>
            ))}
          </div>
        </div>

        <hr className="my-8 border-gray-300" />

        {/* Crew Section */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-900">Crew</h2>
          <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide cursor-pointer">
            {crew
              .filter((c) => c.job === "Director" || c.job === "Producer")
              .slice(0, 5)
              .map((person) => (
                <div
                  key={person.credit_id}
                  className="flex flex-col items-center min-w-[110px] max-w-[110px] group"
                  onClick={() => handlePersonClick(person.id)}
                >
                  <img
                    src={
                      person.profile_path
                        ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                        : "https://via.placeholder.com/185x278?text=No+Image"
                    }
                    alt={person.name}
                    className="w-[110px] h-[110px] rounded-full lg:rounded-xl object-cover mb-3 shadow-md group-hover:scale-105 transition duration-200"
                  />
                  <h3 className="text-sm font-semibold text-center text-gray-900 leading-tight mb-1">
                    {person.name}
                  </h3>
                  <p className="text-xs text-gray-500 text-center leading-tight">
                    {person.job}
                  </p>
                </div>
              ))}
          </div>
        </div>

        <hr className="my-8 border-gray-300" />

        {/* Recommended Movies Section */}
        {recommendations.length > 0 && (
          <div className="mb-10">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">
              You might also like
            </h2>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
              {recommendations.slice(0, 10).map((recMovie) => (
                <Link
                  to={`/movie/${recMovie.id}`}
                  key={recMovie.id}
                  className="min-w-[180px] max-w-[180px]"
                >
                  <img
                    src={`https://image.tmdb.org/t/p/w342${recMovie.poster_path}`}
                    alt={recMovie.title}
                    className="w-full h-[270px] rounded-xl object-cover mb-3 shadow-md hover:scale-105 transition duration-200"
                  />
                  <h3 className="text-base font-semibold text-gray-900 truncate">
                    {recMovie.title}
                  </h3>
                  <div className="flex items-center gap-1 mt-1 text-sm text-gray-600">
                    <FaStar className="text-red-500" />
                    <span>{recMovie.vote_average.toFixed(1)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* --- COMPONENT: PAYMENT MODAL --- */}
      <PaymentModal
        isOpen={isPayModalOpen}
        setIsOpen={setIsPayModalOpen}
        movie={movie}
      />

      {/* --- COMPONENT: ACTOR/CREW BIOGRAPHY MODAL --- */}
      {isPersonModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative shadow-2xl">
            <button
              className="absolute top-4 right-4 bg-gray-200 hover:bg-gray-300 p-2 rounded-full transition z-10"
              onClick={() => setIsPersonModalOpen(false)}
            >
              <FaTimes className="text-gray-700" />
            </button>

            {isLoadingPerson || !personDetails ? (
              <div className="p-10 text-center text-lg font-bold">
                Loading Details...
              </div>
            ) : (
              <div className="p-6 md:p-8 flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0 w-full md:w-48">
                  <img
                    src={
                      personDetails.profile_path
                        ? `https://image.tmdb.org/t/p/w500${personDetails.profile_path}`
                        : "https://via.placeholder.com/500?text=No+Image"
                    }
                    alt={personDetails.name}
                    className="w-full h-auto rounded-xl shadow-lg"
                  />
                </div>

                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    {personDetails.name}
                  </h2>
                  <p className="text-gray-600 font-medium mb-4 uppercase text-xs tracking-wider">
                    {personDetails.known_for_department} • Born{" "}
                    {personDetails.birthday || "Unknown"}
                  </p>
                  <p className="text-gray-500 text-sm mb-4">
                    <span className="font-bold text-gray-700">
                      Place of Birth:{" "}
                    </span>
                    {personDetails.place_of_birth || "Unknown"}
                  </p>

                  <h3 className="text-lg font-bold mb-2">Biography</h3>
                  <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                    {personDetails.biography ||
                      "We don't have a biography for this person yet."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default MoviePage;
