import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";

function Feed() {
  const data = [
    {
      title: "AI Basics",
      summary: "AI enables machines to mimic human intelligence."
    },
    {
      title: "React",
      summary: "React helps build UI using components."
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      
      <Navbar />

      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">
          Your Summaries 📜
        </h1>

        <div className="grid gap-6">
          {data.map((item, index) => (
            <SummaryCard
              key={index}
              title={item.title}
              summary={item.summary}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Feed;