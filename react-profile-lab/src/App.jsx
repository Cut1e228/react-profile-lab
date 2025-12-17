import Profile from "./components/Profile";
import "./App.css";

function App() {
  const users = [
    {
      name: "Leanne Graham",
      role: "Frontend Developer",
      avatarUrl: "https://avatars.dicebear.com/api/bottts/leanne.svg"
    },
    {
      name: "Ervin Howell",
      role: "Backend Developer",
      avatarUrl: "https://avatars.dicebear.com/api/bottts/ervin.svg"
    },
    {
      name: "Clementine Bauch",
      role: "UI/UX Designer",
      avatarUrl: "https://avatars.dicebear.com/api/bottts/clementine.svg"
    },
    {
      name: "Patricia Lebsack",
      role: "Project Manager",
      avatarUrl: "https://avatars.dicebear.com/api/bottts/patricia.svg"
    },
    {
      name: "Chelsey Dietrich",
      role: "QA Engineer",
      avatarUrl: "https://avatars.dicebear.com/api/bottts/chelsey.svg"
    }
  ];

  return (
    <div className="app">
      {users.map((user, index) => (
        <Profile
          key={index}
          name={user.name}
          role={user.role}
          avatarUrl={user.avatarUrl}
        />
      ))}
    </div>
  );
}

export default App;
