import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="not-found">
      <h2>404: PAGE NOT FOUND</h2>
      <Link to="/">
        <p>Home</p>
      </Link>
    </div>
  );
};

export default NotFound;
