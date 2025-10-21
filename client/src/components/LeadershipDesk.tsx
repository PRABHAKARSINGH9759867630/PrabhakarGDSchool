import React from 'react';

// --- Sub-component for a single profile card ---
// Yah component ek profile card dikhata hai. Ise hum dobara istemal kar sakte hain.
type ProfileCardProps = {
  imageUrl: string;
  name: string;
  title: string;
  message: string;
  imageAlt: string;
};

const ProfileCard: React.FC<ProfileCardProps> = ({ imageUrl, name, title, message, imageAlt }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300 ease-in-out p-4 md:p-6 lg:p-6 transform hover:-translate-y-1">
      <div className="flex flex-col md:flex-row items-center text-center md:text-left">
        <img
          src={imageUrl}
          alt={imageAlt}
          className="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover border-4 border-gray-200 shadow-md mb-4 md:mb-0 md:mr-6 flex-shrink-0"
          onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
            const img = e.currentTarget;
            img.onerror = null;
            img.src = 'https://placehold.co/160x160/E0E0E0/4A4A4A?text=Photo';
          }}
        />
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{name}</h2>
          <p className="text-md md:text-lg font-semibold text-indigo-600 mt-1">{title}</p>
        </div>
      </div>
      <div className="mt-3 border-t border-gray-200 pt-3">
        <p className="text-gray-600 leading-relaxed text-base">
          {message}
        </p>
      </div>
    </div>
  );
};


// --- Main App Component ---
export default function App() {
  // 5 logon ke liye data
  const teamData = [
    {
      name: "Mr. Atul Goel",
      title: "Chairman’s Message",
      imageUrl: "http://localhost:1337/uploads/chairman_5cb9f350e8.jpg",
      message: "Every Goenkan is an achiever in their own right. At G.D. Goenka Public School, Rudrapur, we strive to nurture aware, confident, and assertive individuals. The education we provide fosters a positive outlook and enables our young nation-builders to believe in themselves. Education broadens our horizons and cultivates tolerance for diverse perspectives. An educated mind can understand and respect viewpoints different from one’s own. True education enlightens, empowers, and prepares individuals to face life with wisdom and integrity.",
      imageAlt: "Mr. Atul Goel's Photo"
    },
    {
      name: "Mrs. Rupali Puri",
      title: "Principal",
      imageUrl: "http://localhost:1337/uploads/Rupali_Maam_dc82cef80f.jpg",
      message: '"The function of education is to teach one to think intensively and critically. Intelligence plus character – that is the goal of true education." Education is a shared commitment among dedicated teachers, motivated students, and supportive parents. It is not merely a process of imparting knowledge for a future career, but a lifelong journey that instills moral and ethical values, preparing students to become the hope and strength of our nation.',
      imageAlt: "Rupali Puri's Photo"
    },
    {
      name: "Mr. Mukunj Goel",
      title: "Director",
      imageUrl: "http://localhost:1337/uploads/Mukunj_Goel_86d765faac.jpg",
      message: "At GD Goenka Public School, Rudrapur, we aim to build an environment where students are encouraged to explore, innovate, and achieve excellence. Our focus is on nurturing strong values along with scholastic and co-scholastic growth, preparing every child for future challenges.",
      imageAlt: "Mr. Mukunj Goel's Photo"
    },
    {
      name: "Mr. Rohit Goel",
      title: "Director",
      imageUrl: "http://localhost:1337/uploads/Rohit_Goel_734fec01f3.jpeg",
      message: "Our academic philosophy emphasizes not only knowledge acquisition but also critical thinking, creativity, and moral development. We ensure that students are empowered to become independent, self-reliant, and socially responsible citizens.",
      imageAlt: "Mr. Rohit Goel's Photo"
    },
    {
      name: "Mrs. Ruchi Goel",
      title: " Director",
      imageUrl: "http://localhost:1337/uploads/Ruchi_Ma_am_a82cec15a6.jpg",
      message: "We believe that every student is unique and has immense potential. At GD Goenka Public School, Rudrapur, we are committed to providing guidance, support, and opportunities that allow each child to realize their fullest potential, academically, socially, and emotionally.",
      imageAlt: "Ruchi Goel's Photo"
    }
  ];

  const [currentIndex, setCurrentIndex] = React.useState(0);
  const timeoutRef = React.useRef<number | null>(null);

  // Automatic sliding ke liye effect
  React.useEffect(() => {
    const resetTimeout = () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    }
    resetTimeout();
    timeoutRef.current = window.setTimeout(
      () =>
        setCurrentIndex((prevIndex) =>
          prevIndex === teamData.length - 1 ? 0 : prevIndex + 1
        ),
      4000 // Har 4 second mein slide badlegi
    );
    return () => {
      resetTimeout();
    };
  }, [currentIndex, teamData.length]);


  return (
    <div className="font-sans antialiased">
      <main className="container mx-auto px-4 py-1 md:py-3">
        <div className="text-center mb-3 md:mb-4">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          Insights from Our Chairman, Principal, and Directors
          </h1>
         
        </div>

        {/* --- Carousel Section --- */}
        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform ease-in-out duration-400"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {teamData.map((person, index) => (
                <div className="w-full flex-shrink-0" key={index}>
                  <div className="p-1">
                    <ProfileCard {...person} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Slider ke neeche dots */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-2">
            {teamData.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to slide ${index + 1}`}
                className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    currentIndex === index ? 'w-6 bg-indigo-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              ></button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}