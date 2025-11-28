import React, { useState } from "react";
import SignIn from "./pages/SignIn";
import Students from "./pages/Students";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      {loggedIn ? (
        <Students />
      ) : (
        <SignIn onLogin={() => setLoggedIn(true)} />
      )}
    </div>
  );
}

export default App;
