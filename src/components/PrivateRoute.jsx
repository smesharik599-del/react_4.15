import { Navigate, useLocation, useOutletContext } from 'react-router';

function PrivateRoute({ children }) {
  const { token } = useOutletContext();
  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/sign-in"
        state={{ from: location }}
        replace
      />
    );
  }

  return children;
}

export default PrivateRoute;