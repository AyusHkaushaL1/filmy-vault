import React, { useEffect, useState } from 'react';
import NbBar from './components/NbBar';
import Movies from './components/Movies';
import WatchList from './components/WatchList';
import Banner from './components/Banner';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

function App() {
  const [watchList, setWatchList] = useState([]);
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem('loggedInUser')) || null
  );

  const location = useLocation();

  useEffect(() => {
    if (loggedInUser) {
      const users = JSON.parse(localStorage.getItem('users')) || [];
      const current = users.find((u) => u.id === loggedInUser.id);
      if (current) {
        setWatchList(current.watchList || []);
      }
    }
  }, [loggedInUser, location.pathname]);

  const updateUserWatchList = (newWatchList) => {
    if (!loggedInUser) return;
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const updatedUsers = users.map((u) =>
      u.id === loggedInUser.id ? { ...u, watchList: newWatchList } : u
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));

    const updatedUser = { ...loggedInUser, watchList: newWatchList };
    localStorage.setItem('loggedInUser', JSON.stringify(updatedUser));
    setLoggedInUser(updatedUser);
    setWatchList(newWatchList);
  };

  const handleAddWatchList = (movieObj) => {
    const newList = [...watchList, movieObj];
    updateUserWatchList(newList);
  };

  const handleRemoveFromWatchList = (movieObj) => {
    const filtered = watchList.filter((m) => m.id !== movieObj.id);
    updateUserWatchList(filtered);
  };

  return (
    <>
      <NbBar />
      <Routes>
        <Route path="/login" element={<Login setLoggedInUser={setLoggedInUser} />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <>
                <Banner />
                <Movies
                  watchList={watchList}
                  handleAddWatchList={handleAddWatchList}
                  handleRemoveFromWatchList={handleRemoveFromWatchList}
                />
              </>
            </ProtectedRoute>
          }
        />
        <Route
          path="/watchList"
          element={
            <ProtectedRoute>
              <WatchList watchList={watchList} />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
